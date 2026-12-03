export type CopySource = 'brief' | 'seed' | 'writer';
export type CopyStatus = 'confirmed' | 'draft' | 'pending';

export interface CopyItem {
  readonly text: string;
  readonly source: CopySource;
  readonly status: CopyStatus;
}

export function createCopy(text: string, source: CopySource = 'brief', status: CopyStatus = 'confirmed'): CopyItem {
  return { text, source, status };
}
