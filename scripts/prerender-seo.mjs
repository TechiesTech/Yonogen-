import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const distDir = path.resolve('dist');
const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true },
});

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function withMetadata(html, page) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const canonical = page.canonical
    ? `<link rel="canonical" href="${escapeHtml(page.canonical)}" />`
    : '';

  html = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
    .replace(
      /<meta name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${description}" />`,
    )
    .replace(
      /<meta name="robots" content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${page.noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/i,
      canonical,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/i,
      page.canonical
        ? `<meta property="og:url" content="${escapeHtml(page.canonical)}" />`
        : '',
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${title}" />`,
    )
    .replace(
      /<meta property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${description}" />`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${title}" />`,
    )
    .replace(
      /<meta name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${description}" />`,
    );

  if (!page.canonical) {
    html = html.replace(
      /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
      '',
    );
  }

  return html.replace(
    '<div id="root"></div>',
    `<div id="root">${page.markup}</div>`,
  );
}

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
  const pages = [
    {
      path: '/',
      output: path.join(distDir, 'index.html'),
      title: 'Visa Consultants in India | Study, Work & Migration | YOLOgen',
      description:
        'Visa consultancy in India for study, work, visitor, business, and migration visas. Get guidance from YOLOgen Consultant. Call +91 97039 62596.',
      canonical: 'https://yologen.in/',
    },
    {
      path: '/privacy-policy',
      output: path.join(distDir, 'privacy-policy', 'index.html'),
      title: 'Privacy Policy | YOLOgen Consultant',
      description:
        "Read YOLOgen Consultant's Privacy Policy to understand how we collect, use, and protect your personal data in compliance with India's DPDPA.",
      canonical: 'https://yologen.in/privacy-policy',
    },
    {
      path: '/terms-and-conditions',
      output: path.join(distDir, 'terms-and-conditions', 'index.html'),
      title: 'Terms & Conditions | YOLOgen Consultant',
      description:
        "Review the Terms and Conditions governing your use of YOLOgen Consultant's visa and migration consultancy services.",
      canonical: 'https://yologen.in/terms-and-conditions',
    },
    {
      path: '/blogs',
      output: path.join(distDir, 'blogs', 'index.html'),
      title: 'Visa & Work Abroad Blogs | YOLOgen Consultant',
      description:
        'Read practical guides on work visas, overseas jobs, study abroad and international migration from YOLOgen Consultant.',
      canonical: 'https://yologen.in/blogs',
    },
    {
      path: '/blogs/work-visa-requirements-for-indians-2027',
      output: path.join(distDir, 'blogs', 'work-visa-requirements-for-indians-2027', 'index.html'),
      title: 'Work Visa Requirements for Indians in 2027: Documents & Guide',
      description:
        'Explore 2027 work visa requirements for Indians, including documents, eligibility and application steps for the UK, Canada, Australia, Germany and the USA.',
      canonical: 'https://yologen.in/blogs/work-visa-requirements-for-indians-2027',
    },
    {
      path: '/blogs/student-visa-documents-checklist-for-indians',
      output: path.join(distDir, 'blogs', 'student-visa-documents-checklist-for-indians', 'index.html'),
      title: 'Student Visa Documents Checklist for Indians in 2027',
      description:
        'Student visa checklist for Indians in 2027: documents, proof of funds and fees for the USA, UK, Canada, Australia and Germany.',
      canonical: 'https://yologen.in/blogs/student-visa-documents-checklist-for-indians',
    },
    {
      path: '/__not-found__',
      output: path.join(distDir, '404.html'),
      title: 'Page Not Found | YOLOgen Consultant',
      description:
        "The page you're looking for doesn't exist. Return to YOLOgen Consultant's homepage for visa and migration guidance.",
      noindex: true,
    },
  ];

  for (const page of pages) {
    const markup = render(page.path);
    const html = withMetadata(template, { ...page, markup });
    await mkdir(path.dirname(page.output), { recursive: true });
    await writeFile(page.output, html, 'utf8');
  }
} finally {
  await vite.close();
}
