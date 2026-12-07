/**
 * Real client brands, taken from the BABBADOO brands preview PDF.
 * Photos are optimized webp copies of the PDF images (public/assets/clients).
 */
export interface WorkPhoto {
  readonly src: string;
  readonly alt: string;
}

export interface WorkExample {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly logo: WorkPhoto;
  readonly photos: readonly WorkPhoto[];
  /** Highest-resolution file available for this work, used by the image modal. */
  readonly hero?: WorkPhoto;
}

const photos = (slug: string, name: string, count = 3): readonly WorkPhoto[] =>
  Array.from({ length: count }, (_, i) => i + 1).map((n) => ({
    src: `/assets/clients/${slug}-${n}.webp`,
    alt: `تصميم ${n} لـ ${name}`,
  }));

export const EXAMPLE_WORKS: readonly WorkExample[] = [
  {
    id: 'abdullah-omar',
    name: 'عبد الله وعمر',
    summary: 'صمّمنا الشعار والمواد الدعائية، وأنشأنا صفحة فيسبوك، وجهّزنا تقويم المحتوى ونصوصه ونشرناه.',
    logo: { src: '/assets/clients/abdullah-omar-logo.webp', alt: 'شعار عبد الله وعمر' },
    photos: photos('abdullah-omar', 'عبد الله وعمر'),
  },
  {
    id: 'islam-cash',
    name: 'إسلام كاش',
    summary: 'صمّمنا الشعار وإعلانات الخدمات، وأنشأنا صفحة فيسبوك، وجدولنا المنشورات وكتبناها ونشرناها.',
    logo: { src: '/assets/clients/islam-cash-logo.webp', alt: 'شعار إسلام كاش' },
    photos: photos('islam-cash', 'إسلام كاش'),
  },
  {
    id: 'sakr',
    name: 'أجزاخانة صقر',
    summary: 'صمّمنا الشعار والمنشورات، وأنشأنا صفحة فيسبوك، وأعددنا تقويم المحتوى وكتبنا المنشورات ونشرناها.',
    logo: { src: '/assets/clients/sakr-logo.webp', alt: 'شعار أجزاخانة صقر' },
    photos: photos('sakr', 'أجزاخانة صقر'),
  },
  {
    id: 'wash-elsaad',
    name: 'وش السعد',
    summary: 'أعددنا تقويم المحتوى، وكتبنا المنشورات ونشرناها على فيسبوك.',
    logo: { src: '/assets/clients/wash-logo.webp', alt: 'شعار وش السعد' },
    photos: photos('wash', 'وش السعد'),
  },
];

