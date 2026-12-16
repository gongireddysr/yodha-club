import Image from "next/image";
import type { AccentToken, Character } from "@/data/characters";

const accentClasses: Record<AccentToken, { text: string; border: string; panel: string }> = {
  teal: { text: "text-teal", border: "border-teal/60", panel: "bg-teal/10" },
  ember: { text: "text-ember", border: "border-ember/60", panel: "bg-ember/10" },
  saffron: { text: "text-saffron", border: "border-saffron/60", panel: "bg-saffron/10" },
};

export function CharacterSection({ character }: { character: Character }) {
  const accent = accentClasses[character.accent];

  return (
    <section
      id={character.id}
      className="flex min-h-svh snap-start items-center px-5 py-10"
      aria-labelledby={`${character.id}-heading`}
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-6 md:grid-cols-2">
        <div
          className={`relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl border ${accent.border} bg-ink`}
        >
          {character.image ? (
            <Image
              src={character.image}
              alt={character.imageAlt}
              width={character.imageWidth}
              height={character.imageHeight}
              sizes="(max-width: 768px) 90vw, 400px"
              className="h-[44svh] w-full object-contain md:h-[70svh]"
            />
          ) : (
            <div className="flex h-[44svh] flex-col items-center justify-center gap-2 md:h-[70svh]">
              <span className="font-display text-6xl text-gold">{character.number}</span>
              <span className="text-sm uppercase tracking-widest text-muted">
                {character.name} preview coming soon
              </span>
            </div>
          )}
        </div>

        <div className="mx-auto w-full max-w-sm text-center md:text-left">
          <p className={`text-xs font-semibold uppercase tracking-[0.35em] ${accent.text}`}>
            {character.number} · {character.role}
          </p>
          <h2
            id={`${character.id}-heading`}
            className="mt-2 font-display text-4xl uppercase tracking-wide text-cream sm:text-6xl"
          >
            {character.name}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-cream/90">{character.trait}</p>

          <dl className="mt-4 grid grid-cols-3 gap-3 text-center md:text-left">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-muted">Symbol</dt>
              <dd className="mt-1 text-sm font-semibold text-cream">{character.symbol}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-muted">Vibe</dt>
              <dd className="mt-1 text-sm font-semibold text-cream">{character.vibe}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-muted">Tee</dt>
              <dd className="mt-1 text-sm font-semibold text-cream">{character.tee}</dd>
            </div>
          </dl>

          <a
            href={`#join?yodha=${character.id}`}
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-gold px-6 py-3 text-sm font-bold uppercase tracking-widest text-ink transition-colors hover:bg-gold-soft"
          >
            I want {character.name}
          </a>
        </div>
      </div>
    </section>
  );
}
