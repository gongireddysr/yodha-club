import type { Metadata } from "next";
import { isAdmin } from "@/lib/admin/auth";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = {
  title: "Yodha Club Admin",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

type Row = {
  signup_id: string;
  display_name: string;
  preferred_contact: string | null;
  instagram_username: string | null;
  email: string | null;
  whatsapp_number: string | null;
  character_id: string;
  size: string;
  status: string;
  created_at: string;
};

function contact(row: Row) {
  if (row.preferred_contact === "whatsapp") return row.whatsapp_number ?? "";
  if (row.preferred_contact === "email") return row.email ?? "";
  return row.instagram_username ? `@${row.instagram_username}` : "";
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; q?: string; yodha?: string; size?: string; status?: string }>;
}) {
  const params = await searchParams;
  if (!(await isAdmin())) {
    return (
      <main className="flex min-h-svh items-center justify-center px-5 py-10">
        <form action="/api/admin/login" method="post" className="w-full max-w-sm rounded-3xl border border-gold/30 bg-black/70 p-6">
          <h1 className="text-center text-2xl font-black uppercase tracking-wide text-cream">Yodha Admin</h1>
          <p className="mt-2 text-center text-sm text-muted">Admin only</p>
          {params.error ? <p className="mt-4 rounded-xl bg-red-950 px-4 py-3 text-sm text-red-200">Wrong username or password.</p> : null}
          <label className="mt-5 block text-sm text-cream">Username
            <input name="username" required autoComplete="username" className="mt-2 w-full rounded-xl border border-gold/30 bg-ink px-4 py-3 text-cream" />
          </label>
          <label className="mt-4 block text-sm text-cream">Password
            <input name="password" type="password" required autoComplete="current-password" className="mt-2 w-full rounded-xl border border-gold/30 bg-ink px-4 py-3 text-cream" />
          </label>
          <button className="mt-6 w-full rounded-full bg-gold px-6 py-3 font-bold uppercase tracking-widest text-ink">Login</button>
        </form>
      </main>
    );
  }

  const supabase = getSupabaseAdminClient();
  let rows: Row[] = [];
  let loadError = "";
  if (!supabase) loadError = "Admin database key is not set in Vercel yet.";
  else {
    const { data, error } = await supabase
      .from("admin_interest_requests")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) loadError = error.message;
    else rows = (data ?? []) as Row[];
  }

  const q = (params.q ?? "").toLowerCase();
  const filtered = rows.filter((r) =>
    (!q || [r.display_name, contact(r), r.character_id].join(" ").toLowerCase().includes(q)) &&
    (!params.yodha || r.character_id === params.yodha) &&
    (!params.size || r.size === params.size) &&
    (!params.status || r.status === params.status),
  );

  return (
    <main className="mx-auto min-h-svh w-full max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Yodha Club</p>
          <h1 className="mt-1 text-3xl font-black uppercase text-cream">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted">{filtered.length} requests</p>
        </div>
        <div className="flex gap-3">
          <a href="/api/admin/export" className="rounded-full border border-gold/40 px-5 py-3 text-sm font-bold uppercase tracking-widest text-gold">Export CSV</a>
          <form action="/api/admin/logout" method="post">
            <button className="rounded-full bg-gold px-5 py-3 text-sm font-bold uppercase tracking-widest text-ink">Logout</button>
          </form>
        </div>
      </div>

      <form className="mt-6 grid gap-3 rounded-3xl border border-gold/20 bg-black/60 p-4 sm:grid-cols-5">
        <input name="q" defaultValue={params.q ?? ""} placeholder="Search name/contact" className="rounded-xl border border-gold/30 bg-ink px-4 py-3 text-cream sm:col-span-2" />
        <select name="yodha" defaultValue={params.yodha ?? ""} className="rounded-xl border border-gold/30 bg-ink px-4 py-3 text-cream">
          <option value="">All Yodhas</option><option value="krishna">Krishna</option><option value="drona">Drona</option><option value="narada">Narada</option>
        </select>
        <select name="size" defaultValue={params.size ?? ""} className="rounded-xl border border-gold/30 bg-ink px-4 py-3 text-cream">
          <option value="">All sizes</option>{["S","M","L","XL","XXL"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <select name="status" defaultValue={params.status ?? ""} className="rounded-xl border border-gold/30 bg-ink px-4 py-3 text-cream">
          <option value="">All status</option>{["new","contacted","converted","closed"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="rounded-full bg-gold px-5 py-3 font-bold uppercase tracking-widest text-ink sm:col-span-5">Filter</button>
      </form>

      {loadError ? <p className="mt-6 rounded-2xl bg-red-950 px-5 py-4 text-red-200">{loadError}</p> : null}

      <div className="mt-6 space-y-3">
        {filtered.map((row) => (
          <article key={row.signup_id} className="rounded-3xl border border-gold/20 bg-black/60 p-5">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-cream">{row.display_name}</h2>
                <p className="mt-1 text-sm text-muted">{row.preferred_contact}: {contact(row)}</p>
              </div>
              <p className="text-sm uppercase tracking-widest text-gold">{row.character_id} · {row.size}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted">{new Date(row.created_at).toLocaleString()}</p>
              <form action="/api/admin/status" method="post" className="flex gap-2">
                <input type="hidden" name="signup_id" value={row.signup_id} />
                <select name="status" defaultValue={row.status} className="rounded-xl border border-gold/30 bg-ink px-3 py-2 text-cream">
                  {["new","contacted","converted","closed"].map((s) => <option key={s}>{s}</option>)}
                </select>
                <button className="rounded-full border border-gold/40 px-4 py-2 text-sm font-bold uppercase text-gold">Save</button>
              </form>
            </div>
          </article>
        ))}
        {!loadError && filtered.length === 0 ? <p className="rounded-3xl border border-gold/20 bg-black/60 p-6 text-center text-muted">No requests yet.</p> : null}
      </div>
    </main>
  );
}
