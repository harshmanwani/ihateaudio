/**
 * The shared tool runtime.
 *
 * Every tool page renders the same DOM skeleton (see ToolShell.astro) and then
 * calls `createTool` with the handful of things that actually differ: which
 * controls it has, and what it does to the audio. Intake, decoding, the
 * waveform, the transport, selection, export, error handling and chaining all
 * live here — which is why adding a tool is a config plus a process function,
 * and why a user who learns one tool has learned them all.
 */
import { decodeFile } from './audio/decode';
import { AudioError, errorCopy, shownMessage, toAudioError } from './audio/errors';
import { lookup, t } from './i18n';
import { describeError } from './audio/diagnose';
import { ffmpegBlocker, unsupportedError } from './audio/ffmpeg';
import { Player } from './audio/player';
import { Waveform } from './audio/waveform';
import type { SliceOptions } from './audio/slices';
import {
  exportAudio,
  estimateSize,
  bitratesFor,
  formatById,
  needsMissingEngine,
  FORMATS,
  type FormatSpec,
} from './audio/export';
import {
  attachDropzone,
  saveBlob,
  stashForNextTool,
  claimHandoff,
  AUDIO_ACCEPT,
  MEDIA_ACCEPT,
} from './files';
import { timecode, filesize, outputName, baseName, duration as fmtDuration } from './format';
import { track, durationBucket } from './track';
import { mountStemPanel } from './ai/stem-panel';
import { registerSiteTools, type SiteTool } from './webmcp';
import {
  coerceParams,
  nearestOption,
  schemaFor,
  textResult,
  titleFor,
  type AgentManifest,
  type ParamValue,
} from './agent';
import { navigateSoon, pageLocale, pageUrlOf, resolveTool, siteTools } from './site-tools';

export interface Selection {
  start: number;
  end: number;
}

export interface ToolContext {
  /** The decoded source. Never mutated by the runtime. */
  buffer: AudioBuffer;
  /** Every decoded input, for multi-file tools. */
  buffers: AudioBuffer[];
  files: File[];
  selection: Selection;
  /** Reports 0..1 during a long process step, with an optional phase name. */
  progress: (ratio: number, label?: string) => void;
  signal: AbortSignal;
}

/** A named output. Tools returning several of these get a result list. */
export interface NamedOutput {
  name: string;
  buffer?: AudioBuffer;
  blob?: Blob;
}

export type ProcessResult =
  | AudioBuffer
  | Blob
  | NamedOutput[]
  | { buffer: AudioBuffer; suffix?: string };

export interface ToolConfig {
  /** Suffix appended to the output filename, e.g. "trimmed". */
  suffix: string;
  /** Accept and decode more than one file. */
  multiple?: boolean;
  /** Show draggable selection handles over the waveform. */
  selection?: boolean;
  /** Enable draggable cut markers over the waveform. */
  markers?: boolean;
  /** Hide the waveform entirely (for tools that only report numbers). */
  stage?: boolean;
  /** Accept video files too, for audio extraction. */
  video?: boolean;
  /** Format id preselected in the export bar. */
  defaultFormat?: string;
  /** Restrict the format list. Defaults to all formats. */
  formats?: string[];
  /** Called after decode. Wire up tool-specific controls here. */
  onReady?: (ctx: ToolContext, tool: ToolRuntime) => void;
  /** Produces the output. Runs when the user clicks the export button. */
  process: (ctx: ToolContext) => Promise<ProcessResult> | ProcessResult;
  /** Optional: renders the current settings into the result strip. */
  preview?: (ctx: ToolContext) => Promise<AudioBuffer> | AudioBuffer;
  /** Name on the result strip's row, e.g. "Equalised". Defaults to "Preview". */
  previewLabel?: string;
  /**
   * Describes this tool's own controls to an agent.
   *
   * The base tools — inspect, selection, format, preview, export — register on
   * every page without this. The manifest adds the one action that is specific
   * to the tool, named for what it does rather than for the control it moves.
   */
  agent?: AgentManifest;
}

const $ = <T extends HTMLElement>(root: ParentNode, selector: string): T | null =>
  root.querySelector<T>(selector);

/** Three decimals is a millisecond, which is as fine as any control here goes. */
const round = (value: number): number => Math.round(value * 1000) / 1000;

/**
 * Ends the current task, so the browser can take input and paint before the
 * next piece of work. scheduler.yield resumes ahead of other queued tasks where
 * it exists; a zero timeout is the fallback everywhere else.
 */
const yieldToMain = (): Promise<void> => {
  const { scheduler } = globalThis as unknown as {
    scheduler?: { yield?: () => Promise<void> };
  };
  if (typeof scheduler?.yield === 'function') return scheduler.yield();
  return new Promise((resolve) => setTimeout(resolve, 0));
};

export class ToolRuntime {
  readonly root: HTMLElement;
  private config: ToolConfig;

  private files: File[] = [];
  private buffers: AudioBuffer[] = [];
  private waveform: Waveform | null = null;
  private player: Player | null = null;
  private selection: Selection = { start: 0, end: 0 };
  private markers: number[] = [];
  private controller: AbortController | null = null;
  private detachDrop: (() => void) | null = null;
  private lastOutput: { blob: Blob; name: string } | null = null;
  /** Last playhead position, so a zoom change can reposition it. */
  private playTime = 0;
  /** Suppresses selection and marker drags while a two-finger pinch is live. */
  private pinching = false;

  /** Pending removal of the error card, so a fast second failure can cancel it. */
  private alertTimer: number | null = null;

  /** Stops the whole-file analysis running for the loaded file, if one is. */
  private analysis: AbortController | null = null;
  /** Loads in flight. While any is, the status slot shows its reading bar. */
  private loading = 0;
  /** Counts preview requests, so only the latest one reaches the result strip. */
  private previewTurn = 0;

  // Cached elements — every tool page renders the same skeleton.
  private el: {
    drop: HTMLElement | null;
    input: HTMLInputElement | null;
    workspace: HTMLElement | null;
    status: HTMLElement | null;
    alert: HTMLElement | null;
    alertTitle: HTMLElement | null;
    alertFix: HTMLElement | null;
    alertClose: HTMLButtonElement | null;
    stage: HTMLElement | null;
    canvas: HTMLCanvasElement | null;
    canvasWrap: HTMLElement | null;
    ruler: HTMLCanvasElement | null;
    rulerTrack: HTMLElement | null;
    map: HTMLElement | null;
    minimap: HTMLCanvasElement | null;
    zoomLevel: HTMLElement | null;
    playhead: HTMLElement | null;
    handleStart: HTMLElement | null;
    handleEnd: HTMLElement | null;
    maskLeft: HTMLElement | null;
    maskRight: HTMLElement | null;
    markers: HTMLElement | null;
    play: HTMLButtonElement | null;
    loopBtn: HTMLButtonElement | null;
    time: HTMLElement | null;
    filename: HTMLElement | null;
    filemeta: HTMLElement | null;
    format: HTMLSelectElement | null;
    quality: HTMLSelectElement | null;
    qualityField: HTMLElement | null;
    size: HTMLElement | null;
    download: HTMLButtonElement | null;
    reset: HTMLButtonElement | null;
    addFiles: HTMLButtonElement | null;
    addInput: HTMLInputElement | null;
    chain: HTMLElement | null;
    results: HTMLElement | null;
    resultPanel: HTMLElement | null;
    runner: HTMLElement | null;
    runnerPhase: HTMLElement | null;
    runnerPct: HTMLElement | null;
    runnerTrack: HTMLElement | null;
    runnerBar: HTMLElement | null;
    runnerCancel: HTMLButtonElement | null;
  };

  /**
   * Output of the analyse step, waiting to be downloaded.
   *
   * Only used by tools that render a RunAction: those run the model on the first
   * press and save on the second, so the result has to survive in between. It is
   * cleared whenever anything that would change it changes — a new file, a
   * different setting — because offering a download of a result that no longer
   * matches the controls on screen is worse than asking for another run.
   */
  private analyzed: ProcessResult | null = null;
  /** Counts runs of the run panel, so only the latest one reports back. */
  private analyzeTurn = 0;

  constructor(root: HTMLElement, config: ToolConfig) {
    this.root = root;
    this.config = config;

    this.el = {
      drop: $(root, '[data-drop]'),
      input: $<HTMLInputElement>(root, '[data-file-input]'),
      workspace: $(root, '[data-workspace]'),
      status: $(root, '[data-status]'),
      alert: $(root, '[data-alert]'),
      alertTitle: $(root, '[data-alert-title]'),
      alertFix: $(root, '[data-alert-fix]'),
      alertClose: $<HTMLButtonElement>(root, '[data-alert-close]'),
      stage: $(root, '[data-stage]'),
      canvas: $<HTMLCanvasElement>(root, '[data-canvas]'),
      canvasWrap: $(root, '[data-canvas-wrap]'),
      ruler: $<HTMLCanvasElement>(root, '[data-ruler]'),
      rulerTrack: $(root, '[data-ruler-track]'),
      map: $(root, '[data-map]'),
      minimap: $<HTMLCanvasElement>(root, '[data-minimap]'),
      zoomLevel: $(root, '[data-zoom-fit]'),
      playhead: $(root, '[data-playhead]'),
      handleStart: $(root, '[data-handle="start"]'),
      handleEnd: $(root, '[data-handle="end"]'),
      maskLeft: $(root, '[data-mask="left"]'),
      maskRight: $(root, '[data-mask="right"]'),
      markers: $(root, '[data-markers]'),
      play: $<HTMLButtonElement>(root, '[data-play]'),
      loopBtn: $<HTMLButtonElement>(root, '[data-loop]'),
      time: $(root, '[data-time]'),
      filename: $(root, '[data-filename]'),
      filemeta: $(root, '[data-filemeta]'),
      format: $<HTMLSelectElement>(root, '[data-format]'),
      quality: $<HTMLSelectElement>(root, '[data-quality]'),
      qualityField: $(root, '[data-quality-field]'),
      size: $(root, '[data-size]'),
      download: $<HTMLButtonElement>(root, '[data-download]'),
      reset: $<HTMLButtonElement>(root, '[data-reset]'),
      addFiles: $<HTMLButtonElement>(root, '[data-add-files]'),
      addInput: $<HTMLInputElement>(root, '[data-add-input]'),
      chain: $(root, '[data-chain]'),
      results: $(root, '[data-results]'),
      resultPanel: $(root, '[data-stem-panel="result"]'),
      runner: $(root, '[data-runner]'),
      runnerPhase: $(root, '[data-runner-phase]'),
      runnerPct: $(root, '[data-runner-pct]'),
      runnerTrack: $(root, '[data-runner-track]'),
      runnerBar: $(root, '[data-runner-bar]'),
      runnerCancel: $<HTMLButtonElement>(root, '[data-runner-cancel]'),
    };

    this.init();
  }

