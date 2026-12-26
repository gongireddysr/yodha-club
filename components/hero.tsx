import Image from "next/image";
import { characters } from "@/data/characters";

export function Hero() {
  return (
    <section
      id="entrance"
      className="flex min-h-[92svh] flex-col items-center justify-center px-5 py-8 text-center"
    >
      <Image
        src="/images/yodha-club-logo.webp"
        alt="Yodha Club logo with tilted gada"
        width={1400}
        height={630}
        priority
        className="h-auto w-full max-w-md object-contain mix-blend-screen [mask-image:radial-gradient(ellipse_72%_78%_at_center,black_58%,transparent_98%)] sm:max-w-lg"
      />
      <p className="mt-1 translate-x-7 pl-[0.35em] text-xs font-semibold uppercase tracking-[0.35em] text-gold sm:translate-x-9">
        Chapter 01
      </p>
      <h1 className="sr-only">Yodha Club — Chapter 01: Choose Your Yodha</h1>
      <p className="mt-2 max-w-md font-display text-2xl leading-snug text-cream sm:text-3xl">
        Three warriors enter the modern world.
      </p>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        Ancient stories. Anime energy. Heavyweight tees.
      </p>

      <ul className="mt-6 grid w-full max-w-md grid-cols-3 gap-3" aria-label="Chapter 01 warriors">
        {characters.map((character) => (
          <li key={character.id}>
            <a
              href={`#${character.id}`}
              className="group block min-h-11 rounded-xl border border-gold/30 bg-coal p-2 transition-colors hover:border-gold"
            >
              {character.image ? (
                <Image
                  src={character.image}
                  alt=""
                  width={character.imageWidth}
                  height={character.imageHeight}
                  className="mx-auto h-24 w-full rounded-lg object-cover object-top sm:h-32"
                />
              ) : (
                <span className="flex h-24 items-center justify-center rounded-lg bg-ink font-display text-gold sm:h-32">
                  {character.number}
                </span>
              )}
              <span className="mt-2 block text-[11px] font-semibold uppercase tracking-widest text-gold">
                {character.number}
              </span>
              <span className="block text-sm font-semibold text-cream">
                {character.name}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#krishna"
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-gold px-6 py-3 text-sm font-bold uppercase tracking-widest text-ink transition-colors hover:bg-gold-soft"
      >
        Choose your Yodha
      </a>
      <p className="mt-3 text-xs uppercase tracking-widest text-muted" aria-hidden="true">
        Scroll ↓
      </p>
    </section>
  );
}
