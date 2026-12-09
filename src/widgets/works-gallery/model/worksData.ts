/**
 * Real client brands. Every logo, post and place line here comes from the
 * client originals Fatma sent (round 83): her own wording for the name, her own
 * caption for the place, her own image order. Nothing on this page is invented.
 *
 * Photos are webp copies of those originals at their native resolution, kept
 * under the same `brand-N` names so nothing else has to move.
 */
export interface WorkPhoto {
  readonly src: string;
  readonly alt: string;
}

export interface WorkExample {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  /** The client's own place line, printed under the summary. */
  readonly place: string;
  readonly logo: WorkPhoto;
  readonly photos: readonly WorkPhoto[];
}

const photos = (slug: string, name: string, count = 3): readonly WorkPhoto[] =>
  Array.from({ length: count }, (_, i) => i + 1).map((n) => ({
    src: `/assets/clients/${slug}-${n}.webp`,
    alt: `تصميم ${n} لـ ${name}`,
  }));

export const EXAMPLE_WORKS: readonly WorkExample[] = [
  {
    id: 'abdullah-omar',
    name: 'عبدالله وعمر سوبر ماركت',
    summary: 'عبدالله وعمر سوبر ماركت: بدأنا بالشعار والمواد الدعائية، وبعدها صفحة على فيسبوك، وتقويم محتوى، ونصوص منشورات. الشغل كامل من الهوية لحد النشر: شعار وصفحة على فيسبوك ومحتوى.',
    place: 'الزقازيق _حي مبارك',
    logo: { src: '/assets/clients/abdullah-omar-logo.webp', alt: 'شعار عبدالله وعمر سوبر ماركت' },
    photos: photos('abdullah-omar', 'عبدالله وعمر سوبر ماركت', 2),
  },
  {
    id: 'islam-cash',
    name: 'إسلام كاش',
    summary: 'إسلام كاش: بدأنا بالشعار وإعلانات الخدمات، وبعدها صفحة على فيسبوك، ومنشورات مجدولة مكتوبة ومنشورة. الشغل جمع إعلانات الخدمات وصفحة فيسبوك والمحتوى والهوية، من الشعار لحد النشر.',
    place: 'الزقازيق _المنتزه',
    logo: { src: '/assets/clients/islam-cash-logo.webp', alt: 'شعار إسلام كاش' },
    photos: photos('islam-cash', 'إسلام كاش', 3),
  },
  {
    id: 'sakr',
    name: 'صيدلية صقر',
    summary: 'صيدلية صقر: بدأنا بالشعار وتصميم المنشورات، وبعدها صفحة على فيسبوك، وتقويم محتوى، ونصوص منشورات مكتوبة ومنشورة. التسليم كان شعار وتصميم منشورات وصفحة على فيسبوك وكتابة ونشر.',
    place: 'الزقازيق _ميدان المنتزة',
    logo: { src: '/assets/clients/sakr-logo.webp', alt: 'شعار صيدلية صقر' },
    photos: photos('sakr', 'صيدلية صقر', 3),
  },
  {
    id: 'tawasol',
    name: 'مركز تواصل',
    summary: 'مركز تواصل: بدأنا بالشعار، وبعدها تقويم محتوى، ونصوص منشورات مكتوبة ومنشورة على صفحة المركز على فيسبوك. الشغل كان شعار وتقويم محتوى ونصوص منشورات، على صفحة المركز على فيسبوك.',
    place: 'الزقازيق _المنتزة',
    logo: { src: '/assets/clients/tawasol-logo.webp', alt: 'شعار مركز تواصل' },
    photos: photos('tawasol', 'مركز تواصل', 3),
  },
];

