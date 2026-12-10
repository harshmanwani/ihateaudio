import type { Widen } from '../i18n/ui/en';

/** The page-level labels of this send tool. The panel's own copy lives elsewhere. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'send',
  action: 'Make it fit',
  dropTitle: 'Drop the attachment that bounced',
  dropHint: 'any size. It is read on your device, not uploaded',
} as const;

export type Ui = Widen<typeof en>;
