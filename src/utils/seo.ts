import { BUSINESS_INFO } from '../data/businessInfo';

export const CANONICAL_BASE = 'https://sentraalatberat.com';

const DANGLING_WORDS = new Set([
  'dan',
  'atau',
  'serta',
  'di',
  'ke',
  'dari',
  'untuk',
  'yang',
  'dengan',
  'pada',
  'hingga',
  'maupun',
  'seperti',
  'oleh',
  'dalam',
  'se',
  'se-',
  'proyek',
]);

function stripTrailingDangling(text: string): string {
  let out = text.replace(/[\s,;:(\-\/]+$/g, '').trim();
  // Remove unmatched opening parenthesis segment if truncated mid-parenthetical
  const lastOpen = out.lastIndexOf('(');
  const lastClose = out.lastIndexOf(')');
  if (lastOpen > lastClose) {
    out = out.slice(0, lastOpen).replace(/[\s,;:(\-\/]+$/g, '').trim();
  }
  while (out.length > 0) {
    const words = out.split(' ');
    const last = words[words.length - 1].toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (words.length > 1 && DANGLING_WORDS.has(last)) {
      words.pop();
      out = words.join(' ').replace(/[\s,;:(\-\/]+$/g, '').trim();
    } else {
      break;
    }
  }
  return out;
}

function truncateAtWordBoundary(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen + 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = lastSpace > 10 ? sliced.slice(0, lastSpace) : text.slice(0, maxLen);
  return stripTrailingDangling(cut);
}

/**
 * Normalizes and fits a page <title> to 55-70 chars using ' - ' separator only,
 * avoiding HTML entities (&amp;) and hype words.
 */
export function formatSeoTitle(rawTitle: string, siteName = 'Sentra Alat Berat'): string {
  const MIN_TOTAL = 55;
  const MAX_TOTAL = 70;
  const suffix = ` - ${siteName}`;
  const minBase = MIN_TOTAL - suffix.length;
  const maxBase = MAX_TOTAL - suffix.length;

  let normalized = rawTitle
    .replace(/\s*&\s*/g, ' dan ')
    .replace(/\s*[|—–]\s*/g, ' - ')
    .replace(/[<>"']/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip trailing siteName suffix if already provided so we fit the base cleanly
  const suffixPattern = new RegExp(`\\s*-\\s*${siteName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
  let base = normalized.replace(suffixPattern, '').trim();

  if (base.length > maxBase) {
    const colonIdx = base.indexOf(':');
    if (colonIdx !== -1) {
      const beforeColon = stripTrailingDangling(base.slice(0, colonIdx).trim());
      if (beforeColon.length >= minBase && beforeColon.length <= maxBase) {
        base = beforeColon;
      }
    }
    if (base.length > maxBase) {
      base = truncateAtWordBoundary(base, maxBase);
    }
  }

  if (base.length < minBase) {
    const pads = [
      ' Proyek',
      ' Indonesia',
      ' Proyek Indonesia',
      ' Malang dan Indonesia',
      ' Alat Berat Indonesia',
      ' Alat Berat Proyek Indonesia',
      ' Layanan Alat Berat Proyek Indonesia',
    ];
    const lowerBase = base.toLowerCase();
    for (const pad of pads) {
      const candidate = `${base}${pad}`;
      if (
        !lowerBase.includes(pad.trim().toLowerCase()) &&
        candidate.length >= minBase &&
        candidate.length <= maxBase
      ) {
        base = candidate;
        break;
      }
    }
    if (base.length < minBase) {
      const fallback = `${base} Layanan Alat Berat Proyek Indonesia`;
      base = truncateAtWordBoundary(fallback, maxBase);
    }
  }

  return `${base}${suffix}`;
}

/**
 * Normalizes and fits a <meta name="description"> to 120-155 chars ending in '.',
 * avoiding HTML entities (&#38; / &quot;) and hype words.
 */
export function formatSeoDescription(rawDescription: string): string {
  const MIN_BODY = 119; // + '.' = 120
  const MAX_BODY = 154; // + '.' = 155

  let body = rawDescription
    .replace(/\s*&\s*/g, ' dan ')
    .replace(/\s*[|—–]\s*/g, ', ')
    .replace(/[<>"']/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\.+$/g, '')
    .trim();

  if (body.length > MAX_BODY) {
    // Prefer a complete sentence boundary if one falls inside [MIN_BODY, MAX_BODY]
    let fittedSentence = '';
    let searchIdx = body.indexOf('. ');
    while (searchIdx !== -1 && searchIdx <= MAX_BODY) {
      if (searchIdx >= MIN_BODY) {
        fittedSentence = body.slice(0, searchIdx).trim();
      }
      searchIdx = body.indexOf('. ', searchIdx + 2);
    }

    if (fittedSentence) {
      body = fittedSentence;
    } else {
      body = truncateAtWordBoundary(body, MAX_BODY);
    }
  }

  if (body.length < MIN_BODY) {
    const additions = [
      'Info lengkap di Sentra Alat Berat',
      'Hubungi tim teknis Sentra Alat Berat',
      'Konsultasi spesifikasi di Sentra Alat Berat',
      'Layanan unit, spare part, dan service Sentra Alat Berat',
      'Konsultasi spesifikasi dan penawaran proyek di Sentra Alat Berat',
      'Hubungi Sentra Alat Berat Malang di 0851 8300 3060 untuk informasi unit dan penawaran',
    ];
    for (const add of additions) {
      const candidate = `${body}. ${add}`;
      if (candidate.length >= MIN_BODY && candidate.length <= MAX_BODY) {
        body = candidate;
        break;
      }
    }
    if (body.length < MIN_BODY) {
      const fallback = `${body}. Hubungi Sentra Alat Berat Malang di 0851 8300 3060 untuk informasi unit, spare part, dan penawaran`;
      body = truncateAtWordBoundary(fallback, MAX_BODY);
    }
  }

  return `${body.replace(/\.+$/g, '').trim()}.`;
}

export function ensureAbsoluteUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${CANONICAL_BASE}${cleanPath}`;
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${CANONICAL_BASE}/#business`,
    name: BUSINESS_INFO.name,
    url: `${CANONICAL_BASE}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${CANONICAL_BASE}/images/og/default-og.jpg`,
      width: 1200,
      height: 630,
    },
    image: [
      `${CANONICAL_BASE}/images/hero/hero-alat-berat.webp`,
      `${CANONICAL_BASE}/images/og/default-og.jpg`,
    ],
    description: BUSINESS_INFO.description,
    telephone: `+${BUSINESS_INFO.whatsappNumber}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: `${BUSINESS_INFO.address.district}, ${BUSINESS_INFO.address.city}`,
      addressRegion: BUSINESS_INFO.address.province,
      addressCountry: 'ID',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Layanan Sentra Alat Berat',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Jual Alat Berat Baru & Bekas',
            url: `${CANONICAL_BASE}/jual-alat-berat/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Jual Spare Part Alat Berat',
            url: `${CANONICAL_BASE}/spare-part-alat-berat/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Service & Perbaikan Alat Berat',
            url: `${CANONICAL_BASE}/service-alat-berat/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sewa Alat Berat untuk Proyek',
            url: `${CANONICAL_BASE}/sewa-alat-berat/`,
          },
        },
      ],
    },
  };
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${CANONICAL_BASE}/#website`,
    url: `${CANONICAL_BASE}/`,
    name: BUSINESS_INFO.name,
    description: BUSINESS_INFO.description,
    publisher: {
      '@id': `${CANONICAL_BASE}/#business`,
    },
    inLanguage: 'id-ID',
  };
}

