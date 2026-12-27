import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { WHATSAPP } from "./data";

export const lienWhatsApp = (message: string) => `https://wa.me/${WHATSAPP.numero}?text=${encodeURIComponent(message)}`;

/** Bouton flottant : le visiteur choisit un sujet, WhatsApp s'ouvre avec le message déjà écrit. */
export default function WhatsApp() {
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null), panneau = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ouvert) return;
    panneau.current?.querySelector("a")?.focus({ preventScroll: true });
    const touche = (e: KeyboardEvent) => { if (e.key === "Escape") { setOuvert(false); bouton.current?.focus(); } };
    addEventListener("keydown", touche);
    return () => removeEventListener("keydown", touche);
  }, [ouvert]);
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {ouvert && (
        <div ref={panneau} id="panneau-whatsapp" role="dialog" aria-label="Écrire à i'tus sur WhatsApp" className="w-[min(330px,calc(100vw-2rem))] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10">
          <div className="bg-[#075e54] px-5 py-4 text-white">
            <p className="font-display text-[18px] font-bold">Parlez à un agent i'tus</p>
            <p className="mt-0.5 text-[14.5px] text-white/90">Choisissez un sujet, la discussion s'ouvre dans WhatsApp.</p>
          </div>
          <ul className="p-2">
            {WHATSAPP.sujets.map(([titre, message]) => (
              <li key={titre}><a href={lienWhatsApp(message)} target="_blank" rel="noopener noreferrer" onClick={() => setOuvert(false)}
                className="flex min-h-[46px] items-center rounded-xl px-3 text-[15.5px] font-medium text-[var(--ink)] hover:bg-[#e7f6ef]">{titre}</a></li>
            ))}
          </ul>
        </div>
      )}
      <button ref={bouton} type="button" aria-expanded={ouvert} aria-controls="panneau-whatsapp" onClick={() => setOuvert(o => !o)}
        className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#0b7a4b] px-5 text-[16px] font-semibold text-white shadow-lg hover:bg-[#096640]">
        {ouvert ? <X size={22} /> : <MessageCircle size={22} />}{ouvert ? "Fermer" : "WhatsApp"}
      </button>
    </div>
  );
}
