import type { Metadata } from 'next';
import { HomePage } from '@/views/home';
import { constructMetadata } from '@/shared/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'بابادو | كل حاجة… ببساطة — منظومة للسوق المحلي',
  description:
    'منظومة للسوق المحلي تربط الناس بالأنشطة والخدمات القريبة، وتساعد أصحاب الأعمال على تطوير حضورهم الرقمي في محافظة الشرقية.',
  path: '/',
});

export default function Page() {
  return <HomePage />;
}
