import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';

const LOGO_SRC = '/icon.jpg';

const linkClassName =
  'inline-flex min-w-0 shrink items-center gap-5';

type CersgisLogoLinkProps = {
  className?: string;
  imageClassName?: string;
  textClassName?: string;
  showWordmark?: boolean;
  priority?: boolean;
};

export function CersgisLogoLink({
  className,
  imageClassName = 'h-9 w-9 shrink-0 object-cover object-top sm:h-10 sm:w-10 md:h-11 md:w-11 rounded-md',
  textClassName = 'truncate text-base font-semibold tracking-[-.04em] sm:text-lg md:text-xl',
  showWordmark = true,
  priority = false,
}: CersgisLogoLinkProps) {
  return (
    <Link href="/" className={cn(linkClassName, className)}>
      <Image
        src={LOGO_SRC}
        alt=""
        width={425}
        height={425}
        className={imageClassName}
        priority={priority}
        aria-hidden
      />
      {showWordmark ? <span className={textClassName}>CERSGIS</span> : null}
    </Link>
  );
}