export function getBreadcrumbSchema(items: Array<{ name: string; url?: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const entry: Record<string, any> = {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
      };
      if (item.url) {
        entry.item = ensureAbsoluteUrl(item.url);
      }
      return entry;
    }),
  };
}

export function getProductSchema(product: {
  name: string;
  description: string;
  url: string;
  image: string;
  brand?: string;
  category?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    url: ensureAbsoluteUrl(product.url),
    image: ensureAbsoluteUrl(product.image),
    brand: {
      '@type': 'Brand',
      name: product.brand || 'Hino',
    },
    category: product.category,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'IDR',
      price: '0',
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      url: ensureAbsoluteUrl(product.url),
    },
  };
}

export function getServiceSchema(service: {
  title: string;
  description: string;
  url: string;
  serviceType: string;
  image?: string;
}) {
  const serviceUrl = ensureAbsoluteUrl(service.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    url: serviceUrl,
    name: service.title,
    serviceType: service.serviceType,
    description: service.description,
    provider: {
      '@id': `${CANONICAL_BASE}/#business`,
    },
    ...(service.image ? { image: ensureAbsoluteUrl(service.image) } : {}),
  };
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  publishDate: string;
  updatedDate?: string;
  author: string;
  url: string;
  image?: string;
}) {
  const articleUrl = ensureAbsoluteUrl(article.url);
  const img = article.image || '/images/og/default-og.jpg';
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${articleUrl}#article`,
    headline: article.title,
    description: article.description,
    image: ensureAbsoluteUrl(img),
    datePublished: article.publishDate,
    dateModified: article.updatedDate || article.publishDate,
    author: {
      '@type': /^(tim|team|sentra\s+alat)/i.test(article.author || 'Tim Teknis Sentra Alat Berat')
        ? 'Organization'
        : 'Person',
      name: article.author || 'Tim Teknis Sentra Alat Berat',
      url: `${CANONICAL_BASE}/tentang-kami/`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${CANONICAL_BASE}/#business`,
      name: BUSINESS_INFO.name,
      url: `${CANONICAL_BASE}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${CANONICAL_BASE}/images/og/default-og.jpg`,
        width: 1200,
        height: 630,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path?: string; url?: string }>) {
  return getBreadcrumbSchema(
    items.map((item) => ({
      name: item.name,
      url: item.path || item.url,
    }))
  );
}

export function buildArticleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) {
  return getArticleSchema({
    title: opts.headline,
    description: opts.description,
    publishDate: opts.datePublished,
    updatedDate: opts.dateModified,
    author: opts.author || 'Tim Teknis Sentra Alat Berat',
    url: opts.path,
    image: opts.image,
  });
}

export function buildFaqSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
