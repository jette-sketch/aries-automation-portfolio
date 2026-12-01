import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { projectMetadata, robotsConfig, siteUrl, sitemapEntries } from '../data/seo.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const projectSource = readFileSync(resolve(here, '../data/projects.ts'), 'utf8');
const projectSlugs = [...projectSource.matchAll(/\bslug:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);

test('site URL is a clean HTTPS origin', () => {
  const parsed = new URL(siteUrl);
  assert.equal(parsed.protocol, 'https:');
  assert.equal(parsed.pathname, '/');
  assert.equal(parsed.search, '');
  assert.equal(parsed.hash, '');
});

test('project data contains nine unique, valid canonical slugs', () => {
  assert.equal(projectSlugs.length, 9);
  assert.equal(new Set(projectSlugs).size, projectSlugs.length);
  for (const slug of projectSlugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test('project metadata emits branded title, source summary and canonical path', () => {
  const project = { slug: 'dentalflow-saas', title: 'DentalFlow SaaS', summary: 'A verified project summary.' };
  assert.deepEqual(projectMetadata(project), {
    title: 'DentalFlow SaaS | Jette Aries Portilla',
    description: 'A verified project summary.',
    alternates: { canonical: '/projects/dentalflow-saas' },
  });
});

test('project metadata rejects path-like slugs', () => {
  assert.throws(() => projectMetadata({ slug: '../admin', title: 'Bad', summary: 'Bad' }), /Invalid project slug/);
});

test('sitemap includes the home page and each real project slug exactly once', () => {
  const entries = sitemapEntries(projectSlugs.map((slug) => ({ slug })));
  assert.equal(entries.length, projectSlugs.length + 1);
  assert.equal(entries[0].url, siteUrl);
  assert.deepEqual(entries.slice(1).map((entry) => entry.url), projectSlugs.map((slug) => `${siteUrl}/projects/${slug}`));
  assert.equal(new Set(entries.map((entry) => entry.url)).size, entries.length);
});

test('sitemap rejects invalid slugs', () => {
  assert.throws(() => sitemapEntries([{ slug: 'bad/slug' }]), /Invalid project slug/);
});

test('sitemap rejects duplicate slugs', () => {
  assert.throws(() => sitemapEntries([{ slug: 'demo' }, { slug: 'demo' }]), /Duplicate project slug/);
});

test('robots permits public crawling and advertises the exact sitemap', () => {
  assert.deepEqual(robotsConfig(), {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  });
});
