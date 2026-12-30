import '../index.css';

export const metadata = {
  metadataBase: new URL('https://www.seranex.lk'),
  title: {
    default: 'Seranex Lanka | Best Web Design & Custom Software Company in Sri Lanka',
    template: '%s | Seranex Lanka',
  },
  description:
    'Seranex Lanka is a premier web design, custom software development, and AI solutions company in Sri Lanka. We build high-performance websites, AI digital staff, and bespoke software.',
  keywords: [
    'web design sri lanka',
    'best web design company sri lanka',
    'web development company sri lanka',
    'custom software development sri lanka',
    'ai solutions sri lanka',
    'ecommerce website design sri lanka',
    'software developers sri lanka',
    'seranex lanka',
    'website design seeduwa',
    'website design colombo',
  ],
  authors: [{ name: 'Seranex Lanka', url: 'https://www.seranex.lk' }],
  creator: 'Seranex Lanka',
  publisher: 'Seranex Lanka',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Seranex Lanka | Best Web Design & Custom Software Company in Sri Lanka',
    description:
      'Transform your business with high-performance websites, custom software, and AI solutions from Seranex Lanka.',
    url: 'https://www.seranex.lk',
    siteName: 'Seranex Lanka',
    images: [
      {
        url: '/favicon.png',
        width: 512,
        height: 512,
        alt: 'Seranex Lanka Logo',
      },
    ],
    locale: 'en_LK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seranex Lanka | Best Web Design & Custom Software Company in Sri Lanka',
    description:
      'Transform your business with high-performance websites, custom software, and AI solutions from Seranex Lanka.',
    images: ['/favicon.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': 'https://www.seranex.lk/#organization',
      name: 'Seranex Lanka',
      url: 'https://www.seranex.lk',
      logo: 'https://www.seranex.lk/favicon.png',
      image: 'https://www.seranex.lk/favicon.png',
      description:
        'Seranex Lanka is a premier web design, custom software development, and AI solutions company based in Sri Lanka.',
      telephone: '+94728382638',
      email: 'info@seranex.lk',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'No. 20 A, Amuna Rd',
        addressLocality: 'Seeduwa',
        addressRegion: 'Western Province',
        postalCode: '11410',
        addressCountry: 'LK',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 7.1264,
        longitude: 79.8732,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ],
          opens: '08:30',
          closes: '18:00',
        },
      ],
      sameAs: [
        'https://www.facebook.com/',
        'https://www.instagram.com/',
        'https://www.linkedin.com/',
        'https://twitter.com/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.seranex.lk/#website',
      url: 'https://www.seranex.lk',
      name: 'Seranex Lanka',
      publisher: {
        '@id': 'https://www.seranex.lk/#organization',
      },
      inLanguage: 'en-US',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#00040f" />
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var d = new Date();
                  var m = d.getMonth();
                  var day = d.getDate();
                  var isHoliday = (m === 11) || (m === 0 && day === 1);
                  var iconUrl = isHoliday ? '/design/seranex-christmas-logo.png' : '/favicon.png';
                  var link = document.querySelector("link[rel*='icon']");
                  if (link) { link.href = iconUrl; }
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