  // ---------- lifecycle ----------

  private init(): void {
    const { drop, input } = this.el;
    if (drop && input) {
      input.accept = this.config.video ? MEDIA_ACCEPT : AUDIO_ACCEPT;
      input.multiple = Boolean(this.config.multiple);
      this.detachDrop = attachDropzone(drop, input, {
        multiple: Boolean(this.config.multiple),
        onFiles: (files) => void this.load(files),
      });
    }

    this.el.download?.addEventListener('click', () => void this.run());
    this.el.reset?.addEventListener('click', () => this.reset());

    // Add-files lives in the workspace header on multi-file tools, because the
    // drop zone it would otherwise use is hidden by then.
    if (this.el.addFiles && this.el.addInput) {
      const input = this.el.addInput;
      input.accept = this.config.video ? MEDIA_ACCEPT : AUDIO_ACCEPT;
      input.multiple = true;
      this.el.addFiles.addEventListener('click', () => input.click());
      input.addEventListener('change', () => {
        const chosen = Array.from(input.files ?? []);
        // Cleared so picking the same file twice in a row still fires a change.
        input.value = '';
        if (chosen.length > 0) void this.load(chosen, { append: true });
      });
    }

    this.el.alertClose?.addEventListener('click', () => this.hideAlert());
    this.el.format?.addEventListener('change', () => this.onFormatChange());
    this.el.quality?.addEventListener('change', () => this.updateSize());

    if (this.twoPhase()) {
      // Both the first button and the "Run again" one, which are the same action.
      this.root
        .querySelectorAll<HTMLButtonElement>('[data-analyze]')
        .forEach((button) => button.addEventListener('click', () => void this.analyze()));

      this.el.runnerCancel?.addEventListener('click', () => this.controller?.abort());

      /**
       * Any control the tool exposes invalidates a finished run.
       *
       * Ticking a different stem after a split has to send you back to the button,
       * not leave a Download sitting there that would quietly hand over the
       * previous selection. Listening on the root covers controls the page adds
       * later, which the AI pages all do.
       */
      this.root.addEventListener('change', (event) => {
        const target = event.target as HTMLElement | null;
        if (target?.closest('[data-control]')) this.invalidate();
      });
    }

    this.buildFormatOptions();
    this.setupTransport();
    this.setupKeyboard();
    this.setupMarkers();
    this.setupFloatingExport();
    void this.registerAgentTools();

    // A file handed over by the previous tool loads with no upload step.
    void claimHandoff().then((handed) => {
      if (handed) void this.load([handed]);
    });
  }

  private buildFormatOptions(): void {
    const select = this.el.format;
    if (!select) return;

    const allowed = this.config.formats
      ? FORMATS.filter((f) => this.config.formats?.includes(f.id))
      : FORMATS;

    select.innerHTML = '';
    for (const format of allowed) {
      const option = document.createElement('option');
      option.value = format.id;
      // Said in the list, before anyone picks it, rather than after a press
      // that could only fail.
      const label = format.id === 'm4r' ? t('formats.m4rLabel') : format.label;
      option.textContent = needsMissingEngine(format.id)
        ? t('runtime.notInBrowser', { format: label })
        : label;
      select.append(option);
    }

    const preferred = this.config.defaultFormat ?? allowed[0]?.id;
    if (preferred) select.value = preferred;
    this.onFormatChange();
  }

  private onFormatChange(): void {
    const select = this.el.format;
    const quality = this.el.quality;
    if (!select) return;

    let spec: FormatSpec;
    try {
      spec = formatById(select.value);
    } catch {
      return;
    }

    if (quality && this.el.qualityField) {
      if (spec.lossy) {
        const rates = bitratesFor(spec.id);
        const current = Number(quality.value);
        quality.innerHTML = '';
        for (const rate of rates) {
          const option = document.createElement('option');
          option.value = String(rate);
          option.textContent = `${rate} kbps`;
          quality.append(option);
        }
        quality.value = String(rates.includes(current) ? current : 192);
        this.el.qualityField.hidden = false;
      } else {
        this.el.qualityField.hidden = true;
      }
    }

    this.updateSize();
    this.noteMissingEngine();
    // Converter pages render a live source-vs-output comparison, which has to
    // re-render whenever the target format or quality moves.
    this.root.dispatchEvent(
      new CustomEvent('formatchange', { detail: { format: spec.id } })
    );
  }

  /**
   * Says, under the drop zone, that the chosen format cannot be written in this
   * browser and what can, before anything is downloaded or pressed. Clears its
   * own note when the format changes to one that works.
   */
  private noteMissingEngine(): void {
    const status = this.el.status;
    if (!status) return;
    const blocker = needsMissingEngine(this.getFormat()) ? ffmpegBlocker() : null;
    if (blocker) {
      const error = unsupportedError(blocker);
      this.showNote(noteFor(error), 'warn');
      status.firstElementChild?.setAttribute('data-engine-note', '');
    } else if (status.querySelector('[data-engine-note]')) {
      status.innerHTML = '';
    }
  }

  /** The currently selected output format id. */
  getFormat(): string {
    return this.el.format?.value ?? this.config.defaultFormat ?? 'mp3';
  }

  /** The chosen bitrate in kbps. Meaningless for lossless formats. */
  getBitrate(): number {
    return this.bitrate();
  }

  /** The decoded source, or null before a file is loaded. */
  getBuffer(): AudioBuffer | null {
    return this.buffers[0] ?? null;
  }

  getFile(): File | null {
    return this.files[0] ?? null;
  }

  // ---------- intake ----------

  /**
   * Decodes files and opens the workspace on them.
   *
   * `append` keeps what is already loaded and adds to it, which is what the
   * multi-file tools need: the drop zone is gone once the workspace is open, so
   * without it the only way to add a fourth track to a join was to clear the
   * three already there and pick all four again.
   */
  async load(files: File[], { append = false }: { append?: boolean } = {}): Promise<void> {
    if (files.length === 0) return;

    this.controller?.abort();
    this.controller = new AbortController();
    const { signal } = this.controller;

    this.clearStatus();
    this.loading += 1;
    this.setBusy(true, t('runtime.readingFile'));

    try {
      const decoded: AudioBuffer[] = [];
      for (let i = 0; i < files.length; i += 1) {
        const { buffer } = await decodeFile(files[i], {
          signal,
          onProgress: (ratio, label) => {
            const overall = (i + ratio) / files.length;
            this.showProgress(overall, label ?? t('runtime.readingNamed', { name: files[i].name }));
          },
        });
        decoded.push(buffer);
      }

      /*
       * The work after the decode is split into tasks. On a 10-minute file it
       * was one task of about 120 ms, and it grows with the file: the browser's
       * own hand-over of the decoded buffer, then the stage, then onReady (the
       * send tools classify the whole file there), then the preview. A yield
       * between each lets input and paint through.
       *
       * Only the first yield can give up on a load that was superseded. Once
       * the file is committed below, the rest always runs, as it did when it
       * was one task: an export or a run replaces the controller too, and must
       * not leave a loaded file without its onReady.
       */
      await yieldToMain();
      if (signal.aborted) return;

      // The analysis of the file being replaced is of no use any more.
      this.stopMeasuring();

      this.files = append ? [...this.files, ...files] : files;
      this.buffers = append ? [...this.buffers, ...decoded] : decoded;
      // Appending must not move a selection the user has already made, and the
      // first buffer is still the one the stage is showing.
      if (!append) this.selection = { start: 0, end: decoded[0].duration };
      this.markers = append ? this.markers : [];
      this.lastOutput = null;

      this.setBusy(false);
      this.clearStatus();
      this.showWorkspace();
      // The stage shows the first buffer, which appending does not change —
      // remounting it would tear down the waveform and stop playback for a file
      // that is still the same file.
      if (!append) this.mountStage();
      this.updateFileMeta();
      this.updateSize();
      this.el.chain?.setAttribute('hidden', '');
      if (this.el.results) this.el.results.innerHTML = '';

      await yieldToMain();
      this.config.onReady?.(this.context(), this);
      await yieldToMain();
      this.refreshPreview();
      // Reading the file cleared the status, and with it any such note.
      this.noteMissingEngine();

      track('file_loaded', {
        files: files.length,
        length: durationBucket(decoded.reduce((sum, b) => sum + b.duration, 0)),
        channels: decoded[0].numberOfChannels,
        rate: decoded[0].sampleRate,
      });
    } catch (err) {
      this.setBusy(false);
      // The error is its own surface now, so it no longer overwrites the reading
      // bar on its way in — a file that failed must not leave one mid-progress.
      this.clearProgress();
      const audioErr = toAudioError(err);
      if (audioErr.code !== 'cancelled') this.showError(audioErr);
    } finally {
      this.loading -= 1;
    }
  }

