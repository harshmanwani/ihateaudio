# Directories and listings tracker

Where ihateaudio is listed, where it is pending, and what each site wants in return.
Research done 13 Oct 2026, updated 10 Dec 2026 (live pages checked; "nv" = not verified). Copy for every form
is in `LAUNCH-KIT.md`. Identity on forms: Harsh Manwani, support@ihateaudio.com.

When a listing goes live and needs a badge: add it to `src/data/badges.ts`, add the
image host to `img-src` in `public/_headers`, run `npm run deploy`. The strip renders
on the homepage only, grey and dim (the SuperMailOS method).

Status: `todo` → `submitted` → `live` | `rejected` | `blocked (reason)` | `skip`

## Launch sites and directories (free)

| Site | Submit | Badge needed | Link | Status | Notes |
|---|---|---|---|---|---|
| Product Hunt | producthunt.com/posts/new | no | ugc | **live 16 Oct** | producthunt.com/products/ihateaudio · 4 points, day rank 66. The product record has no MCP server and no categories: add `https://ihateaudio.com/mcp` |
| AlternativeTo | alternativeto.net → Suggest new application | no | dofollow | submitted 9 Aug, still pending 10 Dec | alternativeto.net/software/ihateaudio/ is a 404 to the public. 9 alternatives linked |
| Uneed | uneed.best/submit-a-tool | no | dofollow at score ≥20 | blocked (account) | Needs sign-up before it saves. Owner signs in, then I submit |
| SaaSHub | saashub.com/services/submit | no | nofollow | blocked (account) | "You need to register to submit". Name competitors when submitting |
| Startup Fame | startupfa.me → Dashboard → Add startup | homepage, bot-checked | dofollow | submitted 10 Dec, **in review** | Badge check passed 10 Dec: "Your startup will be reviewed soon". Review takes about 7 days; an email arrives on approval. Page: startupfa.me/s/ihateaudio, category Music & Audio. Their rule "Domain Rating greater than 0" was not checked by us |
| Twelve Tools | twelve.tools/submit-your-tool | homepage link | dofollow | **live 13 Oct** | https://twelve.tools/ihateaudio · badge verified · category Audio |
| ScrollLaunch | scrolllaunch.com/dashboard/products/new | badge, re-checked weekly | dofollow while the badge stays | **verified 10 Dec, scheduled for the week of 3 May 2027** | scrolllaunch.com/products/ihateaudio is public. Product id 6b1ab1d5089b7c435eabf727. First free week with a slot was 2027-W18. On 10 Dec the Visit link was still nofollow ugc: check it again after their weekly fetch. The edit page selects the $39 Premium by default: click "Launch free instead" before any save |
| LaunchPact | launchpact.io/startups/submit | homepage badge → launchpact.io/startups | dofollow | **live 10 Dec** | launchpact.io/startups/ihateaudio, category Content & Media. The link has no nofollow. No account: the listing is tied to the badge, and they remove it if the badge goes |
| Bharat Hunt | bharathunt.org/submit | no | followed | skip (site down 10 Dec) | HTTP 402, deployment disabled |
| Peerlist Launchpad | peerlist.io/launchpad | no | ugc | blocked (account) | Weekly; opens Monday 00:00 UTC. Owner's profile: @harshmanwani |
| LaunchBuff | launchbuff.com/submit | badge, checked daily | nofollow | **live 10 Dec** (free pass, "Active") | launchbuff.com/products/ihateaudio-c4x8db. The account in the browser pane is the usetora one. Logo URLs on ihateaudio.com fail their loader (no CORS header); the raw GitHub URL of `public/icon-512.png` works |
| What's New Today | whatisnew.today/submit | link to /p/ihateaudio, checked daily | dofollow while the badge stays | draft saved, badge check passed 10 Dec, **owner step** | Publishing needs 3 upvotes and 1 comment on that week's launches from the owner's account, then tick "I made this product" and Publish. Free launches join the Week 51 board (from 14 Dec) until Wednesday. Category Audio, platform Web, pricing Free |
| launched.tools | launched.tools/submit | badge | nv | blocked (sign-in popup) | Google sign-in opens a popup that only the owner's own click can open; the email path has a Cloudflare check. Wants "a genuine AI / SaaS tool": lead with the AI studio |
| PostYourStartup | postyourstartup.com/dashboard/startups/new | badge | nofollow unless top 3 | blocked (owner step) | Signed in. The form opens only after 5 rounds of their "Startup Battle" and 1 public comment on another launch |
| SaaSGrow | saasgrow.ai/submit | badge | dofollow | skip | Accepts only software that helps SaaS companies grow |
| Turbo0 | turbo0.com/submit | backlink required | 3 dofollow | todo | |
| Findly.tools | findly.tools/submit | badge, removed if it fails | dofollow | todo | Selective |
| Fazier | fazier.com/submit | homepage or footer link | nv | blocked (account) | Listed within 30 days |
| TinyLaunch | tinylaunch.com → Submit | top 3 only | dofollow top 3 | todo | ~4 week queue; "Music & Audio" category |
| OpenLaunch | openlaunch.ai/projects/submit | nv | dofollow top 3 | todo | 5 free slots a day |
| Indie Hackers | indiehackers.com/products | no | nofollow | todo | |
| Dang.ai | dang.ai/submit | backlink to dang.ai | nv | todo | AI tools only → list the AI studio |
| StartupBase | startupbase.io/launch | badge | nv | todo | ~4–5 week queue |
| Launching Next | launchingnext.com/submit/ | no | nv | filled, owner to submit | Form filled 13 Oct; the "What is 2+3?" bot check and Submit are for a human |
| Bedroom Producers Blog | bedroomproducersblog.com/contact/ | no | nv | todo | A pitch, not a form listing: needs the owner's approval to send |
| KVR Audio | kvraudio.com/submissions.php | no | nv | todo | Cloudflare check; do by hand |
| Crunchbase | crunchbase.com | no | nv | todo | Needs a social-auth account |

