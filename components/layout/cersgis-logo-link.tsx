import Image from 'next/image';
import Link from 'next/link';

const LOGO_SRC = '/icon.jpg';

type CersgisLogoLinkProps = {
  className?: string;
  imageClassName?: string;
  textClassName?: string;
  showWordmark?: boolean;
  priority?: boolean;
};

export function CersgisLogoLink({
  className = 'inline-flex shrink-0 items-center gap-2.5',
  imageClassName = 'h-10 w-10 object-cover object-top md:h-11 md:w-11 rounded-md',
  textClassName = 'text-xl font-semibold tracking-[-.04em]',
  showWordmark = true,
  priority = false,
}: CersgisLogoLinkProps) {
  return (
    <Link href="/" className={className}>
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