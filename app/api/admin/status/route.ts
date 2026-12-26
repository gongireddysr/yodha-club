import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

const allowed = new Set(["new", "contacted", "converted", "closed"]);

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.redirect(new URL("/admin", request.url), 303);
  const form = await request.formData();
  const id = String(form.get("signup_id") ?? "");
  const status = String(form.get("status") ?? "");
  const supabase = getSupabaseAdminClient();
  if (supabase && id && allowed.has(status)) {
    await supabase.from("interest_signups").update({ status }).eq("id", id);
  }
  return NextResponse.redirect(new URL("/admin", request.url), 303);
}