const MORE_WORKS: readonly WorkExample[] = [
  {
    id: 'tawasol',
    name: 'تواصل وتخاطب',
    summary: 'صمّمنا الشعار، ووضعنا تقويم المحتوى، وكتبنا المنشورات ونشرناها على صفحة المركز على فيسبوك.',
    logo: { src: '/assets/clients/tawasol-logo.webp', alt: 'شعار تواصل وتخاطب' },
    photos: photos('tawasol', 'تواصل وتخاطب', 3),
  },
  {
    id: 'sorour',
    name: 'مكتبة سرور',
    summary: 'صمّمنا الشعار والمواد التعريفية، وأعددنا تقويم المحتوى، وكتبنا المنشورات ونشرناها على صفحة المكتبة على فيسبوك.',
    logo: { src: '/assets/clients/sorour-logo.webp', alt: 'شعار مكتبة سرور' },
    photos: photos('sorour', 'مكتبة سرور', 2),
  },
  {
    id: 'rahma',
    name: 'الرحمة للإطارات',
    summary: 'جهّزنا التصاميم الدعائية ونصوصها، وأعددنا تقويم المحتوى، ونشرنا المنشورات على صفحة الرحمة على فيسبوك.',
    logo: { src: '/assets/clients/rahma-logo.webp', alt: 'شعار الرحمة للإطارات' },
    photos: photos('rahma', 'الرحمة للإطارات', 3),
  },
  {
    id: 'aswaq',
    name: 'أسواق مصر',
    summary: 'صمّمنا شعار أسواق مصر، وأنشأنا صفحتها على فيسبوك، وأعددنا تقويم المحتوى وكتبنا المنشورات ونشرناها.',
    logo: { src: '/assets/clients/aswaq-logo.webp', alt: 'شعار أسواق مصر' },
    photos: photos('aswaq', 'أسواق مصر', 3),
  },
  {
    id: 'helmy',
    name: 'مشغل حلمي',
    summary: 'صمّمنا الشعار والمواد الدعائية، وأنشأنا صفحة المشغل على فيسبوك، وأعددنا تقويم المحتوى وكتبنا المنشورات ونشرناها.',
    logo: { src: '/assets/clients/helmy-logo.webp', alt: 'شعار مشغل حلمي' },
    photos: photos('helmy', 'مشغل حلمي', 3),
  },
  {
    id: 'divo',
    name: 'Divo',
    summary: 'طوّرنا صفحة ديفو على فيسبوك، وأعددنا نصوص المنشورات وتصاميمها وتولّينا نشرها.',
    logo: { src: '/assets/clients/divo-logo.webp', alt: 'شعار Divo' },
    photos: photos('divo', 'Divo', 3),
  },
  {
    id: 'arena',
    name: 'ARENA',
    summary: 'أنشأنا صفحة أرينا على فيسبوك، وأعددنا تقويم المحتوى، وصمّمنا المنشورات وكتبنا نصوصها وتولّينا نشرها.',
    logo: { src: '/assets/clients/arena-logo.webp', alt: 'شعار ARENA' },
    photos: photos('arena', 'ARENA', 2),
  },
  {
    id: 'moaaz',
    name: 'Moaaz Design',
    summary: 'صمّمنا الشعار، وأنشأنا صفحة فيسبوك، وأعددنا تقويم المحتوى وتولّينا تصميم المنشورات وكتابتها ونشرها.',
    logo: { src: '/assets/clients/moaaz-logo.webp', alt: 'شعار Moaaz Design' },
    photos: photos('moaaz', 'Moaaz Design', 2),
  },
  {
    id: 'joybooth',
    name: 'كشك السعادة',
    summary: 'حدّدنا أولويات التسويق لكشك السعادة، وأعددنا نصوص المنشورات وتصاميمها للتعريف بخدمة تصوير المناسبات بزاوية ٣٦٠ درجة.',
    logo: { src: '/assets/clients/joybooth-logo.webp', alt: 'شعار كشك السعادة' },
    photos: photos('joybooth', 'كشك السعادة', 1),
  },
  {
    id: 'musa',
    name: 'صيدلية محمد موسى',
    summary: 'طوّرنا شعار الصيدلية، وأعددنا تقويم المحتوى، وصمّمنا المنشورات وكتبنا نصوصها ونشرناها على صفحتها على فيسبوك.',
    logo: { src: '/assets/clients/musa-logo.webp', alt: 'شعار صيدلية محمد موسى' },
    photos: photos('musa', 'صيدلية محمد موسى', 3),
  },
  {
    id: 'antik',
    name: 'أنتيك',
    summary: 'جهّزنا تصاميم منشورات أنتيك ونصوصها، وأعددنا تقويم المحتوى، ونظّمنا نشرها على صفحة البراند على فيسبوك.',
    logo: { src: '/assets/clients/antik-logo.webp', alt: 'شعار أنتيك' },
    photos: photos('antik', 'أنتيك', 3),
  },
  {
    id: 'lavender',
    name: 'لافندر',
    summary: 'صمّمنا شعار لافندر، وأنشأنا صفحتها على فيسبوك، وأعددنا محتوى وتصاميم للتعريف بخدمات المغسلة.',
    logo: { src: '/assets/clients/lavender-logo.webp', alt: 'شعار لافندر' },
    photos: photos('lavender', 'لافندر', 2),
  },
  {
    id: 'elbob',
    name: 'Elbob',
    summary: 'صمّمنا شعار البوب، وأنشأنا صفحته على فيسبوك، وأعددنا تقويم المحتوى، ونواصل إعداد المنشورات ونشرها بانتظام.',
    logo: { src: '/assets/clients/elbob-logo.webp', alt: 'شعار Elbob' },
    photos: photos('elbob', 'Elbob', 2),
  },
];

/** Pulls the asset slug out of a photo path, e.g. /assets/clients/wash-1.webp -> wash */
const slugOf = (work: WorkExample): string => {
  const match = work.photos[0]?.src.match(/\/([^/]+)-\d+\.webp$/);
  return match ? match[1] : work.id;
};

/** Works whose source photos were small enough to need a rebuilt, larger file. */
const HERO_SLUGS = new Set([
  'antik',
  'arena',
  'aswaq',
  'divo',
  'elbob',
  'helmy',
  'joybooth',
  'lavender',
  'moaaz',
  'musa',
  'rahma',
  'sorour',
  'tawasol',
]);

const withHero = (works: readonly WorkExample[]): readonly WorkExample[] =>
  works.map((work) => {
    const slug = slugOf(work);
    if (!HERO_SLUGS.has(slug)) return work;
    return {
      ...work,
      hero: {
        src: `/assets/clients/${slug}-hero.webp`,
        alt: work.photos[0]?.alt ?? work.name,
      },
    };
  });

export const ALL_WORKS: readonly WorkExample[] = withHero([...EXAMPLE_WORKS, ...MORE_WORKS]);