const MORE_WORKS: readonly WorkExample[] = [
  {
    id: 'wash-elsaad',
    name: 'وش السعد',
    summary: 'وش السعد: الشغل كان على المحتوى. أعددنا تقويم محتوى، وكتبنا المنشورات، ونشرناها على صفحة فيسبوك. التسليم كان تقويم محتوى وكتابة منشورات ونشر على صفحة فيسبوك، على الصفحة ومنشوراتها.',
    place: 'الزقازيق _موقف المنصوره _ بجوار مكتبة ماهر',
    logo: { src: '/assets/clients/wash-logo.webp', alt: 'شعار وش السعد' },
    photos: photos('wash', 'وش السعد', 3),
  },
  {
    id: 'sorour',
    name: 'مكتبة سرور',
    summary: 'مكتبة سرور: بدأنا بالشعار والمواد التعريفية، وبعدها تقويم محتوى، ونصوص منشورات مكتوبة ومنشورة على صفحة المكتبة على فيسبوك. التسليم كان مواد تعريفية ونصوص منشورات وشعار وتقويم محتوى.',
    place: 'الزقازيق _ قسم المنتزة_ شارع شاهين حارة المدرسه خلف الثانويه بنات',
    logo: { src: '/assets/clients/sorour-logo.webp', alt: 'شعار مكتبة سرور' },
    photos: photos('sorour', 'مكتبة سرور', 2),
  },
  {
    id: 'rahma',
    name: 'الرحمة للإطارات والجنوط',
    summary: 'الرحمة للإطارات والجنوط: جهّزنا التصاميم الدعائية ونصوصها، وأعددنا تقويم محتوى، ونشرنا المنشورات على صفحة الرحمة على فيسبوك. التسليم كان تصميم ونشر ونصوص، على صفحة الرحمة على فيسبوك.',
    place: 'الزقازيق _القنابات',
    logo: { src: '/assets/clients/rahma-logo.webp', alt: 'شعار الرحمة للإطارات والجنوط' },
    photos: photos('rahma', 'الرحمة للإطارات والجنوط', 3),
  },
  {
    id: 'aswaq',
    name: 'أسواق مصر (جودة لاشين)',
    summary: 'أسواق مصر: بدأنا بالشعار، وأنشأنا الصفحة على فيسبوك، وأعددنا تقويم محتوى، وكتبنا المنشورات ونشرناها. الشغل بدأ بالشعار وكمّل للصفحة والمحتوى: محتوى وصفحة على فيسبوك وشعار، يعني من الشعار للنشر.',
    place: 'الزقازيق _شارع فاروق بجوار مسجد مكة',
    logo: { src: '/assets/clients/aswaq-logo.webp', alt: 'شعار أسواق مصر' },
    photos: photos('aswaq', 'أسواق مصر', 3),
  },
  {
    id: 'helmy',
    name: 'مشغل حلمي',
    summary: 'مشغل حلمي: بدأنا بالشعار والمواد الدعائية، وأنشأنا صفحة المشغل على فيسبوك، وأعددنا تقويم محتوى، وكتبنا المنشورات ونشرناها. الشغل بدأ من الشعار ووصل للنشر: شعار وصفحة على فيسبوك ومحتوى.',
    place: 'الزقازيق _الميدان المنتزة خلف بنك فيصل الإسلامي برج العقادين',
    logo: { src: '/assets/clients/helmy-logo.webp', alt: 'شعار مشغل حلمي' },
    photos: photos('helmy', 'مشغل حلمي', 3),
  },
  {
    id: 'divo',
    name: 'DIVO Menswear',
    summary: 'ديفو: الصفحة كانت موجودة، فالشغل بدأ من تطويرها. أعددنا نصوص المنشورات وتصاميمها، وتولّينا نشرها على الصفحة. التسليم كان كتابة النصوص والنشر وتطوير الصفحة وتصميم المنشورات، على الصفحة.',
    place: 'الزقازيق _شارع طلبه عويضه امام مدرسه اللغات جنب مكتبه عمر و علي',
    logo: { src: '/assets/clients/divo-logo.webp', alt: 'شعار DIVO Menswear' },
    photos: photos('divo', 'DIVO Menswear', 3),
  },
  {
    id: 'arena',
    name: 'Arena Ps&Cafe',
    summary: 'أرينا: أنشأنا الصفحة على فيسبوك من الأول، وأعددنا تقويم محتوى، وصمّمنا المنشورات وكتبنا نصوصها وتولّينا نشرها. الشغل بدأ من إنشاء الصفحة ووصل للنشر: إنشاء الصفحة وتصميم المنشورات وكتابة النصوص والنشر.',
    place: 'الزقازيق _الحناوي _شارع صيدليه رؤوف',
    logo: { src: '/assets/clients/arena-logo.webp', alt: 'شعار Arena Ps&Cafe' },
    photos: photos('arena', 'Arena Ps&Cafe', 2),
  },
  {
    id: 'moaaz',
    name: 'Moaaz Design',
    summary: 'معاذ ديزاين: بدأنا بالشعار، وأنشأنا صفحة على فيسبوك من الأول، وأعددنا تقويم محتوى، وتولّينا تصميم المنشورات وكتابتها ونشرها بانتظام. التسليم كان تصميم وصفحة على فيسبوك وشعار وكتابة ونشر.',
    place: 'الزقازيق _شارع الغشام',
    logo: { src: '/assets/clients/moaaz-logo.webp', alt: 'شعار Moaaz Design' },
    photos: photos('moaaz', 'Moaaz Design', 2),
  },
  {
    id: 'joybooth',
    name: 'كشك السعادة JOYBOOTH',
    summary: 'كشك السعادة: بدأنا بتحديد أولويات التسويق، وبعدها نصوص المنشورات وتصاميمها لخدمة تصوير المناسبات بزاوية ٣٦٠ درجة. الشغل كان تخطيط ومحتوى ونصوص وتصاميم، ونصوص وتصاميم.',
    place: 'الزقازيق',
    logo: { src: '/assets/clients/joybooth-logo.webp', alt: 'شعار كشك السعادة JOYBOOTH' },
    photos: photos('joybooth', 'كشك السعادة JOYBOOTH', 1),
  },
  {
    id: 'antik',
    name: 'أثاث أنتيك',
    summary: 'أثاث أنتيك: جهّزنا تصاميم المنشورات ونصوصها، وأعددنا تقويم محتوى، ونظّمنا النشر على صفحة البراند على فيسبوك. الشغل كان نصوصها وتقويم محتوى وتصميم المنشورات وترتيب النشر، على صفحة البراند.',
    place: 'الزقازيق _ بجوار مديرية الامن امام شارع الحمام تجارة اخشاب اولاد عاطف',
    logo: { src: '/assets/clients/antik-logo.webp', alt: 'شعار أثاث أنتيك' },
    photos: photos('antik', 'أثاث أنتيك', 3),
  },
  {
    id: 'musa',
    name: 'صيدلية د محمد موسى',
    summary: 'صيدلية د محمد موسى: طوّرنا الشعار الموجود بدل ما نبدأ من الصفر، وأعددنا تقويم محتوى، وصمّمنا المنشورات وكتبنا نصوصها. الشغل بدأ من شعار موجود وطوّره ووصل للنشر: تطوير الشعار وتقويم محتوى والنشر.',
    place: 'الزقازيق _فرع موقف المنصوره و فرع القومية',
    logo: { src: '/assets/clients/musa-logo.webp', alt: 'شعار صيدلية د محمد موسى' },
    photos: photos('musa', 'صيدلية د محمد موسى', 3),
  },
  {
    id: 'lavender',
    name: 'مغسلة لافندر',
    summary: 'مغسلة لافندر: بدأنا بالشعار، وأنشأنا الصفحة على فيسبوك، وأعددنا محتوى وتصاميم بتعرّف بخدمات المغسلة واحدة واحدة. التسليم كان محتوى تعريفي بالخدمات وصفحة على فيسبوك وشعار، على الصفحة خدمة خدمة.',
    place: 'الزقازيق _المنتزه بجوار تكنو إسكان و مدرسه الثانوية البنات',
    logo: { src: '/assets/clients/lavender-logo.webp', alt: 'شعار مغسلة لافندر' },
    photos: photos('lavender', 'مغسلة لافندر', 3),
  },
  {
    id: 'elbob',
    name: 'البوب ELBOB',
    summary: 'البوب ELBOB: بدأنا بالشعار، وأنشأنا الصفحة على فيسبوك، وأعددنا تقويم محتوى، ونواصل إعداد المنشورات ونشرها بانتظام. الشغل بدأ بالشعار وكمّل للصفحة والمحتوى: شعار وصفحة على فيسبوك ومحتوى، ومستمر.',
    place: 'الزقازيق _ طريق موقف المنصوره',
    logo: { src: '/assets/clients/elbob-logo.webp', alt: 'شعار البوب ELBOB' },
    photos: photos('elbob', 'البوب ELBOB', 2),
  },
  {
    id: 'masryfix',
    name: 'MasryFix عبدالله المصري',
    summary: 'MasryFix: بدأنا بالشعار، وصمّمنا منشورات الخدمات وكتبنا نصوصها، وحطّينا عنوان الفرع وأرقام التواصل جوه التصاميم. التسليم كان شعار وتصميم منشورات بنصوصها.',
    place: 'بورسعيد شارع 23 يوليو امام حي المناخ مول بورتو مارينا بجوار قاعه جراند لامور',
    logo: { src: '/assets/clients/masryfix-logo.webp', alt: 'شعار MasryFix عبدالله المصري' },
    photos: photos('masryfix', 'MasryFix عبدالله المصري', 3),
  },
];

export const ALL_WORKS: readonly WorkExample[] = [...EXAMPLE_WORKS, ...MORE_WORKS];
