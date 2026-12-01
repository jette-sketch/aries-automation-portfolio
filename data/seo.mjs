export const siteUrl = 'https://aries-automation-portfolio.vercel.app';

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function assertSlug(slug) {
  if (typeof slug !== 'string' || !slugPattern.test(slug)) {
    throw new TypeError('Invalid project slug');
  }
}

export function projectMetadata(project) {
  assertSlug(project.slug);
  return {
    title: `${project.title} | Jette Aries Portilla`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export function sitemapEntries(projects) {
  const seen = new Set();
  const entries = [{ url: siteUrl }];
  for (const { slug } of projects) {
    assertSlug(slug);
    if (seen.has(slug)) throw new TypeError('Duplicate project slug');
    seen.add(slug);
    entries.push({ url: new URL(`/projects/${slug}`, siteUrl).toString() });
  }
  return entries;
}

export function robotsConfig() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteUrl).toString(),
  };
}
