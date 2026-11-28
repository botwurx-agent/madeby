'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { MouseEvent } from 'react';
import logo from '../assets/brand/madeby-logo-orange.png';

/**
 * MADEBY: wordmark - amber letters, white colon. madeby-logo-white.png (white letters, amber colon) is the alternative.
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
    <Link href="/" className={`logo ${className}`} aria-label="MadeBy home" onClick={onClick}>
      <Image src={logo} alt="MadeBy" className="logo-img" priority unoptimized />
    </Link>
  );
}
