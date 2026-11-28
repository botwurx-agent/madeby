'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { MouseEvent } from 'react';
import logo from '../assets/brand/madeby-media-inc-orange.png';
import compactLogo from '../assets/brand/madeby-logo-orange.png';

/**
 * MADEBY: wordmark with MEDIA INC under it - amber letters, white colon.
 * Other versions live in src/assets/brand (white letters with an amber colon,
 * and both colourways without MEDIA INC). On phones the version without
 * MEDIA INC is shown, since the small line would be too tiny to read.
 *
 * Always takes you to the top of the home page: from another page it links to
 * "/", and on the home page (where the link would otherwise do nothing) it
 * scrolls back to the top and clears any #section from the address bar.
 */
export function Logo({ className = '' }: { className?: string }) {
  const pathname = usePathname();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(null, '', '/');
    window.scrollTo({ top: 0 });
  };

  return (
    <Link href="/" className={`logo ${className}`} aria-label="MadeBy Media Inc home" onClick={onClick}>
      <Image src={logo} alt="MadeBy Media Inc" className="logo-img logo-img-full" priority unoptimized />
      <Image src={compactLogo} alt="" aria-hidden="true" className="logo-img logo-img-compact" priority unoptimized />
    </Link>
  );
}
