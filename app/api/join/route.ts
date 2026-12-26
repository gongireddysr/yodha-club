import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase/client";
import { isCharacterId } from "@/data/characters";

const contactTypes = ["instagram", "email", "whatsapp"] as const;
const sizes = ["S", "M", "L", "XL", "XXL"] as const;

type ContactType = (typeof contactTypes)[number];
type Size = (typeof sizes)[number];

function isContactType(value: unknown): value is ContactType {
  return typeof value === "string" && contactTypes.includes(value as ContactType);
}

function isSize(value: unknown): value is Size {
  return typeof value === "string" && sizes.includes(value as Size);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contactType = body.contactType;
  const contactValue =
    typeof body.contactValue === "string" ? body.contactValue.trim() : "";
  const characterId = typeof body.characterId === "string" ? body.characterId : null;
  const size = body.size;

  if (name.length < 1 || name.length > 80) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!isContactType(contactType) || contactValue.length < 3 || contactValue.length > 120) {
    return NextResponse.json(
      { error: "Please enter a valid Instagram, email, or WhatsApp number." },
      { status: 400 },
    );
  }
  if (!isCharacterId(characterId)) {
    return NextResponse.json({ error: "Please choose your Yodha." }, { status: 400 });
  }
  if (!isSize(size)) {
    return NextResponse.json({ error: "Please choose a size." }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Join list is not connected yet. Please try again later." },
      { status: 503 },
    );
  }

  const { error } = await supabase.rpc("submit_interest_signup", {
    p_display_name: name,
    p_contact_type: contactType,
    p_contact_value: contactValue,
    p_character_id: characterId,
    p_size: size,
    p_source: "website_join_form",
  });

  if (error) {
    return NextResponse.json(
      { error: "Could not save your details. Please check contact and try again." },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true });
}
