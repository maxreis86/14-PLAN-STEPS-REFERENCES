import { useEffect, useState } from 'react';

export function MobileRsvpBar() {
  const [inside, setInside] = useState(false);

  useEffect(() => {
    const target = document.getElementById('confirmar-presenca');
    if (!target || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInside(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );
    obs.observe(target);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      className={[
        'md:hidden fixed left-0 right-0 bottom-0 z-40 px-4 pb-4 pt-2 transition-all duration-[var(--dur-base)] ease-editorial',
        inside ? 'translate-y-full pointer-events-none opacity-0' : 'translate-y-0 opacity-100',
      ].join(' ')}
      style={{
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      aria-hidden={inside}
    >
      <a
        href="#confirmar-presenca"
        className="w-full inline-flex items-center justify-center rounded-full bg-ink text-paper px-5 py-3.5 text-base font-medium shadow-card"
      >
        Confirmar Presença
      </a>
    </div>
  );
}