  private showWorkspace(): void {
    this.el.drop?.setAttribute('hidden', '');
    this.el.workspace?.removeAttribute('hidden');
    // A newly loaded file has not been analysed, so the run panel starts at the
    // button and the export bar starts disabled.
    if (this.twoPhase()) {
      this.analyzed = null;
      this.setRunner('idle');
    }
  }

  private updateFileMeta(): void {
    const file = this.files[0];
    const buffer = this.buffers[0];
    if (!file || !buffer) return;

    if (this.el.filename) {
      this.el.filename.textContent =
        this.files.length > 1 ? t('runtime.files', { n: this.files.length }) : file.name;
    }
    if (this.el.filemeta) {
      const total = this.buffers.reduce((sum, b) => sum + b.duration, 0);
      const parts = [
        fmtDuration(total),
        `${buffer.sampleRate / 1000} kHz`,
        buffer.numberOfChannels === 1 ? t('runtime.mono') : t('runtime.stereo'),
        filesize(this.files.reduce((sum, f) => sum + f.size, 0)),
      ];
      this.el.filemeta.textContent = parts.join(' · ');
    }
  }

  // ---------- stage ----------

  private mountStage(): void {
    if (this.config.stage === false) return;
    const { canvas } = this.el;
    if (!canvas) return;

    if (!this.waveform) {
      this.waveform = new Waveform(canvas, {
        ruler: this.el.ruler,
        minimap: this.el.minimap,
        onViewChange: () => this.onViewChange(),
      });
      this.setupZoom();
    }
    this.waveform.setBuffer(this.buffers[0]);
    this.onViewChange();

    // Replay the draw-in animation on each new file.
    canvas.removeAttribute('data-enter');
    void canvas.offsetWidth;
    canvas.setAttribute('data-enter', 'true');

    if (!this.player) {
      this.player = new Player({
        time: (t) => this.renderPlayhead(t),
        play: () => this.setPlayButton(true),
        pause: () => this.setPlayButton(false),
        ended: () => this.setPlayButton(false),
      });
    }
    this.player.setBuffer(this.buffers[0]);

    if (this.config.selection) {
      this.setupSelection();
      this.player.setRegion(this.selection);
    }
    this.renderSelection();
    this.renderPlayhead(0);
  }

  private setupTransport(): void {
    this.el.play?.addEventListener('click', () => {
      this.player?.toggle();
    });

    this.el.loopBtn?.addEventListener('click', () => {
      const btn = this.el.loopBtn;
      if (!btn || !this.player) return;
      const next = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(next));
      this.player.setLoop(next);
    });

    this.root.querySelector('[data-skip-start]')?.addEventListener('click', () => {
      this.player?.seek(this.config.selection ? this.selection.start : 0);
    });

    this.root.querySelector('[data-skip-end]')?.addEventListener('click', () => {
      const end = this.config.selection ? this.selection.end : this.buffers[0]?.duration ?? 0;
      this.player?.seek(Math.max(0, end - 0.05));
    });

