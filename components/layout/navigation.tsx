import Link from 'next/link';

import { getTeamMembers } from '@/lib/legacy/load';

type NavigationProps = {
  variant?: 'dark' | 'light';
};

export function Navigation({ variant = 'dark' }: NavigationProps) {
  const light = variant === 'light';
  const showTeam = getTeamMembers().length > 0;

  return (
    <nav
      aria-label="Main navigation"
      className={
        light
          ? 'absolute inset-x-0 top-0 z-30 border-b border-neutral-200 bg-white/95 text-neutral-900 backdrop-blur-sm'
          : 'absolute inset-x-0 top-0 z-30 border-b border-white/45 text-white'
      }
    >
      <div className="page-width flex min-h-20 items-center justify-between gap-6">
        <Link href="/" className="text-xl font-semibold tracking-[-.04em]">
          CERSGIS
        </Link>
        <div className="hidden items-center gap-6 text-sm md:flex lg:gap-10">
          <Link href="/#home" className="nav-link">
            Home
          </Link>
          <Link href="/about" className="nav-link">
            About Us
          </Link>
          <Link href="/projects" className="nav-link">
            Projects
          </Link>
          <Link href="/services" className="nav-link">
            Services
          </Link>
          <Link href="/blog" className="nav-link">
            News
          </Link>
          <Link href="/gallery" className="nav-link">
            Gallery
          </Link>
          {showTeam ? (
            <Link href="/team" className="nav-link">
              Team
            </Link>
          ) : null}
        </div>
        <a
          href="mailto:cersgis@ug.edu.gh"
          className={light ? 'outline-link hidden md:inline-flex' : 'outline-link outline-link-light hidden md:inline-flex'}
        >
          Contact Us
        </a>
        <details className={`mobile-nav relative md:hidden ${light ? 'text-neutral-900' : ''}`}>
          <summary
            className={
              light
                ? 'cursor-pointer list-none border border-neutral-300 px-4 py-2 text-sm'
                : 'cursor-pointer list-none border border-white/70 px-4 py-2 text-sm'
            }
          >
            Menu
          </summary>
          <div
            className={
              light
                ? 'absolute right-0 top-full mt-2 flex min-w-44 flex-col gap-4 border border-neutral-200 bg-white p-5 text-sm shadow-xl'
                : 'absolute right-0 top-full mt-2 flex min-w-44 flex-col gap-4 bg-[#173525] p-5 text-sm shadow-xl'
            }
          >
            <Link href="/#home">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/services">Services</Link>
            <Link href="/blog">News</Link>
            <Link href="/gallery">Gallery</Link>
            {showTeam ? <Link href="/team">Team</Link> : null}
            <a href="mailto:cersgis@ug.edu.gh">Contact Us</a>
          </div>
        </details>
      </div>
    </nav>
  );
}