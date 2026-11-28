import Image from 'next/image';
import Link from 'next/link';
import logo from '../assets/brand/madeby-logo-orange.png';

/** MADEBY: wordmark - amber letters, white colon. madeby-logo-white.png (white letters, amber colon) is the alternative. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link href="/" className={`logo ${className}`} aria-label="MadeBy home">
      <Image src={logo} alt="MadeBy" className="logo-img" priority unoptimized />
    </Link>
  );
}
