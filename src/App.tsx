import { useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Clock3, GraduationCap, Headset, Instagram,
  Facebook, Mail, MapPin, Phone, Search, ShoppingBag, Smartphone, Wrench,
  Globe, Music2, Send, AlertCircle, Users,
  MessageCircle,
} from "lucide-react";
import heroImg from "./assets/photos/hero.webp";
import formationImg from "./assets/photos/formation.webp";
import equipeImg from "./assets/photos/equipe.webp";
import devisImg from "./assets/photos/devis.webp";
import contactImg from "./assets/photos/contact.webp";
import logoImg from "./assets/logo.webp";
import logoSombre from "./assets/logo-sombre.webp";
import logoComplet from "./assets/logo-complet-sombre.webp";
import { CATALOGUE, CATEGORIES, COORD, SERVICES } from "./data";
import WhatsApp, { lienWhatsApp } from "./WhatsApp";

/** Logo officiel i'tus détouré. `sombre` : version à texte blanc pour les fonds marine. */
function Logo({ sombre = false, className = "" }: { sombre?: boolean; className?: string }) {
  return (
    <img src={sombre ? logoSombre : logoImg} width={480} height={158} className={`w-auto shrink-0 ${className}`}
      alt="i'tus — Inter-Technologie Unified Service" />
  );
}

const fmt = (n: number) => n.toLocaleString("fr-FR") + " FCFA";

const NAV = [
  ["Accueil", "#accueil"], ["À propos", "#a-propos"], ["Prestations", "#prestations"],
  ["Interventions", "#interventions"], ["Formation", "#formation"], ["Boutique", "#boutique"],
  ["Contact", "#contact"],
] as const;

const FORM_VIDE = { nom: "", tel: "", email: "", type: "Prestation NTIC", objet: "", message: "" };

