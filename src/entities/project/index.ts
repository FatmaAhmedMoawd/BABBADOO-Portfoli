export type ProjectStatus = 'عمل منفذ' | 'تصور إبداعي' | 'موكاب توضيحي' | 'منشور';

export interface ProjectEntity {
  readonly id: string;
  readonly businessName: string;
  readonly sector: string;
  readonly need: string;
  readonly role: string;
  readonly deliverables: readonly string[];
  readonly date: string;
  readonly status: ProjectStatus;
  readonly result?: string;
  readonly isIllustrative: boolean;
  readonly permissionGranted: boolean;
}
