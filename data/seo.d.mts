export interface ProjectSeoSource {
  slug: string;
  title: string;
  summary: string;
}

export declare const siteUrl: string;
export declare function projectMetadata(project: ProjectSeoSource): {
  title: string;
  description: string;
  alternates: { canonical: string };
};
export declare function sitemapEntries(projects: readonly Pick<ProjectSeoSource, 'slug'>[]): { url: string }[];
export declare function robotsConfig(): {
  rules: { userAgent: string; allow: string };
  sitemap: string;
};