Skipped on purpose: Microlaunch (no free path),
Tiny Startups (nofollow), SideProjectors (marketplace), DevHunt (dev tools only),
BetaList, There's An AI For That, Futurepedia, Toolify (all paid), awesome-privacy
(needs open source).

## Communities and lists (10 Dec 2026)

| Place | Method | Status | Notes |
|---|---|---|---|
| FMHY | issue on fmhy/edit | **submitted 10 Dec** | github.com/fmhy/edit/issues/7766. Asks for Audio → Browser Editors, near Audioalter. Their normal reply is "moved it to our discord for testing" and a closed issue; that is the accepted path, not a refusal |
| awesome-webaudio | pull request | **submitted 10 Dec** | github.com/notthetup/awesome-webaudio/pull/241 (fork: harshmanwani/awesome-webaudio, branch add-ihateaudio). The maintainer merges in batches; the last batch was 30 Nov, with 30 pull requests open |
| Show HN | news.ycombinator.com/submit | ready, **owner posts by hand** | HN rules (newsguidelines.html, read 10 Dec): "Please don't put generated text in HN posts... please don't automate posting." So the owner submits and writes the first comment in their own words; `SHOW-HN.md` is notes, not paste-ready text. Chrome is signed in as harshmanwani (karma 1, one submission from July 2025) |

## MCP and AI listings

| Place | Method | Status | Notes |
|---|---|---|---|
| Official MCP Registry | `mcp-publisher publish` (HTTP domain auth) | **live 13 Oct** | `com.ihateaudio/ihateaudio` v0.3.0 (latest). Key: `~/Desktop/certs/ihateaudio-mcp-registry-ed25519.pem`. The login token expires; run `mcp-publisher login http` again before each publish |
| Glama connectors | auto-copied from the registry; claim with `/.well-known/glama.json` | **claimed 10 Dec** ("Ownership verified") | glama.ai/mcp/connectors/com.ihateaudio/ihateaudio. Grade A, 48 tools. `public/.well-known/glama.json` holds the claim token and has to stay published. Open in the admin panel: "Add public publisher details" |
| awesome-remote-mcp-servers | GitHub PR | todo | Glama is claimed now, so the badge is available |
| Smithery | none | skip | Accounts, CLI and proxy shut down on 31 Oct 2026. It is a curated read-only registry now, with no submission path |
| Docker MCP Catalog | PR to docker/mcp-registry (`type: remote`) | todo | |
| mcpservers.org | web form | todo | Free tier is nofollow |
| Claude Connectors Directory | claude.ai/directory/manage → Submit new → MCP connector | **live 11 Dec** | https://claude.ai/plugins/id/plugin_018wiygSbWVewB2F2bDC6Cdd (needs a Claude sign-in to open; claude.com/marketplace/connectors/ihateaudio was a 404 on 11 Dec). Linked from the hero of all 5 homepages (click event `claude_listing_click`), /support#claude, llms.txt and the README. Listed as "iHateAudio · MCP connector · ihateaudio.com". Review can take a few weeks; the answer goes to the Claude account email. Company name on the form: SuperMailOS (prefilled from the account). Commit `132b025` added `annotations.title` to all 48 tools, which the directory policy requires; the form showed the new titles but still listed its 48 "Missing title annotation" suggestions at submit time (they are not blockers). The connector stays in Settings → Connectors. Review risk: the policy bars "audio and voice models ... music models"; the reviewer note says the stem tools are source separation and nothing is generated. Editing later: the slug `ihateaudio` is locked, the listing copy is not |
| OpenAI plugin directory | platform.openai.com/plugins → upload a plugin ZIP | **blocked on identity verification** (10 Dec) | Upload answered "Complete identity verification: you need a verified developer identity before you can create or upload a plugin." The owner does that with their own ID. After it: zip `openai-plugin/` (`plugin.json`, `mcp.json`, `assets/` at the root) and upload, fix the findings, add an unlisted demo recording URL in `plugin.json`, then the domain token at `/.well-known/openai-apps-challenge`. Org: Ten Miracle |
| PulseMCP | closed to submissions | skip | Picks up registry entries when it reopens |

### MCP server fixes (done 13 Oct, server 0.3.0)

1. `file_id` is optional; any public HTTPS `download_url` works. Links without a
   Content-Length are read in with the 250 MB cap.
2. Every result has a text block with each download link and its expiry, as well as
   the resource links.
3. The three "send audio" tools say they only prepare files and send nothing.
4. `voice_recorder` is gone from the MCP server (website only).
5. Every description says where the file goes, how long links last, and frames the AI
   tools as separation and recognition. /privacy, /terms and /support now cover every
   MCP client, the 1-hour links and the request logs.
6. Added: a retry when Cloudflare refuses a new browser (429), and a User-Agent on the
   download request (Wikimedia refuses requests without one).

Verified live: `loudness_meter` and `audio_trimmer` with a plain Wikimedia link and no
`file_id`; the trimmed MP3 is 2.53 s as asked.
