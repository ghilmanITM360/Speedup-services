import { useEffect, useId, useMemo, useState, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';
import LucideIcon from './LucideIcon';
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_INFO } from '../constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const navRef = useRef<HTMLElement>(null);

  // Handle scroll state for styling
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Handle mobile menu behavior (scroll lock, escape key, outside click, resize)
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }

      // Basic focus trap
      if (event.key === 'Tab' && navRef.current) {
        const focusableElements = navRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (event.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            event.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            event.preventDefault();
          }
        }
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    // Scroll lock with layout shift prevention
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  const navShellClassName = useMemo(
    () =>
      [
        'max-w-7xl mx-auto rounded-[2rem] border backdrop-blur-xl transition-all duration-300',
        scrolled
          ? 'bg-white/88 border-black/5 shadow-[0_18px_60px_rgba(0,0,0,0.10)]'
          : 'bg-white/78 border-white/40 shadow-[0_10px_30px_rgba(0,0,0,0.06)]',
      ].join(' '),
    [scrolled],
  );

  const handleNavClick = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <nav 
      ref={navRef}
      className="fixed top-5 left-0 right-0 z-50 px-4 sm:px-6" 
      aria-label="Primary Navigation"
    >
      <motion.div
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={navShellClassName}
      >
        <div className="flex items-center justify-between px-5 py-3 md:px-8 md:py-3.5">
          <a
            href="#home"
            className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green/40"
            aria-label="Speedup Services - Go to homepage"
            onClick={handleNavClick}
          >
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8" role="list">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative text-sm font-semibold tracking-[0.01em] text-gray-700 transition-colors hover:text-primary-green focus-visible:outline-none focus-visible:text-primary-green"
                role="listitem"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary-green transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.label}`}
                  className="rounded-full p-2 text-gray-600 transition-all hover:bg-primary-green/8 hover:text-primary-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green/40"
                >
                  <LucideIcon name={social.icon} size={18} />
                </a>
              ))}
            </div>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary-green text-white rounded-full text-sm font-bold hover:bg-primary-charcoal transition-all duration-300 shadow-lg shadow-primary-green/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-charcoal/40"
            >
              <Phone size={16} aria-hidden="true" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden rounded-full p-2 text-gray-700 transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green/40"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls={menuId}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={menuId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-black/5 bg-white/96 md:hidden"
            >
              <div className="px-6 py-6">
                <div className="space-y-1" role="list">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={handleNavClick}
                      className="block rounded-2xl px-3 py-3 text-lg font-bold text-gray-800 transition-colors hover:bg-primary-green/6 hover:text-primary-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green/40"
                      role="listitem"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-black/5 pt-5">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow us on ${social.label}`}
                      className="rounded-full p-2 text-gray-600 transition-all hover:bg-primary-green/8 hover:text-primary-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green/40"
                    >
                      <LucideIcon name={social.icon} size={20} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </nav>
  );
}
