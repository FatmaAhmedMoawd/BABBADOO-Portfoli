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
    summary: 'سوبر ماركت عبد الله وعمر: بدأنا بالشعار والمواد الدعائية، وبعدها صفحة على فيسبوك، وتقويم محتوى، ونصوص منشورات. الشغل كامل من الهوية لحد النشر: شعار وصفحة على فيسبوك ومحتوى.',
    logo: { src: '/assets/clients/abdullah-omar-logo.webp', alt: 'شعار عبد الله وعمر' },
    photos: photos('abdullah-omar', 'عبد الله وعمر'),
  },
  {
    id: 'islam-cash',
    name: 'إسلام كاش',
    summary: 'إسلام كاش: بدأنا بالشعار وإعلانات الخدمات، وبعدها صفحة على فيسبوك، ومنشورات مجدولة مكتوبة ومنشورة. الشغل جمع إعلانات الخدمات وصفحة فيسبوك والمحتوى والهوية، من الشعار لحد النشر.',
    logo: { src: '/assets/clients/islam-cash-logo.webp', alt: 'شعار إسلام كاش' },
    photos: photos('islam-cash', 'إسلام كاش'),
  },
  {
    id: 'sakr',
    name: 'أجزاخانة صقر',
    summary: 'أجزاخانة صقر: بدأنا بالشعار وتصميم المنشورات، وبعدها صفحة على فيسبوك، وتقويم محتوى، ونصوص منشورات مكتوبة ومنشورة. التسليم كان شعار وتصميم منشورات وصفحة على فيسبوك وكتابة ونشر.',
    logo: { src: '/assets/clients/sakr-logo.webp', alt: 'شعار أجزاخانة صقر' },
    photos: photos('sakr', 'أجزاخانة صقر'),
  },
  {
    id: 'wash-elsaad',
    name: 'وش السعد',
    summary: 'وش السعد: الشغل كان على المحتوى. أعددنا تقويم محتوى، وكتبنا المنشورات، ونشرناها على صفحة فيسبوك. التسليم كان تقويم محتوى وكتابة منشورات ونشر على صفحة فيسبوك، على الصفحة ومنشوراتها.',
    logo: { src: '/assets/clients/wash-logo.webp', alt: 'شعار وش السعد' },
    photos: photos('wash', 'وش السعد'),
  },
];

