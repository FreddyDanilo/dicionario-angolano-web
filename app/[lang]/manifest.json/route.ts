import { NextResponse } from 'next/server';
import { i18n } from '@/i18n.config';

/**
 * PERF: this route was rendered on every request and returned no Cache-Control
 * at all, so neither the browser nor the CDN cached it. It is now statically
 * generated for each locale and cached at the edge.
 */
export const dynamic = 'force-static';

export function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isPt = lang === 'pt';

  const manifest = {
    name: isPt ? "Dicionário de Português de Angola" : "Angolan Portuguese Dictionary",
    short_name: "Angolino",
    description: isPt
      ? "O maior dicionário online de português angolano, com mais de 1000 palavras e expressões exclusivas de Angola."
      : "The largest online dictionary of Angolan Portuguese, with over 1000 words and expressions exclusive to Angola.",
    start_url: `/${lang}`,
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      {
        src: '/android-chrome-192x192.webp',
        sizes: '192x192',
        type: 'image/webp',
        purpose: 'any maskable'
      },
      {
        src: '/android-chrome-512x512.webp',
        sizes: '512x512',
        type: 'image/webp',
        purpose: 'any maskable'
      }
    ],
  };

  return NextResponse.json(manifest, {
    headers: {
      'Cache-Control':
        'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      'Content-Type': 'application/manifest+json; charset=utf-8',
    },
  });
}
