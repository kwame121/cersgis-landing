import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ContentPage } from '@/components/layout/content-page';
import { LegacyProse } from '@/components/legacy/legacy-prose';
import {
  formatDisplayDate,
  getBlogBySlug,
  getBlogPosts,
  recordSlug,
} from '@/lib/legacy/load';
import { legacyMediaUrl } from '@/lib/legacy/media';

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
    return { title: 'News | CERSGIS' };
  }
  return {
    title: `${post.fields.title} | CERSGIS`,
    description: post.fields.text_summary || undefined,
  };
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

  return (
    <ContentPage title={post.fields.title}>
      {date ? <p className="mt-4 text-sm text-neutral-500">{date}</p> : null}
      {post.fields.text_summary ? (
        <p className="mt-4 max-w-3xl text-lg text-neutral-600">{post.fields.text_summary}</p>
      ) : null}
      {hero ? (
        <div className="relative mt-10 aspect-[16/9] w-full max-w-4xl overflow-hidden bg-neutral-100">
          <Image src={hero} alt="" fill sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" priority />
        </div>
      ) : null}
      <LegacyProse html={post.fields.full_text} />
      {secondary ? (
        <div className="relative mt-10 aspect-[16/10] w-full max-w-4xl overflow-hidden bg-neutral-100">
          <Image src={secondary} alt="" fill sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" />
        </div>
      ) : null}
    </ContentPage>
  );
}