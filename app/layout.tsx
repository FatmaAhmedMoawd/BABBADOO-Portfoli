import type { Metadata, Viewport } from 'next';
import { cairo, ibmPlexArabic, plusJakartaSans } from '@/app/fonts';
import { constructMetadata } from '@/shared/lib/seo';
import { HighContrastProvider } from '@/features/high-contrast';
import { HashLinkFallback } from '@/features/hash-links/ui/HashLinkFallback';
import './globals.css';

export const metadata: Metadata = constructMetadata({
  title: 'بابادو | منظومة للسوق المحلي والخدمات القريبة',
  description:
    'منظومة للسوق المحلي تربط الناس بالأنشطة والخدمات القريبة، وتساعد أصحاب الأعمال على تطوير حضورهم الرقمي. اكتشف الأنشطة والخدمات حولك.',
  path: '/',
});

export const viewport: Viewport = {
  themeColor: '#030404',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${ibmPlexArabic.variable} ${plusJakartaSans.variable} ${cairo.variable}`}
    >
      <head suppressHydrationWarning>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* The hero headline and its copy are the LCP text, so their Arabic
            subsets (IBM Plex Sans Arabic 700 for the headline, 500 for the
            subline) are preloaded instead of waiting on the stylesheet to be
            parsed. Same families, same files the stylesheet asks for. */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href="https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YOG-eCRXMR5Kw.woff2"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          href="https://fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPO_-CRXMR5Kw.woff2"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@300;400;500;700&family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap"
        />
        <noscript>
          <style>{`[style*="opacity: 0"],[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (typeof window !== 'undefined') {
                  if (window.localStorage && window.localStorage.getItem('babado-high-contrast-buttons') === 'true') {
                    document.documentElement.classList.add('hc-buttons');
                  }
                  var _origError = console.error;
                  console.error = function() {
                    var m = arguments[0];
                    if (
                      typeof m === 'string' &&
                      (m.indexOf('hydration-mismatch') !== -1 || m.indexOf('Hydration') !== -1 || m.indexOf('hydrated') !== -1) &&
                      (m.indexOf('hb-hide-temp') !== -1 || m.indexOf('data--h-') !== -1 || m.indexOf('browser extension') !== -1)
                    ) {
                      return;
                    }
                    _origError.apply(console, arguments);
                  };
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans min-h-screen bg-[#030404] text-[#FFFFFF] antialiased selection:bg-[#E7CD7B] selection:text-[#030404]"
      >
        <HighContrastProvider>
          <HashLinkFallback />
          {children}
        </HighContrastProvider>
      </body>
    </html>
  );
}
