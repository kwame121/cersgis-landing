'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useState, type ReactNode } from 'react';

export type MobileNavVariant = 'light' | 'on-hero';

type MobileNavProps = {
  showTeam: boolean;
  variant: MobileNavVariant;
};

export function MobileNav({ showTeam, variant }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const light = variant === 'light';

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  const toggleClass = light
    ? 'border-neutral-300 text-neutral-900'
    : 'border-white/70 text-white';

  const panelClass = light
    ? 'border-neutral-200 bg-white text-neutral-900'
    : 'border-white/20 bg-[#173525] text-white';

  return (
    <>
      <button
        type="button"
        className={`inline-flex min-h-10 shrink-0 items-center justify-center border px-3 py-2 text-sm md:hidden ${toggleClass}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      {open ? (
        <div
          id={panelId}
          className={`fixed inset-x-0 top-20 z-[110] max-h-[calc(100dvh-5rem)] overflow-y-auto border-b shadow-lg md:hidden ${panelClass}`}
        >
          <div className="page-width flex flex-col gap-1 py-4 text-sm">
            <NavLink href="/#home" onNavigate={close}>
              Home
            </NavLink>
            <NavLink href="/about" onNavigate={close}>
              About Us
            </NavLink>
            <NavLink href="/projects" onNavigate={close}>
              Projects
            </NavLink>
            <NavLink href="/services" onNavigate={close}>
              Services
            </NavLink>
            <NavLink href="/blog" onNavigate={close}>
              News
            </NavLink>
            <NavLink href="/gallery" onNavigate={close}>
              Gallery
            </NavLink>
            {showTeam ? (
              <NavLink href="/team" onNavigate={close}>
                Team
              </NavLink>
            ) : null}
            <a
              href="mailto:cersgis@ug.edu.gh"
              className="mt-2 border-t border-current/15 py-3 font-medium"
              onClick={close}
            >
              Contact Us
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}

function NavLink({
  href,
  onNavigate,
  children,
}: {
  href: string;
  onNavigate: () => void;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="rounded py-2.5 hover:opacity-80" onClick={onNavigate}>
      {children}
    </Link>
  );
}