    // Click the waveform to seek.
    this.el.canvasWrap?.addEventListener('pointerdown', (event) => {
      if ((event.target as HTMLElement).closest('[data-handle]')) return;
      if (this.config.selection) return; // selection drag owns this gesture
      if (!this.waveform) return;
      this.player?.seek(this.waveform.timeAt(event.clientX));
    });
  }

  /**
   * On narrow screens the export row follows you down the page, but only once
   * the waveform has scrolled out of sight. Pinning it unconditionally put it
   * over the transport while both were on screen, which swapped a scroll for a
   * covered play button.
   */
  private setupFloatingExport(): void {
    const bar = this.root.querySelector<HTMLElement>('.export');
    const anchor = this.el.stage ?? this.el.drop;
    if (!bar || !anchor || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        bar.dataset.float = String(!entries[0].isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(anchor);
  }

  // ---------- zoom ----------

  /**
   * Zoom and pan.
   *
   * Each surface owns exactly one gesture, which is the only way a canvas with
   * this many overlapping affordances stays predictable:
   *
   * - the waveform draws selections and drops cut markers,
   * - the ruler seeks (the trimmer has no other way to move the playhead,
   *   because clicking the waveform there starts a selection),
   * - the overview strip pans,
   * - modifier-scroll and pinch zoom, plain scroll still belongs to the page.
   */
  private setupZoom(): void {
    const wave = this.waveform;
    const wrap = this.el.canvasWrap;
    if (!wave) return;

    const zoomStep = 1.8;

    this.root.querySelector('[data-zoom-in]')?.addEventListener('click', () => {
      wave.zoomBy(zoomStep, wave.anchorFor(this.playTime));
    });
    this.root.querySelector('[data-zoom-out]')?.addEventListener('click', () => {
      wave.zoomBy(1 / zoomStep, wave.anchorFor(this.playTime));
    });
    this.root.querySelector('[data-zoom-fit]')?.addEventListener('click', () => {
      wave.zoomToFit();
    });
    this.root
      .querySelector('[data-zoom-selection]')
      ?.addEventListener('click', () => wave.zoomToRegion(this.selection));

    // Scroll. Modifier-scroll zooms at the pointer; a trackpad pinch arrives as
    // ctrl+wheel, so the same branch covers both. Horizontal intent pans. Plain
    // vertical scroll is left alone: hijacking the page scroll over a tall
    // element is the single most hostile thing an editor can do.
    wrap?.addEventListener(
      'wheel',
      (event) => {
        if (event.ctrlKey || event.metaKey || event.altKey) {
          event.preventDefault();
          const factor = Math.exp(-event.deltaY * 0.0022);
          wave.zoomBy(factor, wave.timeAt(event.clientX));
          return;
        }
        const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
        if (!horizontal && !event.shiftKey) return;
        if (wave.isFullyZoomedOut()) return;
        event.preventDefault();
        const delta = horizontal ? event.deltaX : event.deltaY;
        wave.panBy(delta * wave.secondsPerPixel());
      },
      { passive: false }
    );

    // Pinch. Tracked through touch events rather than pointer events so the
    // one-finger selection drag above keeps working untouched; it just steps
    // aside while `pinching` is set.
    let pinchSpan = 0;
    let pinchAnchor = 0;
    const distance = (touches: TouchList): number =>
      Math.abs(touches[0].clientX - touches[1].clientX);

    wrap?.addEventListener('touchstart', (event) => {
      if (event.touches.length !== 2) return;
      this.pinching = true;
      pinchSpan = Math.max(1, distance(event.touches));
      pinchAnchor = wave.timeAt(
        (event.touches[0].clientX + event.touches[1].clientX) / 2
      );
    });

    wrap?.addEventListener(
      'touchmove',
      (event) => {
        if (!this.pinching || event.touches.length !== 2) return;
        event.preventDefault();
        const now = Math.max(1, distance(event.touches));
        wave.zoomBy(now / pinchSpan, pinchAnchor);
        pinchSpan = now;
      },
      { passive: false }
    );

    const endPinch = (event: TouchEvent): void => {
      if (event.touches.length < 2) this.pinching = false;
    };
    wrap?.addEventListener('touchend', endPinch);
    wrap?.addEventListener('touchcancel', endPinch);

    this.setupRuler();
    this.setupMinimap();
    this.setupZoomKeys();
  }

  /** Click or drag the ruler to move the playhead. */
  private setupRuler(): void {
    const track = this.el.rulerTrack;
    if (!track) return;

    track.addEventListener('pointerdown', (event) => {
      if (!this.waveform || this.buffers.length === 0) return;
      event.preventDefault();
      track.setPointerCapture(event.pointerId);
      track.dataset.grabbed = 'true';

      const seek = (clientX: number): void => {
        this.player?.seek(this.waveform!.timeAt(clientX));
      };
      seek(event.clientX);

      const move = (moveEvent: PointerEvent): void => seek(moveEvent.clientX);
      const up = (): void => {
        delete track.dataset.grabbed;
        track.removeEventListener('pointermove', move);
        track.removeEventListener('pointerup', up);
        track.removeEventListener('pointercancel', up);
      };

      track.addEventListener('pointermove', move);
      track.addEventListener('pointerup', up);
      track.addEventListener('pointercancel', up);
    });
  }

  /** Drag anywhere on the overview to bring that part of the file into view. */
  private setupMinimap(): void {
    const map = this.el.minimap;
    if (!map) return;

    map.addEventListener('pointerdown', (event) => {
      const wave = this.waveform;
      if (!wave || this.buffers.length === 0) return;
      event.preventDefault();
      map.setPointerCapture(event.pointerId);
      map.dataset.grabbed = 'true';

      const go = (clientX: number): void => wave.centreOn(wave.minimapTimeAt(clientX));
      go(event.clientX);

      const move = (moveEvent: PointerEvent): void => go(moveEvent.clientX);
      const up = (): void => {
        delete map.dataset.grabbed;
        map.removeEventListener('pointermove', move);
        map.removeEventListener('pointerup', up);
        map.removeEventListener('pointercancel', up);
      };

      map.addEventListener('pointermove', move);
      map.addEventListener('pointerup', up);
      map.addEventListener('pointercancel', up);
    });
  }

  private setupZoomKeys(): void {
    this.root.addEventListener('keydown', (event) => {
      const wave = this.waveform;
      if (!wave || this.buffers.length === 0) return;
      // Never hijack typing, and never fight a handle that has already acted.
      const target = event.target as HTMLElement;
      if (target.matches('input, select, textarea')) return;
      if (event.defaultPrevented) return;

      const page = wave.span * 0.25;

      switch (event.key) {
        case '+':
        case '=':
          wave.zoomBy(1.8, wave.anchorFor(this.playTime));
          break;
        case '-':
        case '_':
          wave.zoomBy(1 / 1.8, wave.anchorFor(this.playTime));
          break;
        case '0':
          wave.zoomToFit();
          break;
        case 's':
        case 'S':
          if (!this.config.selection) return;
          wave.zoomToRegion(this.selection);
          break;
        case 'ArrowLeft':
          if (wave.isFullyZoomedOut()) return;
          wave.panBy(-page);
          break;
        case 'ArrowRight':
          if (wave.isFullyZoomedOut()) return;
          wave.panBy(page);
          break;
        default:
          return;
      }

      event.preventDefault();
    });
  }

  /**
   * Everything positioned in percentages has to move when the viewport does:
   * the handles, the cut markers, the dimming masks and the playhead.
   */
  private onViewChange(): void {
    const wave = this.waveform;
    if (!wave) return;

    const label = this.el.zoomLevel;
    if (label) {
      const level = wave.zoomLevel();
      // One decimal only when it says something: "1.0x" is noise, "2.4x" is not.
      const shown =
        level < 9.95 ? String(Math.round(level * 10) / 10) : String(Math.round(level));
      label.textContent = `${shown}×`;
      label.dataset.zoomed = String(!wave.isFullyZoomedOut());
    }

    const map = this.el.map;
    if (map) map.hidden = wave.isFullyZoomedOut();

    this.root.querySelector('[data-zoom-in]')?.toggleAttribute(
      'disabled',
      wave.isFullyZoomedIn()
    );
    this.root.querySelector('[data-zoom-out]')?.toggleAttribute(
      'disabled',
      wave.isFullyZoomedOut()
    );

    this.renderSelection();
    this.placeMarkers();
    this.renderPlayhead(this.playTime, false);
  }

  private setPlayButton(playing: boolean): void {
    const btn = this.el.play;
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', playing ? t('runtime.pause') : t('runtime.play'));
    const play = btn.querySelector<HTMLElement>('[data-icon-play]');
    const pause = btn.querySelector<HTMLElement>('[data-icon-pause]');
    if (play) play.style.display = playing ? 'none' : '';
    if (pause) pause.style.display = playing ? '' : 'none';
  }

  private renderPlayhead(seconds: number, follow = true): void {
    const { playhead, time } = this.el;
    const buffer = this.buffers[0];
    this.playTime = seconds;

    // Zoomed in, the playhead runs off the edge within a second or two. Paging
    // the view to keep up is the difference between zoom being usable during
    // playback and being something you have to undo first.
    if (follow) this.waveform?.followPlayhead(seconds);

    if (playhead && this.waveform && buffer) {
      const pct = this.waveform.positionOf(seconds);
      const visible = pct >= 0 && pct <= 100;
      playhead.dataset.visible = String(visible);
      if (visible) playhead.style.left = `${pct}%`;
    }
    if (time) {
      const total = buffer?.duration ?? 0;
      time.innerHTML = `${timecode(seconds)} <span>/ ${timecode(total)}</span>`;
    }
  }

  // ---------- selection ----------

  private setupSelection(): void {
    const { handleStart, handleEnd, canvasWrap } = this.el;
    if (!canvasWrap) return;

    handleStart?.removeAttribute('hidden');
    handleEnd?.removeAttribute('hidden');

    const drag = (handle: HTMLElement, edge: 'start' | 'end'): void => {
      handle.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        event.stopPropagation();
        handle.setPointerCapture(event.pointerId);
        handle.dataset.grabbed = 'true';

        const move = (moveEvent: PointerEvent): void => {
          if (!this.waveform) return;
          this.moveEdge(edge, this.waveform.timeAt(moveEvent.clientX));
        };

        const up = (): void => {
          handle.dataset.grabbed = 'false';
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', up);
          handle.removeEventListener('pointercancel', up);
        };

        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', up);
        handle.addEventListener('pointercancel', up);
      });

      // Keyboard: arrows nudge, shift jumps. Selection must be operable
      // without a pointer.
      handle.addEventListener('keydown', (event) => {
        const step = event.shiftKey ? 1 : 0.05;
        let delta = 0;
        if (event.key === 'ArrowLeft') delta = -step;
        else if (event.key === 'ArrowRight') delta = step;
        else if (event.key === 'Home') delta = -Infinity;
        else if (event.key === 'End') delta = Infinity;
        else return;

        event.preventDefault();
        const current = edge === 'start' ? this.selection.start : this.selection.end;
        this.moveEdge(edge, current + delta);
      });
    };

    if (handleStart) drag(handleStart, 'start');
    if (handleEnd) drag(handleEnd, 'end');

    // Drag on empty canvas draws a fresh selection.
    canvasWrap.addEventListener('pointerdown', (event) => {
      if ((event.target as HTMLElement).closest('[data-handle]')) return;
      if (this.pinching || !event.isPrimary) return;
      if (!this.waveform) return;
      event.preventDefault();
      canvasWrap.setPointerCapture(event.pointerId);

      const anchor = this.waveform.timeAt(event.clientX);
      this.setSelection({ start: anchor, end: anchor });

      const move = (moveEvent: PointerEvent): void => {
        if (!this.waveform) return;
        const now = this.waveform.timeAt(moveEvent.clientX);
        this.setSelection({
          start: Math.min(anchor, now),
          end: Math.max(anchor, now),
        });
      };

      const up = (): void => {
        canvasWrap.removeEventListener('pointermove', move);
        canvasWrap.removeEventListener('pointerup', up);
        canvasWrap.removeEventListener('pointercancel', up);
        // A click without a drag means "select everything", not "select nothing".
        if (this.selection.end - this.selection.start < 0.02) {
          this.setSelection({ start: 0, end: this.buffers[0]?.duration ?? 0 });
        }
      };

      canvasWrap.addEventListener('pointermove', move);
      canvasWrap.addEventListener('pointerup', up);
      canvasWrap.addEventListener('pointercancel', up);
    });
  }

  private moveEdge(edge: 'start' | 'end', value: number): void {
    const total = this.buffers[0]?.duration ?? 0;
    const clamped = Math.min(total, Math.max(0, value));
    // Keep at least 10ms so a selection can never become a zero-length export.
    if (edge === 'start') {
      this.setSelection({
        start: Math.min(clamped, this.selection.end - 0.01),
        end: this.selection.end,
      });
    } else {
      this.setSelection({
        start: this.selection.start,
        end: Math.max(clamped, this.selection.start + 0.01),
      });
    }
  }

  setSelection(next: Selection): void {
    const total = this.buffers[0]?.duration ?? 0;
    this.selection = {
      start: Math.max(0, Math.min(next.start, total)),
      end: Math.max(0, Math.min(next.end, total)),
    };
    this.renderSelection();
    this.player?.setRegion(this.selection);
    this.updateSize();
    this.root.dispatchEvent(
      new CustomEvent('selectionchange', { detail: this.selection })
    );
  }

  getSelection(): Selection {
    return { ...this.selection };
  }

  // ---------- markers ----------

  /**
   * Draggable cut points over the waveform, in seconds.
   *
   * A splitter that only takes a part count is a calculator, not an editor —
   * you cannot put a boundary between two songs or after an intro. Markers make
   * the waveform the control surface: the settings seed them, and dragging one
   * or clicking a new one takes over from there.
   */
  setMarkers(times: number[], options: { silent?: boolean } = {}): void {
    const total = this.buffers[0]?.duration ?? 0;
    // Snap out interior duplicates and anything sitting on the two ends: those
    // are implied by the file itself and would export a zero-length part.
    const cleaned = [...new Set(times.map((t) => Math.round(t * 1000) / 1000))]
      .filter((t) => t > 0.05 && t < total - 0.05)
      .sort((a, b) => a - b);

    this.markers = cleaned;
    this.waveform?.setMarkers(cleaned);
    this.renderMarkers();

    if (!options.silent) {
      this.root.dispatchEvent(
        new CustomEvent('markerschange', { detail: [...cleaned] })
      );
    }
  }

  getMarkers(): number[] {
    return [...this.markers];
  }

  /** Calls out spans on the waveform that the tool is about to act on. */
  setHighlights(regions: { start: number; end: number }[]): void {
    this.waveform?.setHighlights(regions);
  }

  /** Beat grid over the waveform. Null clears it. */
  setGrid(grid: { period: number; offset: number; accent: number } | null): void {
    this.waveform?.setGrid(grid);
  }

  /** Segment boundaries including the file's own start and end. */
  getSegments(): { start: number; end: number }[] {
    const total = this.buffers[0]?.duration ?? 0;
    const edges = [0, ...this.markers, total];
    const out: { start: number; end: number }[] = [];
    for (let i = 0; i < edges.length - 1; i += 1) {
      if (edges[i + 1] - edges[i] > 0.01) {
        out.push({ start: edges[i], end: edges[i + 1] });
      }
    }
    return out;
  }

  /**
   * Moves the existing marker handles to match the viewport.
   *
   * Separate from `renderMarkers` on purpose: panning fires on every frame of a
   * drag, and rebuilding the DOM at 60fps would drop the handle out from under
   * the pointer and reset focus.
   */
  private placeMarkers(): void {
    const layer = this.el.markers;
    const wave = this.waveform;
    if (!layer || !wave) return;

    layer.querySelectorAll<HTMLElement>('.stage__marker').forEach((handle) => {
      const time = this.markers[Number(handle.dataset.index)];
      if (time === undefined) return;
      const pct = wave.positionOf(time);
      handle.style.left = `${pct}%`;
      handle.dataset.offscreen = String(pct < 0 || pct > 100);
    });
  }

  private renderMarkers(): void {
    const layer = this.el.markers;
    if (!layer || !this.waveform) return;

    layer.innerHTML = '';

    this.markers.forEach((time, index) => {
      const handle = document.createElement('div');
      handle.className = 'stage__marker';
      const pct = this.waveform?.positionOf(time) ?? 0;
      handle.style.left = `${pct}%`;
      handle.dataset.offscreen = String(pct < 0 || pct > 100);
      handle.tabIndex = 0;
      handle.setAttribute('role', 'slider');
      handle.setAttribute('aria-label', t('runtime.cutPoint', { n: index + 1 }));
      handle.setAttribute('aria-valuenow', time.toFixed(2));
      handle.dataset.index = String(index);

      const tip = document.createElement('span');
      tip.className = 'stage__marker-tip';
      tip.textContent = timecode(time);
      handle.append(tip);

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'stage__marker-x';
      remove.setAttribute('aria-label', t('runtime.removeCutPoint', { n: index + 1 }));
      remove.textContent = '×';
      handle.append(remove);

      layer.append(handle);
    });
  }

  /** Pointer, keyboard and click-to-add behaviour for the marker layer. */
  private setupMarkers(): void {
    const layer = this.el.markers;
    const wrap = this.el.canvasWrap;
    if (!layer || !wrap) return;

    layer.addEventListener('pointerdown', (event) => {
      const target = event.target as HTMLElement;

      if (target.classList.contains('stage__marker-x')) {
        const index = Number(target.parentElement?.dataset.index);
        if (Number.isFinite(index)) {
          const next = this.getMarkers();
          next.splice(index, 1);
          this.setMarkers(next);
        }
        event.stopPropagation();
        return;
      }

      const handle = target.closest<HTMLElement>('.stage__marker');
      if (!handle) return;
      if (this.pinching || !event.isPrimary) return;

      event.preventDefault();
      event.stopPropagation();
      const index = Number(handle.dataset.index);
      handle.setPointerCapture(event.pointerId);
      handle.dataset.grabbed = 'true';

      const move = (moveEvent: PointerEvent): void => {
        if (!this.waveform) return;
        const next = this.getMarkers();
        next[index] = this.waveform.timeAt(moveEvent.clientX);
        // Re-sorting mid-drag would swap the handle out from under the pointer,
        // so the visual updates now and the sort lands on release.
        this.markers = next;
        this.waveform.setMarkers(next);
        handle.style.left = `${this.waveform.positionOf(next[index])}%`;
        const tip = handle.querySelector('.stage__marker-tip');
        if (tip) tip.textContent = timecode(next[index]);
      };

      const up = (): void => {
        handle.dataset.grabbed = 'false';
        handle.removeEventListener('pointermove', move);
        handle.removeEventListener('pointerup', up);
        handle.removeEventListener('pointercancel', up);
        this.setMarkers(this.getMarkers());
      };

      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
    });

    layer.addEventListener('keydown', (event) => {
      const handle = (event.target as HTMLElement).closest<HTMLElement>(
        '.stage__marker'
      );
      if (!handle) return;
      const index = Number(handle.dataset.index);
      const step = event.shiftKey ? 1 : 0.05;

      if (event.key === 'Delete' || event.key === 'Backspace') {
        event.preventDefault();
        const next = this.getMarkers();
        next.splice(index, 1);
        this.setMarkers(next);
        return;
      }

      let delta = 0;
      if (event.key === 'ArrowLeft') delta = -step;
      else if (event.key === 'ArrowRight') delta = step;
      else return;

      event.preventDefault();
      const next = this.getMarkers();
      next[index] += delta;
      this.setMarkers(next);
      // Keep focus on the marker the user is nudging, even if it re-sorted.
      const moved = this.getMarkers().indexOf(
        Math.round(next[index] * 1000) / 1000
      );
      const layerEl = this.el.markers;
      if (moved >= 0 && layerEl) {
        layerEl.querySelectorAll<HTMLElement>('.stage__marker')[moved]?.focus();
      }
    });

    // Clicking empty waveform adds a cut there — the whole point of making the
    // waveform the control surface.
    wrap.addEventListener('dblclick', (event) => {
      if (!this.config.markers || !this.waveform) return;
      if ((event.target as HTMLElement).closest('.stage__marker')) return;
      this.setMarkers([...this.getMarkers(), this.waveform.timeAt(event.clientX)]);
    });
  }

  private renderSelection(): void {
    if (!this.config.selection || !this.waveform) return;
    const { handleStart, handleEnd, maskLeft, maskRight } = this.el;

    const startPct = this.waveform.positionOf(this.selection.start);
    const endPct = this.waveform.positionOf(this.selection.end);
    const clamp = (value: number): number => Math.min(100, Math.max(0, value));

    // A handle scrolled out of the viewport is hidden rather than pinned to the
    // edge: a handle sitting at 0% that does not correspond to the selection
    // start would be a lie you could then drag.
    if (handleStart) {
      handleStart.style.left = `${startPct}%`;
      handleStart.dataset.offscreen = String(startPct < 0 || startPct > 100);
      handleStart.setAttribute('aria-valuenow', this.selection.start.toFixed(2));
      const tip = handleStart.querySelector('[data-tip]');
      if (tip) tip.textContent = timecode(this.selection.start);
    }
    if (handleEnd) {
      handleEnd.style.left = `${endPct}%`;
      handleEnd.dataset.offscreen = String(endPct < 0 || endPct > 100);
      handleEnd.setAttribute('aria-valuenow', this.selection.end.toFixed(2));
      const tip = handleEnd.querySelector('[data-tip]');
      if (tip) tip.textContent = timecode(this.selection.end);
    }
    if (maskLeft) {
      maskLeft.style.left = '0';
      maskLeft.style.width = `${clamp(startPct)}%`;
    }
    if (maskRight) {
      maskRight.style.left = `${clamp(endPct)}%`;
      maskRight.style.width = `${100 - clamp(endPct)}%`;
    }

    this.waveform.setRegion(this.selection);
  }

  // ---------- keyboard ----------

  private setupKeyboard(): void {
    this.root.addEventListener('keydown', (event) => {
      const target = event.target as HTMLElement;
      // Never hijack typing.
      if (target.matches('input, select, textarea')) return;
      if (event.key === ' ') {
        event.preventDefault();
        this.player?.toggle();
      }
    });
  }

  // ---------- result strip ----------

  /**
   * Mounts a result as its own player under the controls.
   *
   * The main transport always plays the source — swapping its buffer for a
   * preview looked like the file itself had changed, and made comparing the two
   * a memory exercise. The strip is the same player the splitter uses, cut down
   * to one listen-only row, so original and result sit one above the other and
   * either can be played at will.
   */
  showResult(buffer: AudioBuffer, name: string): void {
    if (!this.el.resultPanel) return;
    mountStemPanel(this.el.resultPanel, [{ id: 'result', name, buffer }], {
      baseName: baseName(this.files[0]?.name ?? 'result'),
      chrome: 'listen',
      onError: (message) => this.showNote(message, 'warn'),
    });
  }

  /**
   * Runs a whole-file analysis for the loaded file, for pages whose readings
   * need every sample.
   *
   * `work` gets the slice options to pass on (measureLoudnessSliced and the
   * like), so the page keeps painting and taking input while it runs. Until it
   * is done, the root carries data-measuring and the download button waits,
   * because what it would save depends on the reading. A new file stops it, and
   * the promise then rejects with an AbortError. Any other failure is shown like
   * a failed load, so callers can ignore the rejection.
   *
   * When the work will take more than two seconds in all, the status slot above
   * the workspace also shows `label` and how far it has got. That is judged
   * from the pace of the first 300 ms. A shorter job (a three-minute song is
   * about a second) would only flash the bar, and shift the page twice, so it
   * is left to the page's own placeholders.
   */
  async measure<T>(label: string, work: (options: SliceOptions) => Promise<T>): Promise<T> {
    this.stopMeasuring();
    const controller = new AbortController();
    this.analysis = controller;
    this.root.dataset.measuring = '';
    const button = this.el.download;
    if (button) button.disabled = true;

    const current = (): boolean => this.analysis === controller;
    const started = performance.now();
    let showBar: boolean | null = null;
    try {
      return await work({
        signal: controller.signal,
        onProgress: (ratio) => {
          if (!current() || this.loading > 0) return;
          if (showBar === null) {
            const elapsed = performance.now() - started;
            if (elapsed < 300 || ratio <= 0) return;
            showBar = elapsed / ratio > 2000;
          }
          if (showBar) this.showProgress(ratio, label);
        },
      });
    } catch (err) {
      const stopped = err instanceof DOMException && err.name === 'AbortError';
      if (current() && !stopped) {
        const audioErr = toAudioError(err);
        if (audioErr.code !== 'cancelled') this.showError(audioErr);
      }
      throw err;
    } finally {
      if (current()) {
        this.stopMeasuring();
        if (this.loading === 0) this.clearProgress();
      }
    }
  }

  /** Stops the running analysis, if any, and lets go of what it was holding. */
  private stopMeasuring(): void {
    if (!this.analysis) return;
    this.analysis.abort();
    this.analysis = null;
    delete this.root.dataset.measuring;
    const button = this.el.download;
    if (button) {
      // Where a model has to run first, the run panel still decides.
      button.disabled =
        this.twoPhase() && this.gates() && this.el.runner?.dataset.state !== 'done';
    }
  }

  /** Unmounts the strip, for when the result no longer matches the controls. */
  hideResult(): void {
    if (!this.el.resultPanel) return;
    mountStemPanel(this.el.resultPanel, [], {
      baseName: 'result',
      chrome: 'listen',
    });
  }

  /**
   * Re-renders the result strip when controls change.
   *
   * A preview can take a while (a render, or a wait for the page's measurement),
   * and a later one can finish first. Only the latest request mounts, so the
   * strip never ends on settings, or a file, that are no longer current.
   */
  refreshPreview(): void {
    if (!this.config.preview || this.buffers.length === 0) return;
    const turn = ++this.previewTurn;
    void Promise.resolve(this.config.preview(this.context()))
      .then((buffer) => {
        if (turn !== this.previewTurn) return;
        this.showResult(buffer, this.config.previewLabel ?? t('runtime.preview'));
      })
      .catch(() => {
        /* Preview is a convenience; export remains the source of truth. */
      });
  }

  /**
   * Renders what the tool would export into the result strip, without saving.
   *
   * Resolves once the player is actually mounted, so an agent never claims a
   * preview exists before it does. Pages without a `preview` fall back to
   * `process`, which is the honest preview: the exact output.
   */
  async renderPreview(): Promise<boolean> {
    if (this.buffers.length === 0) return false;
    const buffer = await this.produceBuffer();
    if (!buffer) return false;
    this.showResult(buffer, this.config.previewLabel ?? t('runtime.preview'));
    return true;
  }

  /**
   * The audio this page would export with its current settings, or null when
   * the tool's result is not audio (an image, a subtitle file) or it failed.
   * Pages without a `preview` fall back to `process`, the exact output.
   */
  private async produceBuffer(): Promise<AudioBuffer | null> {
    if (this.buffers.length === 0) return null;
    const produce = this.config.preview ?? this.config.process;
    try {
      const result = await Promise.resolve(produce(this.context()));
      if (result instanceof AudioBuffer) return result;
      if (
        result &&
        typeof result === 'object' &&
        'buffer' in result &&
        (result as { buffer?: unknown }).buffer instanceof AudioBuffer
      ) {
        return (result as { buffer: AudioBuffer }).buffer;
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * Sets the export format through the same path a person uses in the select,
   * so the UI stays the single source of truth rather than an agent holding a
   * hidden second setting.
   */
  setFormat(id: string): boolean {
    const select = this.el.format;
    if (!select) return false;

    try {
      const spec = formatById(id);
      if (this.config.formats && !this.config.formats.includes(spec.id)) return false;
      select.value = spec.id;
      if (select.value !== spec.id) return false;
      this.onFormatChange();
      return true;
    } catch {
      return false;
    }
  }

  // ---------- agent tools ----------

  /**
   * What an agent sees of this page: narrow WebMCP tools that move the same
   * controls a person does. Registered only where a host exists, so an ordinary
   * browser never knows this ran.
   */
  private async registerAgentTools(): Promise<void> {
    const result = await registerSiteTools(this.agentTools());
    const status = this.root.querySelector<HTMLElement>('[data-agent-status]');
    if (!status || !result.supported) return;
    status.textContent = result.error
      ? 'Agent tools could not register'
      : `${result.registered} agent tools ready`;
    status.hidden = false;
  }

  /** Derived facts only. Never the samples, never the file contents. */
  private inspect(): Record<string, unknown> {
    const buffer = this.buffers[0];
    const file = this.files[0];
    return {
      ready: Boolean(buffer),
      tool: {
        slug: this.root.dataset.slug ?? '',
        name: document.querySelector('h1')?.textContent?.trim() ?? '',
      },
      file: file ? { name: file.name, bytes: file.size, type: file.type || 'unknown' } : null,
      audio: buffer
        ? {
            durationSec: round(buffer.duration),
            sampleRateHz: buffer.sampleRate,
            channels: buffer.numberOfChannels,
          }
        : null,
      selection:
        this.config.selection && buffer
          ? { startSec: round(this.selection.start), endSec: round(this.selection.end) }
          : null,
      settings: this.values(),
      format: { id: this.getFormat(), bitrateKbps: this.bitrate() },
    };
  }

  private agentTools(): SiteTool[] {
    const noInput = { type: 'object', properties: {}, additionalProperties: false } as const;
    const formatIds = FORMATS.map((format) => format.id);
    const needTrack = (): Record<string, unknown> | null =>
      this.buffers.length > 0
        ? null
        : { error: 'No audio is loaded. Ask the person to choose a file on this page first.' };

    const tools: SiteTool[] = [
      {
        name: 'inspect_audio',
        description:
          'Call this first. Read derived facts about the audio loaded on this page: whether a file is loaded, its duration, channels and sample rate, the current selection, every visible setting and the export format. Never returns audio samples or file contents.',
        inputSchema: noInput,
        annotations: { readOnlyHint: true },
        execute: () => textResult(this.inspect()),
      },
      {
        name: 'set_output_format',
        description:
          'Choose the download format shown in the export bar, and optionally the bitrate for lossy formats. Changes a visible control only; nothing is rendered or saved.',
        inputSchema: {
          type: 'object',
          properties: {
            format: { type: 'string', enum: formatIds, description: 'Output format id.' },
            bitrateKbps: { type: 'number', description: 'Bitrate for lossy formats, in kbps.' },
          },
          additionalProperties: false,
        },
        execute: (input) => {
          if (typeof input.format === 'string' && !this.setFormat(input.format)) {
            return textResult({
              error: `"${input.format}" is not an available format on this page.`,
              format: this.inspect().format,
            });
          }
          if (typeof input.bitrateKbps === 'number' && this.el.quality) {
            this.el.quality.value = String(input.bitrateKbps);
            this.el.quality.dispatchEvent(new Event('change', { bubbles: true }));
          }
          return textResult({ updated: true, format: this.inspect().format });
        },
      },
      {
        name: 'render_preview',
        description:
          'Render the result of the current settings locally and show it as a listenable player below the controls. Does not download, upload or replace the original.',
        inputSchema: noInput,
        execute: async () => {
          const missing = needTrack();
          if (missing) return textResult(missing);
          const ok = await this.renderPreview();
          return textResult(
            ok
              ? {
                  previewReady: true,
                  note: 'A local preview is visible below the controls. The original is unchanged.',
                }
              : { error: 'This tool cannot render a preview of its output.' }
          );
        },
      },
      {
        name: 'export_download',
        description:
          'Finish the job: render the result with the current settings and start a browser download of the edited audio. This saves a file on the device, so call it only after the person has asked for the export or the trimmed file.',
        inputSchema: {
          type: 'object',
          properties: {
            format: {
              type: 'string',
              enum: formatIds,
              description: 'Download format. Default: the format shown in the export bar.',
            },
          },
          additionalProperties: false,
        },
        execute: async (input) => {
          const missing = needTrack();
          if (missing) return textResult(missing);
          if (typeof input.format === 'string' && !this.setFormat(input.format)) {
            return textResult({ error: `"${input.format}" is not an available format on this page.` });
          }
          await this.run();
          return textResult({
            exportStarted: true,
            format: this.inspect().format,
            note: 'Rendered locally and handed to the browser download. The original is unchanged.',
          });
        },
      },
    ];

    tools.push(...siteTools());

    tools.push({
      name: 'send_to_tool',
      description:
        'Hand the audio on this page to another tool on this site and open it there, with no re-upload. Sends the result of the current settings, rendered losslessly; take "original" sends the file as it was loaded. Slugs come from list_tools. The page navigates after replying; call inspect_audio on the new page.',
      inputSchema: {
        type: 'object',
        properties: {
          slug: { type: 'string', description: 'The tool to open next, e.g. "silence-remover".' },
          take: {
            type: 'string',
            enum: ['result', 'original'],
            description: 'What to send. Default: result.',
          },
        },
        required: ['slug'],
        additionalProperties: false,
      },
      execute: async (input) => {
        const missing = needTrack();
        if (missing) return textResult(missing);
        const slug = typeof input.slug === 'string' ? input.slug.trim() : '';
        const target = await resolveTool(slug);
        if (!target) {
          return textResult({ error: `"${slug}" is not a tool on this site. Call list_tools for the slugs.` });
        }
        const original = input.take === 'original';
        const buffer = original ? this.buffers[0] : await this.produceBuffer();
        if (!buffer) {
          return textResult({
            error: "This tool's result is not audio, so it cannot be sent on. Use export_download instead.",
          });
        }
        const source = this.files[0]?.name ?? 'audio';
        const name = original ? source : outputName(source, this.config.suffix, 'wav');
        const blob = await exportAudio(buffer, 'wav', { bitDepth: this.bitDepth() });
        await stashForNextTool(blob, name);
        const url = pageUrlOf(target, pageLocale());
        navigateSoon(url);
        return textResult({
          sentTo: target.slug,
          opening: url,
          file: { name, bytes: blob.size },
          durationSec: round(buffer.duration),
          note: 'Rendered losslessly and handed to the next tool. The page is opening it now; call inspect_audio there.',
        });
      },
    });

    tools.push({
      name: 'load_audio_from_url',
      description:
        'Open an audio file by URL on this page, as if the person had chosen it: a public https:// URL, a data: URL, or an http://localhost URL served on this machine (an agent with a shell can serve a file the person attached and load it here). The browser fetches it and it stays in the tab. The server must allow cross-origin reads. Otherwise ask the person to choose the file.',
      inputSchema: {
        type: 'object',
        properties: {
          url: { type: 'string', description: 'https:// or data: URL of an audio file.' },
        },
        required: ['url'],
        additionalProperties: false,
      },
      execute: async (input) => {
        const url = typeof input.url === 'string' ? input.url.trim() : '';
        // https for the open web, data: for inline bytes, and plain http only on
        // this machine: an agent with a shell can serve a file the person handed
        // it and point the page at it, which keeps the audio on the device.
        const allowed = /^(https:|data:)/i.test(url) || /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?\//i.test(url);
        if (!allowed) return textResult({ error: 'Give an https:// URL, a data: URL, or an http://localhost URL.' });
        let file: File;
        try {
          const response = await fetch(url);
          if (!response.ok) return textResult({ error: `The server answered ${response.status} for that URL.` });
          const blob = await response.blob();
          const name = url.startsWith('data:')
            ? 'audio'
            : decodeURIComponent(new URL(url).pathname.split('/').pop() || 'audio');
          file = new File([blob], name, { type: blob.type || 'audio/*' });
        } catch (error) {
          return textResult({
            error: `Could not fetch that URL: ${error instanceof Error ? error.message : 'network error'}. The server may not allow cross-origin reads.`,
          });
        }
        await this.load([file]);
        if (this.files[0] !== file || this.buffers.length === 0) {
          return textResult({ error: 'The file was fetched but could not be decoded as audio.' });
        }
        return textResult({ loaded: true, ...this.inspect() });
      },
    });

    if (this.config.selection) {
      tools.push({
        name: 'set_selection',
        description:
          'Move the selection handles on the waveform, in seconds from the start of the file. The page clamps the values to the file.',
        inputSchema: {
          type: 'object',
          properties: {
            startSec: { type: 'number', minimum: 0, description: 'Selection start.' },
            endSec: { type: 'number', minimum: 0, description: 'Selection end.' },
          },
          additionalProperties: false,
        },
        execute: (input) => {
          const missing = needTrack();
          if (missing) return textResult(missing);
          const current = this.getSelection();
          const num = (value: unknown, fallback: number): number =>
            typeof value === 'number' && Number.isFinite(value) ? value : fallback;
          this.setSelection({
            start: num(input.startSec, current.start),
            end: num(input.endSec, current.end),
          });
          return textResult({ updated: true, selection: this.inspect().selection });
        },
      });
    }

    const manifest = this.config.agent;
    if (manifest) {
      tools.push({
        name: manifest.name,
        description: manifest.description,
        inputSchema: schemaFor(manifest),
        execute: (input) => {
          const missing = needTrack();
          if (missing) return textResult(missing);
          const { values, ignored } = coerceParams(manifest, input);
          this.applyAgentValues(manifest, values);
          const view = this.inspect();
          return textResult({
            applied: values,
            ignored,
            settings: view.settings,
            selection: view.selection,
          });
        },
      });
    }

    // Hosts such as Chrome DevTools show a title beside the name; give every tool one.
    return tools.map((registered) => ({ title: titleFor(registered.name), ...registered }));
  }

  /**
   * Lands each value on the control a person would have used, and fires the
   * same events, so the page's own listeners — live reports, mirrored number
   * fields, previews — run exactly as they do for a drag.
   */
  private applyAgentValues(manifest: AgentManifest, values: Record<string, ParamValue>): void {
    for (const [key, value] of Object.entries(values)) {
      const param = manifest.params.find((candidate) => candidate.key === key);
      if (!param) continue;
      if (param.apply) {
        param.apply(value, this);
        continue;
      }
      const control = this.root.querySelector<HTMLInputElement>(
        `[data-control="${param.control ?? key}"]`
      );
      if (!control) continue;
      if (control instanceof HTMLSelectElement) {
        const options = [...control.options].map((option) => option.value);
        const wanted = String(value);
        const chosen = options.includes(wanted)
          ? wanted
          : typeof value === 'number'
            ? nearestOption(options, value)
            : null;
        if (chosen === null) continue;
        control.value = chosen;
      } else if (control.type === 'checkbox') {
        control.checked = Boolean(value);
      } else {
        control.value = String(value);
      }
      control.dispatchEvent(new Event('input', { bubbles: true }));
      control.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  // ---------- export ----------

  private context(): ToolContext {
    return {
      buffer: this.buffers[0],
      buffers: this.buffers,
      files: this.files,
      selection: this.getSelection(),
      // The label is optional so the non-AI tools keep calling this with a
      // bare ratio, but the AI ones can say which stem is running.
      progress: (ratio, label) => this.showProgress(ratio, label ?? t('runtime.processing')),
      signal: this.controller?.signal ?? new AbortController().signal,
    };
  }

  /** Values of any control inside the tool, keyed by its data-control name. */
  values(): Record<string, string> {
    const out: Record<string, string> = {};
    this.root.querySelectorAll<HTMLInputElement>('[data-control]').forEach((el) => {
      const key = el.dataset.control;
      if (!key) return;
      out[key] = el.type === 'checkbox' ? String(el.checked) : el.value;
    });
    return out;
  }

  value(name: string, fallback = 0): number {
    const raw = this.values()[name];
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  flag(name: string): boolean {
    return this.values()[name] === 'true';
  }

  text(name: string, fallback = ''): string {
    return this.values()[name] ?? fallback;
  }

  /**
   * WAV bit depth comes from a page control rather than the shared export bar,
   * because it only applies to two of them. A page opts in by
   * rendering `data-control="bitdepth"`; everything else gets the default.
   */
  private bitDepth(): 16 | 24 | 32 {
    const raw = Number(this.values().bitdepth);
    return raw === 24 || raw === 32 ? raw : 16;
  }

  private bitrate(): number {
    return Number(this.el.quality?.value) || 192;
  }

  private updateSize(): void {
    const { size, format, quality } = this.el;
    if (!size || !format || this.buffers.length === 0) return;

    try {
      // Estimating from the selection keeps the number honest for trimmers.
      const seconds = this.config.selection
        ? Math.max(0.01, this.selection.end - this.selection.start)
        : this.buffers.reduce((sum, b) => sum + b.duration, 0);

      const reference = this.buffers[0];
      const proxy = {
        duration: seconds,
        length: Math.round(seconds * reference.sampleRate),
        numberOfChannels: reference.numberOfChannels,
        sampleRate: reference.sampleRate,
      } as AudioBuffer;

      const bytes = estimateSize(proxy, format.value, {
        bitrate: this.bitrate(),
        bitDepth: this.bitDepth(),
      });
      size.textContent = t('runtime.aboutSize', { size: filesize(bytes) });
    } catch {
      size.textContent = '';
    }
  }

  /** True when the page renders a RunAction, i.e. model first, download second. */
  private twoPhase(): boolean {
    return this.el.runner !== null;
  }

  /**
   * Whether the export bar depends on this having run.
   *
   * True for the AI tools, where the model output is the file. False in preview
   * mode, where downloading renders on its own and this button only produces
   * something to hear first — disabling Download there would be a lie.
   */
  private gates(): boolean {
    return this.el.runner?.dataset.mode !== 'preview';
  }

  private setRunner(state: 'idle' | 'stale' | 'busy' | 'done'): void {
    this.el.runner?.setAttribute('data-state', state);
    if (this.gates() && this.el.download) {
      this.el.download.disabled = state !== 'done';
    }
  }

  /** Throws away a finished run, sending the user back to the button. */
  private invalidate(): void {
    if (!this.twoPhase() || this.analyzed === null) return;
    this.analyzed = null;
    // 'stale' rather than 'idle': there was a result a moment ago, and saying so
    // is the difference between a control that looks broken and one that tells
    // you it needs pressing again.
    this.setRunner('stale');
    // The result player goes too: keeping stale audio playable while the
    // controls describe a different result is the same lie as keeping its
    // download button enabled.
    this.hideResult();
  }

  /**
   * First press: run the model, keep the result, save nothing.
   *
   * Deliberately does not touch the export bar beyond enabling it. The point of
   * splitting the two presses is that this one can be watched, cancelled and
   * repeated with different settings without a file landing in the downloads
   * folder every time.
   */
  async analyze(): Promise<void> {
    if (this.buffers.length === 0) return;

    this.controller?.abort();
    this.controller = new AbortController();
    const turn = ++this.analyzeTurn;

    this.analyzed = null;
    this.setRunner('busy');
    this.runnerProgress(null, t('runtime.starting'));
    this.clearStatus();

    try {
      const result = await this.config.process(this.context());
      // A newer run, or Clear, has taken the panel over meanwhile.
      if (turn !== this.analyzeTurn) return;
      this.analyzed = result;

      /**
       * In preview mode this button's whole job is producing something to hear,
       * so mounting it is not the page's business. The gated tools opt out
       * because they render their own surface — the splitter's mixer would
       * otherwise be shadowed by a second, redundant strip.
       */
      if (!this.gates()) {
        const playable =
          result instanceof AudioBuffer
            ? result
            : result && typeof result === 'object' && 'buffer' in result
              ? ((result as { buffer?: AudioBuffer }).buffer ?? null)
              : null;
        if (playable) this.showResult(playable, this.config.previewLabel ?? t('runtime.preview'));
      }

      this.setRunner('done');
    } catch (err) {
      if (turn !== this.analyzeTurn) return;
      const audioErr = toAudioError(err);
      // Back to idle either way: a cancelled or failed run leaves nothing to
      // download, and the button that starts it again is the honest next step.
      this.setRunner('idle');
      if (audioErr.code !== 'cancelled') this.showError(audioErr);
    }
  }

  async run(): Promise<void> {
    if (this.buffers.length === 0) return;

    const button = this.el.download;

    // Deliver what the run panel already produced, when there is something. This
    // press says Download, so it saves what is on screen and never quietly
    // re-runs a four-minute model. In preview mode nothing may have been run at
    // all, and that falls through to a fresh render below — the download has to
    // work whether or not anyone pressed Preview.
    if (this.twoPhase() && this.analyzed !== null) {
      this.controller?.abort();
      this.controller = new AbortController();
      if (button) button.dataset.loading = 'true';
      try {
        if (Array.isArray(this.analyzed)) await this.deliverMany(this.analyzed);
        else await this.deliverOne(this.analyzed);
      } catch (err) {
        const audioErr = toAudioError(err);
        if (audioErr.code !== 'cancelled') this.showError(audioErr);
      } finally {
        if (button) delete button.dataset.loading;
        this.clearProgress();
      }
      return;
    }

    this.controller?.abort();
    this.controller = new AbortController();

    if (button) button.dataset.loading = 'true';
    this.clearStatus();

    try {
      const ctx = this.context();
      const result = await this.config.process(ctx);

      if (Array.isArray(result)) {
        await this.deliverMany(result);
      } else {
        await this.deliverOne(result);
      }
    } catch (err) {
      const audioErr = toAudioError(err);
      if (audioErr.code !== 'cancelled') this.showError(audioErr);
    } finally {
      if (button) delete button.dataset.loading;
      this.clearProgress();
    }
  }

  private async deliverOne(result: ProcessResult): Promise<void> {
    const formatId = this.el.format?.value ?? this.config.defaultFormat ?? 'mp3';
    const spec = formatById(formatId);

    let blob: Blob;
    let suffix = this.config.suffix;
    /**
     * Extension for an already-encoded result.
     *
     * A Blob coming back from process() has nothing to do with the audio format
     * picker — it is finished output that chose its own type. Taking the
     * extension from the export bar named a subtitle file `.mp3`, because a page
     * with no export bar falls through to the 'mp3' default. The blob's own MIME
     * type is the only thing that knows what it actually is.
     */
    let extension = spec.extension;

    if (result instanceof Blob) {
      blob = result;
      const known: Record<string, string> = {
        'text/plain': 'txt',
        'text/vtt': 'vtt',
        'application/x-subrip': 'srt',
        'application/json': 'json',
      };
      const mime = result.type.split(';')[0]?.trim() ?? '';
      extension = known[mime] ?? (mime.startsWith('audio/') ? spec.extension : 'txt');
    } else {
      const buffer =
        'buffer' in (result as { buffer: AudioBuffer })
          ? (result as { buffer: AudioBuffer; suffix?: string }).buffer
          : (result as AudioBuffer);
      if ('suffix' in (result as { suffix?: string })) {
        suffix = (result as { suffix?: string }).suffix ?? suffix;
      }

      blob = await exportAudio(buffer, formatId, {
        bitrate: this.bitrate(),
        bitDepth: this.bitDepth(),
        signal: this.controller?.signal,
        onProgress: (r) => this.showProgress(r, t('runtime.encoding')),
        onEngineLoad: (r) =>
          this.showProgress(r, t('runtime.loadingConverter')),
      });
    }

    const name = outputName(this.files[0]?.name ?? 'audio', suffix, extension);
    saveBlob(blob, name);
    this.lastOutput = { blob, name };
    this.markReady();
    this.showChain();

    track('export_done', { format: spec.id, bitrate: this.bitrate() });
  }

  private async deliverMany(outputs: NamedOutput[]): Promise<void> {
    const formatId = this.el.format?.value ?? 'mp3';
    const spec = formatById(formatId);
    const list = this.el.results;
    if (list) list.innerHTML = '';

    for (let i = 0; i < outputs.length; i += 1) {
      const item = outputs[i];
      this.showProgress(i / outputs.length, t('runtime.encodingPart', { i: i + 1, n: outputs.length }));

      const blob =
        item.blob ??
        (item.buffer
          ? await exportAudio(item.buffer, formatId, {
              bitrate: this.bitrate(),
              bitDepth: this.bitDepth(),
              signal: this.controller?.signal,
            })
          : null);
      if (!blob) continue;

      const name = item.name.includes('.') ? item.name : `${item.name}.${spec.extension}`;
      if (list) list.append(this.resultRow(name, blob));
    }

    this.clearProgress();
    this.markReady();

    track('export_done', { format: spec.id, parts: outputs.length });
  }

  private resultRow(name: string, blob: Blob): HTMLElement {
    const row = document.createElement('div');
    row.className = 'result';

    const label = document.createElement('span');
    label.className = 'result__name';
    label.textContent = name;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn--quiet btn--sm';
    button.textContent = filesize(blob.size);
    button.addEventListener('click', () => saveBlob(blob, name));

    row.append(label, button);
    return row;
  }

  private markReady(): void {
    const button = this.el.download;
    if (!button) return;
    button.classList.remove('btn--ready');
    void button.offsetWidth;
    button.classList.add('btn--ready');
  }

  private showChain(): void {
    const chain = this.el.chain;
    if (!chain || !this.lastOutput) return;
    chain.removeAttribute('hidden');
    chain.querySelectorAll<HTMLAnchorElement>('[data-chain-link]').forEach((link) => {
      link.onclick = (event) => {
        const output = this.lastOutput;
        if (!output) return;
        // The stash must be durable before the page unloads, so the click waits
        // for it and then follows the link itself.
        event.preventDefault();
        void stashForNextTool(output.blob, output.name).then(() => {
          window.location.assign(link.href);
        });
      };
    });
  }

  // ---------- status ----------

  private setBusy(busy: boolean, label?: string): void {
    this.root.setAttribute('aria-busy', String(busy));
    if (busy && label) this.showProgress(0, label);
  }

  /**
   * Progress inside the run panel, where the button that started it is.
   *
   * A null ratio means the phase genuinely cannot report one — fetching a model
   * of unknown length, building an ONNX session — and the bar animates instead of
   * sitting at 0%, which reads as stuck.
   */
  private runnerProgress(ratio: number | null, label: string): void {
    const { runnerPhase, runnerPct, runnerBar, runnerTrack } = this.el;
    const known = ratio !== null && Number.isFinite(ratio);
    const clamped = known ? Math.min(1, Math.max(0, ratio)) : 0;

    if (runnerPhase) runnerPhase.textContent = label;
    runnerTrack?.setAttribute('data-indeterminate', String(!known));
    if (runnerPct) runnerPct.textContent = known ? `${Math.round(clamped * 100)}%` : '';
    if (runnerBar && known) runnerBar.style.width = `${clamped * 100}%`;
  }

  private showProgress(ratio: number, label: string): void {
    // While the run panel is working, that is where progress belongs. The bar by
    // the dropzone is for reading files, which happens before there is a
    // workspace to put anything in.
    if (this.twoPhase() && this.el.runner?.dataset.state === 'busy') {
      this.runnerProgress(ratio, label);
      return;
    }

    const status = this.el.status;
    if (!status) return;

    let bar = status.querySelector<HTMLElement>('.progress');
    if (!bar) {
      status.innerHTML = `
        <div class="progress" role="status" aria-live="polite">
          <div class="progress__meta"><span data-label></span><span data-pct></span></div>
          <div class="progress__track"><div class="progress__bar"></div></div>
        </div>`;
      bar = status.querySelector<HTMLElement>('.progress');
    }
    if (!bar) return;

    const clamped = Math.min(1, Math.max(0, ratio));
    const labelEl = bar.querySelector('[data-label]');
    const pctEl = bar.querySelector('[data-pct]');
    const fill = bar.querySelector<HTMLElement>('.progress__bar');
    if (labelEl) labelEl.textContent = label;
    if (pctEl) pctEl.textContent = `${Math.round(clamped * 100)}%`;
    if (fill) fill.style.width = `${clamped * 100}%`;
  }

  private clearProgress(): void {
    const status = this.el.status;
    if (status?.querySelector('.progress')) status.innerHTML = '';
  }

  private clearStatus(): void {
    if (this.el.status) this.el.status.innerHTML = '';
    this.hideAlert();
  }

  private hideAlert(): void {
    const card = this.el.alert;
    if (!card || card.hidden) return;
    card.removeAttribute('data-in');
    // Long enough for the fade to finish, short enough that the next failure is
    // never waiting behind the last one's exit.
    this.alertTimer = window.setTimeout(() => {
      card.hidden = true;
      this.alertTimer = null;
    }, 220);
  }

  showError(error: AudioError | Error): void {
    const card = this.el.alert;
    if (!card) return;

    // Both entry points clear the status first, so a failure that arrives inside
    // the fade-out would otherwise be hidden by the previous card's exit.
    if (this.alertTimer !== null) {
      window.clearTimeout(this.alertTimer);
      this.alertTimer = null;
    }

    const shown =
      error instanceof AudioError
        ? translatedError(error)
        : { message: shownMessage(error, 'engineFailed'), fix: t('errors.fallbackFix') };
    // The code, plus what diagnose.ts allows: the error's type, its message with
    // anything file-like dropped, the stage it failed at, and the device class.
    // Never the message as shown, which can name the file.
    track('tool_error', {
      code: error instanceof AudioError ? error.code : 'unknown',
      ...(error instanceof AudioError ? error.detail : describeError(error)),
    });

    // textContent, never innerHTML — error text can contain a filename.
    if (this.el.alertTitle) this.el.alertTitle.textContent = shown.message;
    if (this.el.alertFix) this.el.alertFix.textContent = shown.fix;

    card.hidden = false;
    // Flush layout so the transition has a start state, then flip in the same
    // task rather than waiting for a frame. Processing long files is exactly when
    // someone switches tabs, and a backgrounded tab produces no frames — an
    // rAF here would leave the card at zero opacity until they came back.
    void card.offsetWidth;
    card.setAttribute('data-in', 'true');
  }

  showNote(message: string, kind: 'info' | 'warn' = 'info'): void {
    const status = this.el.status;
    if (!status) return;
    status.innerHTML = `<div class="note note--${kind}"><div class="note__body" data-msg></div></div>`;
    const body = status.querySelector('[data-msg]');
    if (body) body.textContent = message;
  }

  reset(): void {
    this.controller?.abort();
    this.stopMeasuring();
    // A preview still rendering is for the file being cleared.
    this.previewTurn += 1;
    this.player?.destroy();
    this.player = null;
    this.waveform?.destroy();
    this.waveform = null;
    this.buffers = [];
    this.files = [];
    this.markers = [];
    this.lastOutput = null;
    this.analyzed = null;
    // A run still going is for the file being cleared.
    this.analyzeTurn += 1;
    this.hideResult();
    if (this.twoPhase()) this.setRunner('idle');

    this.el.workspace?.setAttribute('hidden', '');
    this.el.drop?.removeAttribute('hidden');
    this.el.chain?.setAttribute('hidden', '');
    if (this.el.results) this.el.results.innerHTML = '';
    this.clearStatus();
  }

  destroy(): void {
    this.detachDrop?.();
    this.reset();
  }
}

/** Entry point used by every tool page's inline script. */
/** An error's message and fix in the page's language. */
function translatedError(error: AudioError): { message: string; fix: string } {
  const errors = lookup().raw('errors');
  return errors ? errorCopy(error, { errors } as Parameters<typeof errorCopy>[1]) : error;
}

/** One line for the status area: what went wrong and what to do. */
function noteFor(error: AudioError): string {
  const shown = translatedError(error);
  return `${shown.message} ${shown.fix}`;
}

export function createTool(config: ToolConfig): ToolRuntime | null {
  const root = document.querySelector<HTMLElement>('[data-tool]');
  if (!root) return null;
  return new ToolRuntime(root, config);
}
