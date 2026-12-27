/**
 * POST /api/devis — reçoit une demande de devis.
 * Envoi par e-mail (Resend) et/ou enregistrement dans Supabase, selon les variables d'environnement.
 * Répond 200 dès qu'au moins un des deux canaux a réellement accepté la demande.
 */
const LIMITES = { nom: 120, tel: 40, email: 160, type: 60, objet: 200, message: 4000 } as const;
type Demande = Record<keyof typeof LIMITES, string>;

const json = (status: number, body: unknown) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
const ligne = (s: string) => s.replace(/[\r\n]+/g, " ");

async function parEmail(d: Demande, cle: string) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "content-type": "application/json",
      "idempotency-key": cle,
    },
    body: JSON.stringify({
      from: process.env.DEVIS_FROM,
      to: [process.env.DEVIS_TO || "bonjour@itus.sn"],
      ...(d.email ? { reply_to: d.email } : {}),
      subject: ligne(`Demande de devis — ${d.nom} — ${d.objet || d.type}`),
      text: `Nom / Entreprise : ${d.nom}\nTéléphone : ${d.tel}\nEmail : ${d.email || "—"}\nType : ${d.type}\nConcerne : ${d.objet || "—"}\n\n${d.message}`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`Resend ${r.status} ${await r.text()}`);
}

async function dansSupabase(d: Demande, cle: string) {
  const key = process.env.SUPABASE_SECRET_KEY!;
  const base = process.env.SUPABASE_URL!.replace(/\/+$/, "");
  const r = await fetch(`${base}/rest/v1/demandes_devis?on_conflict=cle`, {
    method: "POST",
    headers: {
      apikey: key,
      // Les anciennes clés service_role (JWT) ont aussi besoin de l'en-tête Authorization.
      ...(key.startsWith("eyJ") ? { authorization: `Bearer ${key}` } : {}),
      "content-type": "application/json",
      prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify({ ...d, cle }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`Supabase ${r.status} ${await r.text()}`);
}

export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return json(400, { error: "Requête invalide." });
  }
  if (!b || typeof b !== "object") return json(400, { error: "Requête invalide." });
  if (b.site_web) return json(200, { ok: true }); // robot pris au piège

  const d = {} as Demande;
  for (const k of Object.keys(LIMITES) as (keyof Demande)[]) {
    d[k] = (typeof b[k] === "string" ? (b[k] as string) : "").trim();
    if (d[k].length > LIMITES[k]) return json(400, { error: `Champ trop long : ${k}.` });
  }
  if (!d.nom || !d.tel || !d.message) return json(400, { error: "Nom, téléphone et message sont obligatoires." });
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return json(400, { error: "Adresse e-mail invalide." });
  const cle = typeof b.cle === "string" && /^[\w-]{8,80}$/.test(b.cle) ? b.cle : crypto.randomUUID();

  const canaux: Promise<void>[] = [];
  if (process.env.RESEND_API_KEY && process.env.DEVIS_FROM) canaux.push(parEmail(d, cle));
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY) canaux.push(dansSupabase(d, cle));
  if (!canaux.length) {
    console.error("Aucun canal configuré : définir RESEND_API_KEY + DEVIS_FROM, ou SUPABASE_URL + SUPABASE_SECRET_KEY.");
    return json(503, { error: "Service non configuré." });
  }

  const res = await Promise.allSettled(canaux);
  for (const r of res) if (r.status === "rejected") console.error("devis:", r.reason);
  return res.some(r => r.status === "fulfilled") ? json(200, { ok: true }) : json(502, { error: "Envoi impossible." });
}
