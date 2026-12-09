import Link from 'next/link';
import type { ReactNode } from 'react';

import { Navigation } from '@/components/layout/navigation';
import {
  BreadcrumbJsonLd,
  type BreadcrumbJsonItem,
} from '@/components/seo/breadcrumb-json-ld';

export type ContentPageParent = {
  label: string;
  href: string;
};

export function ContentPage({
  title,
  parents = [],
  currentPath,
  children,
}: {
  title: string;
  parents?: ContentPageParent[];
  /** Path for JSON-LD breadcrumb tail, e.g. `/blog/my-post`. */
  currentPath?: string;
  children: ReactNode;
}) {
  const jsonLdItems: BreadcrumbJsonItem[] = [
    { name: 'Home', path: '/' },
    ...parents.map((p) => ({ name: p.label, path: p.href })),
  ];
  if (currentPath) {
    jsonLdItems.push({ name: title, path: currentPath });
  }

  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <BreadcrumbJsonLd items={jsonLdItems} />
      <Navigation variant="light" />
      <div className="page-width pb-20 pt-28 md:pt-32">
        <nav className="mb-6 text-sm text-neutral-600" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1">
            <li>
              <Link href="/" className="underline-offset-2 hover:underline">
                Home
              </Link>
            </li>
            {parents.map((parent) => (
              <li key={parent.href} className="flex items-center gap-1">
                <span aria-hidden>/</span>
                <Link href={parent.href} className="underline-offset-2 hover:underline">
                  {parent.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-1">
              <span aria-hidden>/</span>
              <span className="text-neutral-900" aria-current="page">
                {title}
              </span>
            </li>
          </ol>
        </nav>
        <h1 className="max-w-4xl text-3xl font-medium tracking-tight md:text-5xl">{title}</h1>
        <div className="mt-12">{children}</div>
      </div>
    </main>
  );
}