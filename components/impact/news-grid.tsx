'use client';

import Image from 'next/image';
import Link from 'next/link';

import { StaggerContainer, StaggerItem } from '@/components/motion/stagger';

export type NewsArticleCard = {
  title: string;
  date: string;
  href: string;
  image: string | null;
};

type NewsGridProps = {
  articles: NewsArticleCard[];
};

export function NewsGrid({ articles }: NewsGridProps) {
  return (
    <StaggerContainer className="grid gap-7 md:grid-cols-3">
      {articles.map((article) => (
        <StaggerItem key={article.href} as="article">
          <Link href={article.href} className="group block">
            {article.image ? (
              <div className="relative aspect-[1.08] overflow-hidden bg-neutral-200">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            ) : (
              <div aria-hidden className="aspect-[1.08] bg-neutral-200" />
            )}
            <p className="mt-4 text-xs text-neutral-500">{article.date}</p>
            <h4 className="mt-2 text-base font-semibold leading-snug group-hover:underline md:text-lg">
              {article.title}
            </h4>
          </Link>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}