'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useStore, cartCount } from '@/lib/store';
import ThemeToggle from './ThemeToggle';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const cart = useStore((s) => s.cart);
  const wishlist = useStore((s) => s.wishlist);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);
  const count = cartCount(cart);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-500 ease-editorial',
        scrolled
          ? 'bg-paper/90 dark:bg-ink/90 backdrop-blur-md shadow-[0_1px_0_0_theme(colors.line)] dark:shadow-[0_1px_0_0_theme(colors.lineDark)]'
          : 'bg-paper dark:bg-ink'
      )}
    >
      <div
        className={cn(
          'container max-w-content flex items-center justify-between transition-all duration-500 ease-editorial',
          scrolled ? 'py-3' : 'py-5'
        )}
      >
        <Link
          href="/"
          className="font-display text-xl md:text-2xl tracking-tight font-medium select-none"
          aria-label="HALSTEAD home"
        >
          HALSTEAD
        </Link>

        <nav className="hidden md:flex items-center gap-9" aria-label="Primary">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-[13px] uppercase tracking-widest2 font-mono transition-opacity hover:opacity-60',
                pathname === link.href ? 'opacity-100' : 'opacity-80'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            aria-label="Search products"
            onClick={() => setSearchOpen(true)}
            className="p-2.5 hover:opacity-60 transition-opacity"
          >
            <Search size={19} strokeWidth={1.5} />
          </button>
          <Link href="/wishlist" aria-label="Wishlist" className="relative p-2.5 hover:opacity-60 transition-opacity">
            <Heart size={19} strokeWidth={1.5} />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-moss text-paper text-[9px] font-mono flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>
          <button
            aria-label={`Cart, ${count} items`}
            onClick={() => setCartOpen(true)}
            className="relative p-2.5 hover:opacity-60 transition-opacity"
          >
            <ShoppingBag size={19} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-moss text-paper text-[9px] font-mono flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <button
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((o) => !o)}
            className="p-2.5 md:hidden hover:opacity-60 transition-opacity"
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-line dark:border-lineDark bg-paper dark:bg-ink"
            aria-label="Mobile"
          >
            <div className="container py-6 flex flex-col gap-5">
              {LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="text-lg font-display">
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 hairline">
                <ThemeToggle />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
