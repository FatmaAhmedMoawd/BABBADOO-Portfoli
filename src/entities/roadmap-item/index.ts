import { CopyItem } from '@/shared/content/types';

export interface RoadmapItem {
  readonly id: string;
  readonly title: CopyItem;
  readonly description: CopyItem;
  readonly statusChip?: CopyItem;
}
