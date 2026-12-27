# Site i'tus

React + Vite + Tailwind, avec une fonction serveur Vercel (`api/devis.ts`) pour le formulaire de devis.

## Mettre en ligne sur Vercel

1. Décompressez l'archive, puis envoyez le dossier dans un dépôt GitHub.
2. Sur vercel.com : **Add New > Project**, choisissez le dépôt, puis **Deploy**. Les réglages sont déjà dans `vercel.json`.

Sans GitHub : ouvrez un terminal dans le dossier et lancez `npx vercel --prod`.

## Activer le formulaire de devis

Dans Vercel, **Settings > Environment Variables**, renseignez au moins une option, puis redéployez.

| Option | Variables | Préparation |
|---|---|---|
| A. E-mail (Resend) | `RESEND_API_KEY`, `DEVIS_FROM`, `DEVIS_TO` | Vérifier le domaine itus.sn dans Resend |
| B. Base Supabase | `SUPABASE_URL`, `SUPABASE_SECRET_KEY` | Exécuter `supabase/demandes_devis.sql` |

Tant que rien n'est configuré, le visiteur voit un message d'échec avec un lien e-mail pré-rempli vers bonjour@itus.sn.
La clé secrète Supabase ne doit jamais être préfixée par `VITE_` : elle deviendrait publique.

## Bouton WhatsApp

Le numéro et les sujets se règlent dans `src/data.ts` (`WHATSAPP`). La personne ou l'agent IA qui répond dépend du numéro :
pour passer à un agent IA, changez seulement `numero`. Ses consignes sont prêtes dans `AGENT-WHATSAPP.md`.

## Domaine itus.sn

Dans Vercel, **Settings > Domains**, ajoutez `www.itus.sn` et suivez les instructions DNS. Redéployez ensuite, pour que
l'adresse soit à jour dans le référencement. Variable facultative : `SITE_URL`.

## Modifier le contenu

- Coordonnées, prestations, produits et prix : `src/data.ts`
- Photos produits : `src/assets/produits/produit-01.webp` à `produit-50.webp`, dans l'ordre du catalogue
- Logo détouré, toutes versions (fond clair, fond sombre, emblème) : dossier `logo/`
- Textes et mise en page : `src/App.tsx`

## En local

Node 22 ou plus : `npm install`, puis `npm run dev`. Le formulaire nécessite `npx vercel dev`.
