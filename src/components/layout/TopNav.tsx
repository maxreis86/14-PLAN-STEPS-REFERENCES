import { useEffect, useState } from 'react';
import { navItems, couple } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(navItems.map((n) => n.anchor));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ease-editorial',
        scrolled || menuOpen ? 'bg-paper/95 backdrop-blur shadow-[0_1px_0_rgba(24,20,16,0.06)]' : 'bg-transparent',
      ].join(' ')}
      style={{ height: 'var(--nav-h)' }}
    >
      <div className="max-w-editorial mx-auto h-full flex items-center justify-between px-5 md:px-10">
        <a
          href="#inicio"
          className="font-display text-[1.15rem] md:text-[1.35rem] tracking-tight"
          aria-label="Ir para o início — Brida e Max"
        >
          {couple.visibleName}
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = active === item.anchor;
            if (item.primary) {
              return (
                <a
                  key={item.anchor}
                  href={item.anchor}
                  className="inline-flex items-center justify-center rounded-full bg-ink text-paper px-5 py-2.5 text-sm font-medium tracking-wide transition-transform duration-[var(--dur-fast)] ease-editorial hover:translate-y-[-1px]"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <a
                key={item.anchor}
                href={item.anchor}
                aria-current={isActive ? 'true' : undefined}
                className={[
                  'text-sm tracking-wide transition-colors duration-[var(--dur-fast)] ease-editorial',
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
                ].join(' ')}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-ink/15"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-sheet"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block w-5 h-[10px]">
            <span
              className={[
                'absolute left-0 right-0 h-[1.5px] bg-ink transition-transform duration-[var(--dur-fast)] ease-editorial',
                menuOpen ? 'top-1/2 rotate-45 -translate-y-1/2' : 'top-0',
              ].join(' ')}
            />
            <span
              className={[
                'absolute left-0 right-0 h-[1.5px] bg-ink transition-transform duration-[var(--dur-fast)] ease-editorial',
                menuOpen ? 'top-1/2 -rotate-45 -translate-y-1/2' : 'bottom-0',
              ].join(' ')}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={[
          'md:hidden fixed left-0 right-0 bg-paper border-t border-ink/10 overflow-hidden transition-[max-height] duration-[var(--dur-base)] ease-editorial',
          menuOpen ? 'max-h-[80vh]' : 'max-h-0',
        ].join(' ')}
        style={{ top: 'var(--nav-h)' }}
      >
        <ul className="flex flex-col divide-y divide-ink/10">
          {navItems.map((item) => {
            if (item.primary) {
              return (
                <li key={item.anchor} className="p-5">
                  <a
                    href={item.anchor}
                    onClick={() => setMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center rounded-full bg-ink text-paper px-5 py-3 text-base font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              );
            }
            return (
              <li key={item.anchor}>
                <a
                  href={item.anchor}
                  onClick={() => setMenuOpen(false)}
                  className="block px-5 py-4 text-lg font-display"
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
