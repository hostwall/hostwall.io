import { createRelativeLink } from 'fumadocs-ui/mdx';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import { jsonLd, pageMeta } from '@/lib/seo';
import { editUrl, site } from '@/lib/site';
import { source } from '@/lib/source';

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page(props: Props) {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const MDX = page.data.body;
  const edit = editUrl(slug);

  return (
    <DocsPage toc={page.data.toc} full={page.data.full} tableOfContent={{ style: 'clerk' }}>
      <DocsStructuredData slug={slug} title={page.data.title} description={page.data.description} url={page.url} />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
      {edit && (
        <a
          href={edit}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm text-fd-muted-foreground hover:text-fd-foreground"
        >
          Edit this page on GitHub
        </a>
      )}
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();
  return pageMeta({
    title: `${page.data.title} - ${site.name} Docs`,
    description: page.data.description ?? site.description,
    path: page.url + '/',
    absolute: true,
    eyebrow: 'HostWall documentation',
    imageTitle: page.data.title,
    type: 'article',
  });
}

// Breadcrumbs (Docs > parent > page) and an article entry for search engines.
function DocsStructuredData({ slug = [], title, description, url }: { slug?: string[]; title: string; description?: string; url: string }) {
  const crumbs = [{ name: 'Docs', url: `${site.url}${site.docsHome}` }];
  for (let i = 1; i < slug.length; i++) {
    const parent = source.getPage(slug.slice(0, i));
    if (parent) crumbs.push({ name: parent.data.title, url: `${site.url}${parent.url}/` });
  }
  crumbs.push({ name: title, url: `${site.url}${url}/` });
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
  };
  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    description,
    url: `${site.url}${url}/`,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: site.name, url: site.url },
    about: { '@type': 'SoftwareApplication', name: site.name, applicationCategory: 'SecurityApplication' },
  };
  return (
    <>
      <script {...jsonLd(breadcrumbs)} />
      <script {...jsonLd(article)} />
    </>
  );
}
