"use client";

import { useEffect, useState } from "react";
import { characters, isCharacterId, type CharacterId } from "@/data/characters";

const sizes = ["S", "M", "L", "XL"] as const;

function characterFromHash(): CharacterId | null {
  const match = window.location.hash.match(/^#join\?yodha=([a-z]+)$/);
  const value = match?.[1] ?? null;
  return isCharacterId(value) ? value : null;
}

export function JoinForm() {
  const [selected, setSelected] = useState<CharacterId>("krishna");

  useEffect(() => {
    const applyHash = () => {
      const fromHash = characterFromHash();
      if (fromHash) {
        setSelected(fromHash);
        document.getElementById("join")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const inputClass =
    "min-h-11 w-full rounded-lg border border-gold/30 bg-coal px-4 py-3 text-base text-cream placeholder:text-muted/70";

  return (
    <section
      id="join"
      className="flex min-h-svh snap-start items-center px-5 py-14 pb-28 md:pb-14"
      aria-labelledby="join-heading"
    >
      <div className="mx-auto w-full max-w-md">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-gold">
          First drop
        </p>
        <h2
          id="join-heading"
          className="mt-2 text-center font-display text-4xl uppercase tracking-wide text-cream sm:text-5xl"
        >
          Join the club list
        </h2>
        <p className="mt-3 text-center text-sm leading-relaxed text-muted">
          Pick your Yodha. When the first drop opens, the club list hears first.
        </p>

        <form className="mt-8 space-y-4" aria-describedby="join-status">
          <div>
            <label htmlFor="join-yodha" className="mb-1 block text-sm font-semibold text-cream">
              Your Yodha
            </label>
            <select
              id="join-yodha"
              name="yodha"
              value={selected}
              onChange={(event) => {
                const value = event.target.value;
                if (isCharacterId(value)) setSelected(value);
              }}
              className={inputClass}
            >
              {characters.map((character) => (
                <option key={character.id} value={character.id}>
                  {character.number} — {character.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="join-name" className="mb-1 block text-sm font-semibold text-cream">
              Your name
            </label>
            <input
              id="join-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="join-contact" className="mb-1 block text-sm font-semibold text-cream">
              Instagram / phone
            </label>
            <input
              id="join-contact"
              name="contact"
              type="text"
              autoComplete="tel"
              placeholder="@yourhandle or phone"
              className={inputClass}
            />
          </div>

          <fieldset>
            <legend className="mb-1 text-sm font-semibold text-cream">Size</legend>
            <div className="grid grid-cols-4 gap-2">
              {sizes.map((size) => (
                <label
                  key={size}
                  className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-gold/30 bg-coal px-2 py-3 text-sm font-semibold text-cream has-[:checked]:border-gold has-[:checked]:bg-gold has-[:checked]:text-ink"
                >
                  <input type="radio" name="size" value={size} className="sr-only" />
                  {size}
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            disabled
            className="min-h-11 w-full cursor-not-allowed rounded-full bg-gold/40 px-6 py-3 text-sm font-bold uppercase tracking-widest text-ink/70"
          >
            Join the first drop — opening soon
          </button>
          <p id="join-status" className="text-center text-sm text-muted" role="status">
            Preview only: this form is not saving yet. Nothing you type here is stored or sent.
          </p>
          <p className="text-center text-xs leading-relaxed text-muted/80">
            When the list opens, we collect only name, contact, Yodha and size — used only to
            message you about the first drop.
          </p>
        </form>

        <footer className="mt-10 border-t border-gold/20 pt-5 text-center">
          <p className="font-display text-lg uppercase tracking-widest text-gold">Yodha Club</p>
          <p className="mt-1 text-xs uppercase tracking-widest text-muted">
            Chapter 01 · Choose your Yodha
          </p>
        </footer>
      </div>
    </section>
  );
}
