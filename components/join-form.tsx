"use client";

import { useEffect, useState } from "react";
import { characters, isCharacterId, type CharacterId } from "@/data/characters";

const sizes = ["S", "M", "L", "XL", "XXL"] as const;
const contactTypes = [
  { value: "whatsapp", label: "WhatsApp number", placeholder: "+91 98765 43210" },
  { value: "instagram", label: "Instagram username", placeholder: "@yourhandle" },
  { value: "email", label: "Email", placeholder: "you@example.com" },
] as const;

function characterFromHash(): CharacterId | null {
  const match = window.location.hash.match(/^#join\?yodha=([a-z]+)$/);
  const value = match?.[1] ?? null;
  return isCharacterId(value) ? value : null;
}

export function JoinForm() {
  const [selected, setSelected] = useState<CharacterId>("krishna");
  const [contactType, setContactType] = useState<(typeof contactTypes)[number]["value"]>("whatsapp");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");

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
      className="flex items-center px-5 py-10 pb-24 md:py-12"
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

        <form
          className="mt-6 space-y-4"
          aria-describedby="join-status"
          onSubmit={async (event) => {
            event.preventDefault();
            setStatus("saving");
            setMessage("");
            const formElement = event.currentTarget;
            const form = new FormData(formElement);
            try {
              const response = await fetch("/api/join", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: form.get("name"),
                  contactType,
                  contactValue: form.get("contact"),
                  characterId: selected,
                  size: form.get("size"),
                  company: form.get("company"),
                }),
              });
              const result = (await response.json()) as { error?: string };
              if (!response.ok) throw new Error(result.error || "Could not save. Please try again.");
              setStatus("saved");
              setMessage("You are in. We will contact you for the first drop.");
              formElement.reset();
            } catch (error) {
              setStatus("error");
              setMessage(error instanceof Error ? error.message : "Could not save. Please try again.");
            }
          }}
        >
          <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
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
              required
              maxLength={80}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="join-contact-type" className="mb-1 block text-sm font-semibold text-cream">
              Contact me on
            </label>
            <select
              id="join-contact-type"
              value={contactType}
              onChange={(event) => setContactType(event.target.value as typeof contactType)}
              className={inputClass}
            >
              {contactTypes.map((type) => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="join-contact" className="mb-1 block text-sm font-semibold text-cream">
              {contactTypes.find((type) => type.value === contactType)?.label}
            </label>
            <input
              id="join-contact"
              name="contact"
              type={contactType === "email" ? "email" : contactType === "whatsapp" ? "tel" : "text"}
              autoComplete={contactType === "email" ? "email" : contactType === "whatsapp" ? "tel" : "username"}
              placeholder={contactTypes.find((type) => type.value === contactType)?.placeholder}
              required
              maxLength={120}
              className={inputClass}
            />
          </div>

          <fieldset>
            <legend className="mb-1 text-sm font-semibold text-cream">Size</legend>
            <div className="grid grid-cols-5 gap-2">
              {sizes.map((size) => (
                <label
                  key={size}
                  className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-gold/30 bg-coal px-2 py-3 text-sm font-semibold text-cream has-[:checked]:border-gold has-[:checked]:bg-gold has-[:checked]:text-ink"
                >
                  <input type="radio" name="size" value={size} required className="sr-only" />
                  {size}
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            disabled={status === "saving" || status === "saved"}
            className="min-h-11 w-full rounded-full bg-gold px-6 py-3 text-sm font-bold uppercase tracking-widest text-ink disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "saving" ? "Saving..." : status === "saved" ? "You are in" : "Join the first drop"}
          </button>
          <p id="join-status" className="text-center text-sm text-muted" role="status">
            {message}
          </p>
          <p className="text-center text-xs leading-relaxed text-muted/80">
            We collect only name, contact, Yodha and size — used only to message you about
            the first drop.
          </p>
        </form>

        <footer className="mt-8 border-t border-gold/20 pt-4 text-center">
          <p className="font-display text-lg uppercase tracking-widest text-gold">Yodha Club</p>
          <p className="mt-1 text-xs uppercase tracking-widest text-muted">
            Chapter 01 · Choose your Yodha
          </p>
        </footer>
      </div>
    </section>
  );
}
