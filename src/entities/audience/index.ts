import { CopyItem } from '@/shared/content/types';

export interface AudienceItem {
  readonly id: string;
  readonly title: CopyItem;
  readonly description: CopyItem;
  readonly cta: CopyItem;
  readonly href: string;
}
