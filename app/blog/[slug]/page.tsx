import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ContentPage } from '@/components/layout/content-page';
import { ArticleJsonLd } from '@/components/seo/article-json-ld';
import { LegacyProse } from '@/components/legacy/legacy-prose';
import {
  formatDisplayDate,
  getBlogBySlug,
  getBlogPosts,
  recordSlug,
} from '@/lib/legacy/load';
import { legacyMediaUrl } from '@/lib/legacy/media';
import { legacyIsoDate, metaDescription, pageMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({
    slug: recordSlug(post.id, post.fields.title),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return pageMetadata({ title: 'News', path: '/blog' });
  }
  const hero = legacyMediaUrl(post.fields.image);
  return pageMetadata({
    title: post.fields.title,
    description: metaDescription(post.fields.text_summary || post.fields.title),
    path: `/blog/${slug}`,
    openGraphType: 'article',
    images: hero ? [{ url: hero, alt: post.fields.title }] : undefined,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    notFound();
  }

  const hero = legacyMediaUrl(post.fields.image);
  const secondary = legacyMediaUrl(post.fields.image2);
  const date = formatDisplayDate(post.fields.blog_date ?? post.fields.system_date);

  const path = `/blog/${slug}`;
  const summary = post.fields.text_summary || post.fields.title;

  return (
    <ContentPage
      title={post.fields.title}
      parents={[{ label: 'News', href: '/blog' }]}
      currentPath={path}
    >
      <ArticleJsonLd
        headline={post.fields.title}
        description={metaDescription(summary)}
        path={path}
        datePublished={legacyIsoDate(post.fields.blog_date ?? post.fields.system_date)}
        image={hero}
      />
      {date ? <p className="mt-4 text-sm text-neutral-500">{date}</p> : null}
      {post.fields.text_summary ? (
        <p className="mt-4 max-w-3xl text-lg text-neutral-600">{post.fields.text_summary}</p>
      ) : null}
      {hero ? (
        <div className="relative mt-10 aspect-[16/9] w-full max-w-4xl overflow-hidden bg-neutral-100">
          <Image
            src={hero}
            alt={post.fields.title}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>
      ) : null}
      <LegacyProse html={post.fields.full_text} />
      {secondary ? (
        <div className="relative mt-10 aspect-[16/10] w-full max-w-4xl overflow-hidden bg-neutral-100">
          <Image
            src={secondary}
            alt={`${post.fields.title} — additional photo`}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      ) : null}
    </ContentPage>
  );
}