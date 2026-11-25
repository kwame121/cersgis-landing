import Link from 'next/link';

import { ImpactStats } from '@/components/impact/impact-stats';
import { NewsGrid } from '@/components/impact/news-grid';
import { Reveal } from '@/components/motion/reveal';
import { formatDisplayDate, getBlogPosts, recordSlug } from '@/lib/legacy/load';
import { legacyMediaUrl } from '@/lib/legacy/media';

export function Impact() {
  const articles = getBlogPosts().slice(0, 3).map((post) => ({
    title: post.fields.title,
    date: formatDisplayDate(post.fields.blog_date ?? post.fields.system_date) ?? 'CERSGIS',
    href: `/blog/${recordSlug(post.id, post.fields.title)}`,
    image: legacyMediaUrl(post.fields.image),
  }));

  return (
    <section id="impact" className="bg-white py-24 md:py-32">
      <div className="page-width">
        <Reveal as="h2" className="mb-12 text-2xl font-medium md:mb-16">
          Impact
        </Reveal>

        <ImpactStats />

        <div className="mt-24 md:mt-32">
          <Reveal as="h3" className="mb-8 text-2xl font-semibold">
            News
          </Reveal>
          <NewsGrid articles={articles} />
          <Reveal className="mt-10 flex justify-end" direction="none">
            <Link href="/blog" className="outline-link">
              All news
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}