import Link from 'next/link';
import { Instagram, Twitter, Youtube } from 'lucide-react';
import Newsletter from './Newsletter';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { href: '/shop', label: 'All Products' },
      { href: '/shop?category=Hoodies', label: 'Hoodies' },
      { href: '/shop?category=Denim', label: 'Denim' },
      { href: '/shop?category=Jackets', label: 'Jackets' },
    ],
  },
  {
    title: 'Help',
    links: [
      { href: '/faq', label: 'FAQ' },
      { href: '/size-guide', label: 'Size Guide' },
      { href: '/track-order', label: 'Track Order' },
      { href: '/contact', label: 'Contact Us' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About HALSTEAD' },
      { href: '/contact', label: 'Careers' },
      { href: '/faq', label: 'Shipping & Returns' },
      { href: '/faq', label: 'Sustainability' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper dark:bg-surfaceDark">
      <div className="container max-w-content py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
          <div className="col-span-2 md:col-span-2 pr-4">
            <span className="font-display text-2xl">HALSTEAD</span>
            <p className="mt-4 text-sm text-stone leading-relaxed max-w-xs">
              Heavyweight essentials cut from honest materials. Designed in Chicago, built to outlast
              trend cycles.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" aria-label="Instagram" className="hover:opacity-60 transition-opacity">
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:opacity-60 transition-opacity">
                <Twitter size={18} strokeWidth={1.5} />
              </a>
              <a href="#" aria-label="YouTube" className="hover:opacity-60 transition-opacity">
                <Youtube size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow text-stone mb-4">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-stone hover:text-paper transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h3 className="eyebrow text-stone mb-4">Newsletter</h3>
            <Newsletter variant="footer" />
          </div>
        </div>

        <div className="hairline border-white/10 mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone">
          <p>© {new Date().getFullYear()} HALSTEAD Clothing Co. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
