import { mkdir, readFile, writeFile } from 'node:fs/promises';

const origin = 'https://bluskrew.media';
const url = origin + '/about/';
const title = 'About Blu’s Krew Media | Publisher & Editorial Standards';
const description = 'About Blu’s Krew Media LLC, its mission, ownership, editorial standards, corrections policy, and publisher contact details.';
const escapeAttr = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
let html = await readFile('dist/index.html', 'utf8');
const meta = (name, value, attr = 'property') => {
  const pattern = new RegExp('<meta\\s+' + attr + '="' + name + '"[^>]*>', 'i');
  const tag = '<meta ' + attr + '="' + name + '" content="' + escapeAttr(value) + '">';
  html = pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', tag + '</head>');
};
html = html.replace(/<title>[^<]*<\/title>/i, '<title>' + title + '</title>');
html = html.replace(/<link rel="canonical"[^>]*>/i, '<link rel="canonical" href="' + url + '">');
meta('description', description, 'name');
meta('og:type', 'website');
meta('og:url', url);
meta('og:title', title);
meta('og:description', description);
meta('twitter:title', title, 'name');
meta('twitter:description', description, 'name');
const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': url + '#webpage',
  url,
  name: title,
  description,
  about: { '@id': origin + '/#publisher' },
  isPartOf: { '@id': origin + '/#website' }
};
html = html.replace('</head>', '<script type="application/ld+json">' + JSON.stringify(pageSchema).replaceAll('<', '\\u003c') + '</script></head>');
await mkdir('dist/about', { recursive: true });
await writeFile('dist/about/index.html', html);
console.log('Built publisher About page with server-readable metadata.');