export default function App() {
  const [serviceSel, setServiceSel] = useState(0);
  const [cat, setCat] = useState<string>("Toutes");
  const [q, setQ] = useState("");
  const [form, setForm] = useState(FORM_VIDE);
  const [envoi, setEnvoi] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [errMsg, setErrMsg] = useState("");
  const [secours, setSecours] = useState(false);
  const [piege, setPiege] = useState("");
  const idemRef = useRef<string>("");

  const produitsFiltres = useMemo(() => CATALOGUE.filter(p =>
    (cat === "Toutes" || p.cat === cat) &&
    (q.trim() === "" || (p.nom + " " + p.desc + " " + p.cat).toLowerCase().includes(q.trim().toLowerCase()))
  ), [cat, q]);

  const demanderDevis = (objet: string, type: string) => {
    setForm(f => ({ ...f, objet, type }));
    setEnvoi("idle");
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const soumettre = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.nom.trim() || !form.tel.trim() || !form.message.trim()) {
      setEnvoi("err"); setErrMsg("Merci de remplir le nom, le téléphone et le message."); setSecours(false); return;
    }
    if (!idemRef.current) idemRef.current = `devis-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setEnvoi("busy"); setErrMsg(""); setSecours(false);
    try {
      const r = await fetch("/api/devis", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, site_web: piege, cle: idemRef.current }),
      });
      if (!r.ok) throw new Error(`Erreur ${r.status}`);
      idemRef.current = "";
      setEnvoi("ok");
      setForm(FORM_VIDE);
    } catch {
      setEnvoi("err");
      setErrMsg(`L'envoi n'a pas abouti. Réessayez, appelez le ${COORD.mob}, ou`);
      setSecours(true);
    }
  };

  /** Si le serveur ne répond pas : même demande, pré-remplie dans la messagerie du visiteur. */
  const mailtoSecours = `mailto:${COORD.email}?subject=${encodeURIComponent(`Demande de devis — ${form.objet || form.type}`)}&body=${encodeURIComponent(
    `Nom / Entreprise : ${form.nom}\nTéléphone : ${form.tel}\nEmail : ${form.email}\nType : ${form.type}\nConcerne : ${form.objet}\n\n${form.message}`,
  )}`;

  const champ = "w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-[15px] text-[var(--ink)] placeholder:text-slate-400";
  const svc = SERVICES[serviceSel];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--surface)]" style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>
      <header className="sticky z-40 border-b border-[var(--line)] bg-white/95 backdrop-blur" style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <a href="#accueil" aria-label="i'tus — Accueil" className="flex items-center gap-3">
            <Logo className="h-[46px] sm:h-[54px]" />
            <span className="hidden text-[11px] font-semibold uppercase leading-snug tracking-wider text-[var(--muted)] border-l border-[var(--line)] pl-3 md:block">Inter-Technologie<br />Unified Service</span>
          </a>
          <nav className="sans-barre order-3 -mx-4 flex w-[calc(100%+2rem)] gap-1 overflow-x-auto px-3 sm:mx-0 sm:w-full sm:px-0 lg:order-2 lg:w-auto lg:flex-1 lg:justify-center" aria-label="Navigation principale">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-medium text-[var(--ink2)] hover:bg-[var(--surface)] hover:text-[var(--primary)]">{label}</a>
            ))}
          </nav>
          <a href="#contact" className="order-2 ml-auto inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-[14px] font-semibold text-white hover:brightness-110 lg:order-3 lg:ml-0">
            Devis gratuit <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="accueil" className="relative overflow-hidden bg-[var(--ink)] text-white">
        {/* Recadrée sur l'équipe, à droite : le logo intégré à l'image d'origine reste hors cadre (logo en en-tête/pied de page uniquement). */}
        <img fetchPriority="high" src={heroImg} alt="Équipe i'tus — prestations de services IT" className="absolute inset-0 h-full w-full origin-[85%_42%] scale-[1.15] object-cover object-[78%_center] opacity-50 md:scale-[1.6] lg:scale-[2.2]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07182e] via-[#07182e]/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">i'tus — Inter-Technologie Unified Service</p>
          <h1 className="font-display mt-4 max-w-3xl text-[clamp(2rem,6vw,3.8rem)] font-bold leading-[1.05]">
            Prestations de Services IT, de l'infrastructure au support quotidien.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate-200">
            Réseau &amp; systèmes, cybersécurité, vidéosurveillance, téléphonie VoIP, cloud &amp; sauvegarde,
            développement, bureautique et formation : un seul interlocuteur pour équiper, sécuriser et faire évoluer
            votre système d'information.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#prestations" className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white hover:brightness-110">Découvrir nos prestations <ArrowRight size={18} /></a>
            <a href="#boutique" className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white/10"><ShoppingBag size={18} /> Voir la boutique</a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2 text-[13px] font-medium">
            {SERVICES.map(s => (
              <li key={s.titre}><a href="#prestations" onClick={() => setServiceSel(SERVICES.indexOf(s))} className="inline-block rounded-full bg-white/10 px-3 py-1.5 backdrop-blur hover:bg-white/25">{s.titre}</a></li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      {/* À PROPOS / ÉQUIPE */}
      <section id="a-propos" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <img loading="lazy" decoding="async" src={equipeImg} alt="L'équipe i'tus en réunion de travail" className="aspect-[4/3] w-full rounded-3xl object-cover object-[72%_center]" />
          <div>
            <h2 className="font-display text-[clamp(1.7rem,4vw,2.6rem)] font-bold">À propos de l'équipe</h2>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              i'tus — Inter-Technologie Unified Service — réunit techniciens, ingénieurs réseau et
              formateurs autour d'un même objectif : équiper, sécuriser et faire évoluer le système
              d'information des entreprises, écoles, cliniques et administrations, avec un seul
              interlocuteur du devis à la maintenance.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                ["Un seul interlocuteur", "Réseau, sécurité, téléphonie, cloud, boutique et formation, sans multiplier les prestataires."],
                ["Sur le terrain", `Interventions à Dakar et environs, depuis nos locaux : ${COORD.adresse}.`],
                ["Devis clair, suivi réel", "Proposition détaillée avant travaux, rapport d'intervention et support après mise en service."],
              ].map(([t, d]) => (
                <li key={t} className="flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-white p-4">
                  <Users className="mt-0.5 shrink-0 text-[var(--accent)]" size={22} />
                  <span><strong className="font-display">{t}</strong><span className="block text-[14.5px] text-[var(--muted)]">{d}</span></span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white hover:brightness-110">Nous contacter <ArrowRight size={18} /></a>
              <a href={`tel:+221${COORD.mob.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-6 py-3 font-semibold text-[var(--ink)] hover:border-[var(--primary)]"><Smartphone size={18} className="text-[var(--primary)]" />{COORD.mob}</a>
            </div>
          </div>
        </div>
      </section>

      {/* PRESTATIONS */}
      <section id="prestations" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="font-display text-[clamp(1.7rem,4vw,2.6rem)] font-bold">Prestations NTIC</h2>
        <p className="mt-2 max-w-2xl text-[var(--muted)]">Neuf pôles d'expertise, du câblage de vos locaux au cloud et à la formation de vos équipes. Sélectionnez une prestation pour en voir le détail.</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="group" aria-label="Choisir une prestation">
          {SERVICES.map((s, i) => (
            <button key={s.titre} onClick={() => setServiceSel(i)} aria-pressed={i === serviceSel}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${i === serviceSel ? "border-[var(--primary)] bg-[var(--ink)] text-white ring-2 ring-[var(--primary)]/30" : "border-[var(--line)] bg-white hover:border-[var(--primary)]/50"}`}>
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${i === serviceSel ? "bg-white/15 text-[var(--cyan)]" : "bg-[var(--primary)]/10 text-[var(--primary)]"}`}><s.Icon size={22} /></span>
              <span className="font-display flex-1 text-[15.5px] font-semibold leading-snug">{s.titre}</span>
              <ChevronDown size={18} className={`shrink-0 transition ${i === serviceSel ? "rotate-180 text-[var(--cyan)]" : "text-[var(--primary)]"}`} />
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl bg-[var(--ink)] text-white" aria-live="polite">
          <div className="grid lg:grid-cols-2">
            <img key={svc.titre} src={svc.img} alt={svc.alt}
              className={`aspect-[16/10] h-full w-full lg:aspect-auto lg:min-h-[380px] ${svc.contain ? "bg-white object-contain p-4" : "object-cover object-[72%_center]"}`} />
            <div className="p-6 sm:p-8">
              <h3 className="font-display flex items-center gap-3 text-[clamp(1.3rem,3vw,1.9rem)] font-bold"><svc.Icon className="shrink-0 text-[var(--cyan)]" size={30} />{svc.titre}</h3>
              <p className="mt-3 leading-relaxed text-slate-200">{svc.desc}</p>
              <ul className="mt-4 space-y-2">
                {svc.points.map(pt => (
                  <li key={pt} className="flex items-start gap-2 text-[15px]"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--cyan)]" />{pt}</li>
                ))}
              </ul>
              <button onClick={() => demanderDevis(svc.titre, "Prestation NTIC")} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white hover:brightness-110">
                Demander un devis <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* INTERVENTIONS */}
      <section id="interventions" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_420px]">
            <div>
              <h2 className="font-display text-[clamp(1.7rem,4vw,2.6rem)] font-bold">Interventions</h2>
              <p className="mt-2 max-w-2xl text-[var(--muted)]">Un incident, un déploiement, un chantier réseau : voici comment nous intervenons, de l'appel à la remise en service.</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">Support et demande de devis sont pris en charge par la même équipe : vous décrivez le besoin, nous qualifions l'urgence et nous vous répondons avec une proposition claire.</p>
            </div>
            <img loading="lazy" decoding="async" src={contactImg} alt="Support et assistance i'tus par téléphone" className="aspect-[4/3] w-full rounded-3xl object-cover object-[85%_center]" />
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["1. Diagnostic", "Écoute, prise en main à distance ou visite sur site pour qualifier le besoin et l'urgence."],
              ["2. Devis clair", "Proposition détaillée : matériel, main-d'œuvre et délais, sans coût caché."],
              ["3. Réalisation", "Installation, configuration et tests par nos techniciens, dans le respect de vos horaires."],
              ["4. Suivi", "Rapport d'intervention, garantie sur nos prestations et support après mise en service."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h3 className="font-display text-[17px] font-semibold text-[var(--primary)]">{t}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { Icon: Wrench, t: "Dépannage sur site", d: "Postes, serveurs, imprimantes, réseau, caméras : déplacement à Dakar et environs sur rendez-vous." },
              { Icon: Headset, t: "Assistance à distance", d: "Prise en main sécurisée pour résoudre vite les incidents logiciels et accompagner vos utilisateurs." },
              { Icon: Clock3, t: "Contrat de maintenance", d: "Visites préventives planifiées, parc inventorié et priorité d'intervention pour vos équipes." },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="flex gap-4 rounded-2xl border border-[var(--line)] p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]"><Icon size={24} /></span>
                <div><h3 className="font-display font-semibold">{t}</h3><p className="mt-1 text-[14.5px] leading-relaxed text-[var(--muted)]">{d}</p></div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[15px]">Urgence ou projet ? Appelez le <a className="font-semibold text-[var(--primary)]" href={`tel:+221${COORD.mob.replace(/\s/g, "")}`}>{COORD.mob}</a> ou le <a className="font-semibold text-[var(--primary)]" href={`tel:+221${COORD.tel.replace(/\s/g, "")}`}>{COORD.tel}</a>.</p>
        </div>
      </section>

      {/* FORMATION */}
      <section id="formation" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[clamp(1.7rem,4vw,2.6rem)] font-bold">Formation</h2>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              Des formations pratiques, en présentiel dans vos locaux ou chez nous, adaptées au niveau
              de vos équipes — de la bureautique quotidienne à l'administration réseau.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                ["Bureautique & collaboratif", "Word, Excel, PowerPoint, messagerie et outils cloud."],
                ["Réseau & systèmes", "Administration Windows/Linux, réseaux IP, Wi-Fi pro."],
                ["Cybersécurité", "Bonnes pratiques, phishing, gestion des accès et sauvegardes."],
                ["Vidéosurveillance & VoIP", "Exploitation des caméras, NVR et standards téléphoniques IP."],
              ].map(([t, d]) => (
                <li key={t} className="flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-white p-4">
                  <GraduationCap className="mt-0.5 shrink-0 text-[var(--accent)]" size={22} />
                  <span><strong className="font-display">{t}</strong><span className="block text-[14.5px] text-[var(--muted)]">{d}</span></span>
                </li>
              ))}
            </ul>
            <button onClick={() => demanderDevis("Formation", "Formation")} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 font-semibold text-white hover:bg-[var(--ink2)]">
              Organiser une formation <ArrowRight size={18} />
            </button>
          </div>
          <img loading="lazy" decoding="async" src={formationImg} alt="Session de formation i'tus" className="aspect-[4/3] w-full rounded-3xl object-cover object-[78%_center]" />
        </div>
      </section>

      {/* BOUTIQUE */}
      <section id="boutique" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="font-display text-[clamp(1.7rem,4vw,2.6rem)] font-bold">Boutique</h2>
          <p className="mt-2 max-w-2xl text-[var(--muted)]">
            50 références en vente, en 10 catégories : ordinateurs, imprimantes, réseau, vidéosurveillance, énergie et consommables.
            Prix indicatifs en FCFA — demandez un devis pour confirmer disponibilité et installation.
          </p>
          <label className="relative mt-6 block max-w-md">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher un produit…" aria-label="Rechercher un produit"
              className="w-full rounded-full border border-[var(--line)] bg-[var(--surface)] py-3 pl-11 pr-4 text-[15px]" />
          </label>

          <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Catégories de produits">
            <button onClick={() => setCat("Toutes")} aria-pressed={cat === "Toutes"}
              className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition ${cat === "Toutes" ? "bg-[var(--ink)] text-white" : "bg-[var(--surface)] text-[var(--ink2)] hover:bg-[var(--line)]"}`}>
              Toutes les catégories · {CATALOGUE.length} produits
            </button>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCat(cat === c ? "Toutes" : c)} aria-pressed={cat === c}
                className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition ${cat === c ? "bg-[var(--primary)] text-white" : "bg-[var(--surface)] text-[var(--ink2)] hover:bg-[var(--line)]"}`}>
                {c} · {CATALOGUE.filter(p => p.cat === c).length}
              </button>
            ))}
          </div>

          <p className="mt-5 text-[14px] text-[var(--muted)]" aria-live="polite">
            {produitsFiltres.length} produit{produitsFiltres.length > 1 ? "s" : ""}{cat !== "Toutes" ? ` — ${cat}` : ""}{q.trim() ? ` pour « ${q.trim()} »` : ""}
          </p>

          {produitsFiltres.length === 0 ? (
            <p className="mt-8 rounded-2xl bg-[var(--surface)] p-6 text-center text-[var(--muted)]">Aucun produit ne correspond. Essayez un autre mot ou une autre catégorie.</p>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {produitsFiltres.map(p => (
                <article key={p.nom} className="flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
                  <img src={p.img} alt={p.nom} width={720} height={720} loading="lazy" decoding="async" className="aspect-square w-full bg-white object-contain p-3" />
                  <div className="flex flex-1 flex-col border-t border-[var(--line)] p-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">{p.cat}</span>
                    <h3 className="font-display mt-1 text-[15.5px] font-semibold leading-snug [overflow-wrap:anywhere]">{p.nom}</h3>
                    <p className="mt-1 flex-1 text-[13.5px] leading-relaxed text-[var(--muted)]">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-[17px] font-bold text-[var(--ink)]">{fmt(p.prix)}</span>
                      <button onClick={() => demanderDevis(p.nom, "Achat boutique")} className="rounded-full bg-[var(--primary)] px-4 py-2 text-[13.5px] font-semibold text-white hover:brightness-110">
                        Demander un devis
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="font-display text-[clamp(1.7rem,4vw,2.6rem)] font-bold">Contact &amp; demande de devis</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
          <form onSubmit={soumettre} className="rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-8">
            {/* Champ piège anti-robots : invisible pour les visiteurs. */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label>Ne pas remplir <input tabIndex={-1} autoComplete="off" value={piege} onChange={e => setPiege(e.target.value)} /></label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[13.5px] font-semibold">Nom / Entreprise *</span>
                <input className={champ} maxLength={120} value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} placeholder="Votre nom" autoComplete="name" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13.5px] font-semibold">Téléphone *</span>
                <input className={champ} maxLength={40} value={form.tel} onChange={e => setForm({ ...form, tel: e.target.value })} placeholder="77 000 00 00" autoComplete="tel" inputMode="tel" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13.5px] font-semibold">Email</span>
                <input className={champ} type="email" maxLength={160} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="vous@exemple.sn" autoComplete="email" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13.5px] font-semibold">Type de demande</span>
                <select className={champ} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  <option>Prestation NTIC</option><option>Achat boutique</option><option>Intervention / dépannage</option>
                  <option>Formation</option><option>Autre</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-[13.5px] font-semibold">Produit ou prestation concernée</span>
                <input className={champ} maxLength={200} value={form.objet} onChange={e => setForm({ ...form, objet: e.target.value })} placeholder="Ex. : vidéosurveillance pour un magasin" />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-[13.5px] font-semibold">Votre message *</span>
                <textarea className={champ} rows={5} maxLength={4000} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Décrivez votre besoin : nombre de postes, lieu, délais…" />
              </label>
            </div>

            {envoi === "ok" && (
              <p className="mt-5 flex items-start gap-2 rounded-xl bg-emerald-50 p-4 text-[14.5px] font-medium text-emerald-800" role="status">
                <CheckCircle2 size={20} className="shrink-0" /> Demande envoyée. L'équipe i'tus vous recontacte rapidement.
              </p>
            )}
            {envoi === "err" && (
              <p className="mt-5 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-[14.5px] font-medium text-red-800" role="alert">
                <AlertCircle size={20} className="shrink-0" />
                <span>{errMsg}{secours && <> <a className="underline" href={mailtoSecours}>envoyez-la par e-mail</a>.</>}</span>
              </p>
            )}
            <button type="submit" disabled={envoi === "busy"}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 font-semibold text-white hover:brightness-110 disabled:opacity-60">
              <Send size={18} /> {envoi === "busy" ? "Envoi en cours…" : "Envoyer ma demande de devis"}
            </button>
          </form>

          <aside className="space-y-4">
            <img loading="lazy" decoding="async" src={devisImg} alt="Demande de devis et support i'tus" className="aspect-[4/3] w-full rounded-3xl object-cover object-[78%_center]" />
            <div className="rounded-3xl bg-[var(--ink)] p-6 text-white">
              <h3><img src={logoComplet} width={480} height={640} loading="lazy" className="mx-auto h-auto w-[190px]" alt="i'tus — Inter-Technologie Unified Service, prestations de services IT" /></h3>
              <ul className="mt-4 space-y-3 text-[15px]">
                <li className="flex gap-2.5"><MapPin size={19} className="shrink-0 text-[var(--cyan)]" />{COORD.adresse}</li>
                <li className="flex gap-2.5"><Phone size={19} className="shrink-0 text-[var(--cyan)]" /><a className="hover:text-[var(--cyan)]" href={`tel:+221${COORD.tel.replace(/\s/g, "")}`}>Tél : {COORD.tel}</a></li>
                <li className="flex gap-2.5"><Smartphone size={19} className="shrink-0 text-[var(--cyan)]" /><a className="hover:text-[var(--cyan)]" href={`tel:+221${COORD.mob.replace(/\s/g, "")}`}>Mob : {COORD.mob}</a></li>
                <li className="flex gap-2.5"><MessageCircle size={19} className="shrink-0 text-[var(--cyan)]" /><a className="hover:text-[var(--cyan)]" href={lienWhatsApp("Bonjour i'tus, ")} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a></li>
                <li className="flex gap-2.5"><Mail size={19} className="shrink-0 text-[var(--cyan)]" /><a className="hover:text-[var(--cyan)] [overflow-wrap:anywhere]" href={`mailto:${COORD.email}`}>{COORD.email}</a></li>
                <li className="flex gap-2.5"><Globe size={19} className="shrink-0 text-[var(--cyan)]" /><a className="hover:text-[var(--cyan)]" href="https://www.itus.sn" target="_blank" rel="noopener noreferrer">{COORD.site}</a></li>
              </ul>
              <h4 className="mt-6 text-[12px] font-semibold uppercase tracking-wider text-slate-300">Réseaux sociaux</h4>
              <ul className="mt-3 space-y-2.5 text-[15px]">
                <li><a className="inline-flex items-center gap-2.5 hover:text-[var(--cyan)]" href="https://www.instagram.com/i'tus_SN" target="_blank" rel="noopener noreferrer"><Instagram size={19} className="text-[var(--cyan)]" />Instagram : i'tus_SN</a></li>
                <li><a className="inline-flex items-center gap-2.5 hover:text-[var(--cyan)]" href="https://www.facebook.com/itus.sn" target="_blank" rel="noopener noreferrer"><Facebook size={19} className="text-[var(--cyan)]" />Facebook : itus.sn</a></li>
                <li><a className="inline-flex items-center gap-2.5 hover:text-[var(--cyan)]" href="https://www.tiktok.com/@itussenegal" target="_blank" rel="noopener noreferrer"><Music2 size={19} className="text-[var(--cyan)]" />TikTok : itussenegal</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <footer className="bg-[var(--ink)] text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 pb-24 pt-8 text-[13.5px] sm:px-6">
          <p className="flex items-center gap-3">
            <Logo sombre className="h-[52px]" />
            <span>Inter-Technologie Unified Service · {COORD.adresse}</span>
          </p>
          <p>{COORD.tel} · {COORD.mob} · {COORD.email} · {COORD.site}</p>
          <nav className="flex flex-wrap gap-4" aria-label="Pied de page">
            {NAV.map(([label, href]) => <a key={href} href={href} className="hover:text-white">{label}</a>)}
          </nav>
        </div>
      </footer>
      <WhatsApp />
    </div>
  );
}
