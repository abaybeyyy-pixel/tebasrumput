import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv, Plugin} from 'vite';

function palembangSeoHtmlPlugin(): Plugin {
  return {
    name: 'palembang-seo-html',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
      const headAssets = baseHtml.match(/<(?:script type="module"|link rel="stylesheet")[^>]*?(?:><\/script>|\/?>)/g)?.join('\n  ') ?? '';

      const palembangJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://tebasrumput.com/#organization',
            name: 'PT TEBAS RUMPUT SAPUTRA',
            alternateName: ['tebasrumput.com', 'Tebas Rumput Saputra'],
            url: 'https://tebasrumput.com',
            telephone: '+6289502470657',
            sameAs: ['https://maps.app.goo.gl/MmspQ5pNWGJ8cDQR8'],
          },
          {
            '@type': 'Service',
            '@id': 'https://tebasrumput.com/jasa-potong-rumput-palembang#service',
            name: 'Jasa Potong Rumput & Tebang Pohon Panggilan Kota Palembang',
            serviceType: 'Jasa Potong Rumput, Pembersihan Lahan & Tebang Pohon',
            provider: { '@id': 'https://tebasrumput.com/#organization' },
            url: 'https://tebasrumput.com/jasa-potong-rumput-palembang',
            description:
              'Layanan panggilan jasa potong rumput, babat semak alang-alang, dan tebang pohon profesional di seluruh 18 kecamatan Kota Palembang. Tarif dasar mulai Rp1.000/m² dengan minimum charge Rp250.000.',
            areaServed: [
              'Palembang',
              'Ilir Barat I',
              'Ilir Barat II',
              'Ilir Timur I',
              'Ilir Timur II',
              'Ilir Timur III',
              'Seberang Ulu I',
              'Seberang Ulu II',
              'Sukarami',
              'Sako',
              'Kemuning',
              'Kalidoni',
              'Bukit Kecil',
              'Gandus',
              'Kertapati',
              'Plaju',
              'Alang-Alang Lebar',
              'Sematang Borang',
              'Jakabaring',
            ].map((name) => ({ '@type': 'AdministrativeArea', name })),
            offers: {
              '@type': 'Offer',
              priceCurrency: 'IDR',
              price: '250000',
              description: 'Minimum charge panggilan Rp250.000 (tarif dasar mulai Rp1.000/m²)',
            },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': 'https://tebasrumput.com/jasa-potong-rumput-palembang#breadcrumbs',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://tebasrumput.com/' },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Jasa Potong Rumput Palembang',
                item: 'https://tebasrumput.com/jasa-potong-rumput-palembang',
              },
            ],
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://tebasrumput.com/jasa-potong-rumput-palembang#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Kecamatan mana saja yang dilayani di Kota Palembang?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Kami melayani seluruh 18 kecamatan di Kota Palembang: Ilir Barat I & II, Ilir Timur I, II & III, Sukarami, Sako, Kemuning, Kalidoni, Bukit Kecil, Gandus, Kertapati, Plaju, Seberang Ulu I & II, Alang-Alang Lebar, Sematang Borang, dan Jakabaring.',
                },
              },
              {
                '@type': 'Question',
                name: 'Berapa tarif dan minimum charge jasa potong rumput di Palembang?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Tarif dasar mulai Rp1.000/m² sesuai kondisi rumput, dengan minimum charge panggilan Rp250.000 per kunjungan (mencakup transport/BBM, mesin potong, dan tenaga tim lapangan).',
                },
              },
            ],
          },
        ],
      };

      const palembangHtml = `<!doctype html>
<html lang="id">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Jasa Potong Rumput &amp; Tebang Pohon Palembang Terdekat — PT Tebas Rumput Saputra</title>
  <meta name="description" content="Jasa potong rumput panggilan terdekat &amp; tebang pohon profesional di Kota Palembang (18 Kecamatan) mulai Rp1.000/m². Minimum charge Rp250.000, garansi bersih tuntas dari PT TEBAS RUMPUT SAPUTRA." />
  <meta name="keywords" content="jasa potong rumput palembang, tukang potong rumput palembang, potong rumput panggilan palembang, tebang pohon palembang, pembersihan lahan palembang, potong rumput ilir barat, potong rumput ilir timur, potong rumput sukarami, potong rumput sako, potong rumput alang-alang lebar, potong rumput jakabaring, potong rumput plaju, tebasrumput.com" />
  <meta name="author" content="PT TEBAS RUMPUT SAPUTRA" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="https://tebasrumput.com/jasa-potong-rumput-palembang" />
  <link rel="alternate" hreflang="id" href="https://tebasrumput.com/jasa-potong-rumput-palembang" />

  <meta name="geo.region" content="ID-SS" />
  <meta name="geo.placename" content="Palembang, Sumatera Selatan" />
  <meta name="geo.position" content="-2.9760735;104.7754307" />
  <meta name="ICBM" content="-2.9760735, 104.7754307" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" />

  <meta name="theme-color" content="#15803d" />
  <link rel="icon" type="image/png" href="/favicon.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://tebasrumput.com/jasa-potong-rumput-palembang" />
  <meta property="og:title" content="Jasa Potong Rumput &amp; Tebang Pohon Palembang Terdekat — Tebasrumput.com" />
  <meta property="og:description" content="Layanan panggilan potong rumput, babat alang-alang, dan tebang pohon di seluruh 18 kecamatan Kota Palembang. Tarif dasar mulai Rp1.000/m²." />
  <meta property="og:image" content="https://tebasrumput.com/images/rumput%20sedang%201.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:site_name" content="PT TEBAS RUMPUT SAPUTRA" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Jasa Potong Rumput &amp; Tebang Pohon Palembang Terdekat" />
  <meta name="twitter:description" content="Layanan panggilan potong rumput dan tebang pohon profesional untuk 18 kecamatan di Kota Palembang." />
  <meta name="twitter:image" content="https://tebasrumput.com/images/rumput%20sedang%201.jpg" />

  <script type="application/ld+json">${JSON.stringify(palembangJsonLd)}</script>
  ${headAssets}
</head>

<body>
  <div id="root"></div>
  <noscript>
    <main style="max-width: 960px; margin: 0 auto; padding: 32px 20px; font-family: system-ui, sans-serif; color: #0f172a;">
      <h1>Jasa Potong Rumput &amp; Tebang Pohon Panggilan Kota Palembang — PT Tebas Rumput Saputra</h1>
      <p>Melayani seluruh 18 kecamatan Kota Palembang: Ilir Barat I &amp; II, Ilir Timur I–III, Sukarami, Sako, Kemuning, Kalidoni, Bukit Kecil, Gandus, Kertapati, Plaju, Seberang Ulu I &amp; II, Alang-Alang Lebar, Sematang Borang, dan Jakabaring. Tarif dasar mulai Rp1.000/m², minimum charge Rp250.000. WhatsApp: +62 895-0247-0657.</p>
    </main>
  </noscript>
</body>

</html>`;

      fs.writeFileSync(path.join(distDir, 'jasa-potong-rumput-palembang.html'), palembangHtml, 'utf-8');
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), palembangSeoHtmlPlugin()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâ€”file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
