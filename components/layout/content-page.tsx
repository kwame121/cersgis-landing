import Link from 'next/link';
import type { ReactNode } from 'react';

import { Navigation } from '@/components/layout/navigation';

export function ContentPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <Navigation variant="light" />
      <div className="page-width pb-20 pt-28 md:pt-32">
        <p className="mb-6 text-sm">
          <Link href="/" className="text-neutral-600 underline-offset-2 hover:underline">
            Home
          </Link>
        </p>
        <h1 className="max-w-4xl text-3xl font-medium tracking-tight md:text-5xl">{title}</h1>
        <div className="mt-12">{children}</div>
      </div>
    </main>
  );
}