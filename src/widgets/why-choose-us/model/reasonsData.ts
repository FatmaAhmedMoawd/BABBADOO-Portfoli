export interface Reason {
  readonly id: string;
  readonly title: string;
  readonly body: string;
}

/**
 * Reasons a customer would pick Babadoo. Written as answers to "why you",
 * not as a list of internal values. No numbers and no results are claimed.
 */
export const REASONS: readonly Reason[] = [
  {
    id: 'local',
    title: 'بنبدأ من مكانك',
    body: 'شغلنا مبني على السوق المحلي: الشارع، والعميل، والمواعيد اللي الناس فعلًا بتتحرك فيها.',
  },
  {
    id: 'clarity',
    title: 'معلومة واضحة من غير مبالغة',
    body: 'النشاط بيظهر بصورته ومواعيده وطريقة الوصول ليه، من غير وعود ولا أرقام مش مؤكدة.',
  },
  {
    id: 'steps',
    title: 'خطوتين وتوصل',
    body: 'تدور، تلاقي، وتتواصل على طول. من غير تسجيل طويل ولا خطوات زيادة.',
  },
  {
    id: 'partners',
    title: 'حد بيساعدك تظهر أحسن',
    body: 'لما تحتاج صور أو هوية أو محتوى، فيه شركاء بيشتغلوا معانا في التطوير ده.',
  },
];
