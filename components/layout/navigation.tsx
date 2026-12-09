import Link from 'next/link';

import { CersgisLogoLink } from '@/components/layout/cersgis-logo-link';
import { MobileNav } from '@/components/layout/mobile-nav';
import { getTeamMembers } from '@/lib/legacy/load';

type NavigationProps = {
  variant?: 'dark' | 'light';
};

export function Navigation({ variant = 'dark' }: NavigationProps) {
  const light = variant === 'light';
  const showTeam = getTeamMembers().length > 0;
  const mobileVariant = light ? 'light' : 'on-hero';

  return (
    <nav
      aria-label="Main navigation"
      className={
        light
          ? 'absolute inset-x-0 top-0 z-30 border-b border-neutral-200 bg-white/95 text-neutral-900 backdrop-blur-sm'
          : 'absolute inset-x-0 top-0 z-30 border-b border-white/45 text-white'
      }
    >
      <div className="page-width flex min-h-20 items-center justify-between gap-3">
        <CersgisLogoLink className="min-w-0 flex-1" />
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
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="mailto:cersgis@ug.edu.gh"
            className={
              light
                ? 'outline-link nav-desktop-only shrink-0'
                : 'outline-link outline-link-light nav-desktop-only shrink-0'
            }
          >
            Contact Us
          </a>
          <MobileNav showTeam={showTeam} variant={mobileVariant} />
        </div>
      </div>
    </nav>
  );
}