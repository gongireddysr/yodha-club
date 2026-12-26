import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  if (!(await isAdmin())) return new NextResponse("Unauthorized", { status: 401 });
  const supabase = getSupabaseAdminClient();
  if (!supabase) return new NextResponse("Not configured", { status: 503 });
  const { data } = await supabase.from("admin_interest_requests").select("*").order("created_at", { ascending: false });
  const rows = data ?? [];
  const cols = ["display_name","preferred_contact","instagram_username","email","whatsapp_number","character_id","size","status","created_at"];
  const esc = (v: unknown) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => esc((r as Record<string, unknown>)[c])).join(","))].join("\n");
  return new NextResponse(csv, { headers: { "Content-Type": "text/csv", "Content-Disposition": "attachment; filename=yodha-requests.csv" } });
}
