import Image from 'next/image';
import Link from 'next/link';

import { ContentPage } from '@/components/layout/content-page';
import { formatDisplayDate, getBlogPosts, recordSlug } from '@/lib/legacy/load';
import { legacyMediaUrl } from '@/lib/legacy/media';

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'News',
  description: 'News and updates from CERSGIS on remote sensing, GIS, and geospatial projects in Ghana.',
  path: '/blog',
});

export default function BlogIndexPage() {
  const posts = getBlogPosts();

  return (
    <ContentPage title="News" currentPath="/blog">
      <ul className="grid gap-10 md:grid-cols-2">
        {posts.map((post) => {
          const slug = recordSlug(post.id, post.fields.title);
          const image = legacyMediaUrl(post.fields.image);
          const date = formatDisplayDate(post.fields.blog_date ?? post.fields.system_date);
          return (
            <li key={post.id}>
              <Link href={`/blog/${slug}`} className="group block">
                {image ? (
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                    <Image
                      src={image}
                      alt={post.fields.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div aria-hidden className="aspect-[16/10] bg-neutral-100" />
                )}
                {date ? <p className="mt-4 text-xs text-neutral-500">{date}</p> : null}
                <h2 className="mt-2 text-xl font-semibold leading-snug group-hover:underline md:text-2xl">
                  {post.fields.title}
                </h2>
                {post.fields.text_summary ? (
                  <p className="mt-2 text-sm text-neutral-600">{post.fields.text_summary}</p>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </ContentPage>
  );
}