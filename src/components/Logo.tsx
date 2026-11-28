import Image from 'next/image';
import Link from 'next/link';
import logo from '../assets/brand/madeby-logo-white.png';

/** MADEBY: wordmark - white letters, amber colon (the only orange on the page at rest). */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link href="/" className={`logo ${className}`} aria-label="MadeBy home">
      <Image src={logo} alt="MadeBy" className="logo-img" priority unoptimized />
    </Link>
  );
}