const MORE_WORKS: readonly WorkExample[] = [
  {
    id: 'tawasol',
    name: 'تواصل وتخاطب',
    summary: 'مركز تواصل وتخاطب: بدأنا بالشعار، وبعدها تقويم محتوى، ونصوص منشورات مكتوبة ومنشورة على صفحة المركز على فيسبوك. الشغل كان شعار وتقويم محتوى ونصوص منشورات، على صفحة المركز على فيسبوك.',
    logo: { src: '/assets/clients/tawasol-logo.webp', alt: 'شعار تواصل وتخاطب' },
    photos: photos('tawasol', 'تواصل وتخاطب', 3),
  },
  {
    id: 'sorour',
    name: 'مكتبة سرور',
    summary: 'مكتبة سرور: بدأنا بالشعار والمواد التعريفية، وبعدها تقويم محتوى، ونصوص منشورات مكتوبة ومنشورة على صفحة المكتبة على فيسبوك. التسليم كان مواد تعريفية ونصوص منشورات وشعار وتقويم محتوى.',
    logo: { src: '/assets/clients/sorour-logo.webp', alt: 'شعار مكتبة سرور' },
    photos: photos('sorour', 'مكتبة سرور', 2),
  },
  {
    id: 'rahma',
    name: 'الرحمة للإطارات',
    summary: 'الرحمة للإطارات: جهّزنا التصاميم الدعائية ونصوصها، وأعددنا تقويم محتوى، ونشرنا المنشورات على صفحة الرحمة على فيسبوك. التسليم كان تصميم ونشر ونصوص، على صفحة الرحمة على فيسبوك.',
    logo: { src: '/assets/clients/rahma-logo.webp', alt: 'شعار الرحمة للإطارات' },
    photos: photos('rahma', 'الرحمة للإطارات', 3),
  },
  {
    id: 'aswaq',
    name: 'أسواق مصر',
    summary: 'أسواق مصر: بدأنا بالشعار، وأنشأنا الصفحة على فيسبوك، وأعددنا تقويم محتوى، وكتبنا المنشورات ونشرناها. الشغل بدأ بالشعار وكمّل للصفحة والمحتوى: محتوى وصفحة على فيسبوك وشعار، يعني من الشعار للنشر.',
    logo: { src: '/assets/clients/aswaq-logo.webp', alt: 'شعار أسواق مصر' },
    photos: photos('aswaq', 'أسواق مصر', 3),
  },
  {
    id: 'helmy',
    name: 'مشغل حلمي',
    summary: 'مشغل حلمي: بدأنا بالشعار والمواد الدعائية، وأنشأنا صفحة المشغل على فيسبوك، وأعددنا تقويم محتوى، وكتبنا المنشورات ونشرناها. الشغل بدأ من الشعار ووصل للنشر: شعار وصفحة على فيسبوك ومحتوى.',
    logo: { src: '/assets/clients/helmy-logo.webp', alt: 'شعار مشغل حلمي' },
    photos: photos('helmy', 'مشغل حلمي', 3),
  },
  {
    id: 'divo',
    name: 'Divo',
    summary: 'ديفو: الصفحة كانت موجودة، فالشغل بدأ من تطويرها. أعددنا نصوص المنشورات وتصاميمها، وتولّينا نشرها على الصفحة. التسليم كان كتابة النصوص والنشر وتطوير الصفحة وتصميم المنشورات، على الصفحة.',
    logo: { src: '/assets/clients/divo-logo.webp', alt: 'شعار Divo' },
    photos: photos('divo', 'Divo', 3),
  },
  {
    id: 'arena',
    name: 'ARENA',
    summary: 'أرينا: أنشأنا الصفحة على فيسبوك من الأول، وأعددنا تقويم محتوى، وصمّمنا المنشورات وكتبنا نصوصها وتولّينا نشرها. الشغل بدأ من إنشاء الصفحة ووصل للنشر: إنشاء الصفحة وتصميم المنشورات وكتابة النصوص والنشر.',
    logo: { src: '/assets/clients/arena-logo.webp', alt: 'شعار ARENA' },
    photos: photos('arena', 'ARENA', 2),
  },
  {
    id: 'moaaz',
    name: 'Moaaz Design',
    summary: 'معاذ ديزاين: بدأنا بالشعار، وأنشأنا صفحة على فيسبوك من الأول، وأعددنا تقويم محتوى، وتولّينا تصميم المنشورات وكتابتها ونشرها بانتظام. التسليم كان تصميم وصفحة على فيسبوك وشعار وكتابة ونشر.',
    logo: { src: '/assets/clients/moaaz-logo.webp', alt: 'شعار Moaaz Design' },
    photos: photos('moaaz', 'Moaaz Design', 2),
  },
  {
    id: 'joybooth',
    name: 'كشك السعادة',
    summary: 'كشك السعادة: بدأنا بتحديد أولويات التسويق، وبعدها نصوص المنشورات وتصاميمها لخدمة تصوير المناسبات بزاوية ٣٦٠ درجة. الشغل كان تخطيط ومحتوى ونصوص وتصاميم، ونصوص وتصاميم.',
    logo: { src: '/assets/clients/joybooth-logo.webp', alt: 'شعار كشك السعادة' },
    photos: photos('joybooth', 'كشك السعادة', 1),
  },
  {
    id: 'musa',
    name: 'صيدلية محمد موسى',
    summary: 'صيدلية محمد موسى: طوّرنا الشعار الموجود بدل ما نبدأ من الصفر، وأعددنا تقويم محتوى، وصمّمنا المنشورات وكتبنا نصوصها. الشغل بدأ من شعار موجود وطوّره ووصل للنشر: تطوير الشعار وتقويم محتوى والنشر.',
    logo: { src: '/assets/clients/musa-logo.webp', alt: 'شعار صيدلية محمد موسى' },
    photos: photos('musa', 'صيدلية محمد موسى', 3),
  },
  {
    id: 'antik',
    name: 'أنتيك',
    summary: 'أنتيك: جهّزنا تصاميم المنشورات ونصوصها، وأعددنا تقويم محتوى، ونظّمنا النشر على صفحة البراند على فيسبوك. الشغل كان نصوصها وتقويم محتوى وتصميم المنشورات وترتيب النشر، على صفحة البراند.',
    logo: { src: '/assets/clients/antik-logo.webp', alt: 'شعار أنتيك' },
    photos: photos('antik', 'أنتيك', 3),
  },
  {
    id: 'lavender',
    name: 'لافندر',
    summary: 'لافندر: بدأنا بالشعار، وأنشأنا الصفحة على فيسبوك، وأعددنا محتوى وتصاميم بتعرّف بخدمات المغسلة واحدة واحدة. التسليم كان محتوى تعريفي بالخدمات وصفحة على فيسبوك وشعار، على الصفحة خدمة خدمة.',
    logo: { src: '/assets/clients/lavender-logo.webp', alt: 'شعار لافندر' },
    photos: photos('lavender', 'لافندر', 2),
  },
  {
    id: 'elbob',
    name: 'Elbob',
    summary: 'البوب: بدأنا بالشعار، وأنشأنا الصفحة على فيسبوك، وأعددنا تقويم محتوى، ونواصل إعداد المنشورات ونشرها بانتظام. الشغل بدأ بالشعار وكمّل للصفحة والمحتوى: شعار وصفحة على فيسبوك ومحتوى، ومستمر.',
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
