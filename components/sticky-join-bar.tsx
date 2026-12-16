"use client";

import { useEffect, useState } from "react";

export function StickyJoinBar() {
  const [pastHero, setPastHero] = useState(false);
  const [joinVisible, setJoinVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("entrance");
    const join = document.getElementById("join");
    if (!hero || !join) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => setPastHero(!(entry?.isIntersecting ?? true)),
      { threshold: 0.35 },
    );
    const joinObserver = new IntersectionObserver(
      ([entry]) => setJoinVisible(entry?.isIntersecting ?? false),
      { threshold: 0.25 },
    );
    heroObserver.observe(hero);
    joinObserver.observe(join);
    return () => {
      heroObserver.disconnect();
      joinObserver.disconnect();
    };
  }, []);

  if (!pastHero || joinVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-10 border-t border-gold/30 bg-ink/95 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <a
        href="#join"
        className="flex min-h-11 items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-bold uppercase tracking-widest text-ink"
      >
        Join the first drop
      </a>
    </div>
  );
}
