import {
  Camera, Cloud, Code2, GraduationCap, Network, Phone, Printer, ShieldCheck, Wrench,
  type LucideIcon,
} from "lucide-react";
import reseauImg from "./assets/photos/reseau.webp";
import maintenanceImg from "./assets/photos/maintenance.webp";
import securiteImg from "./assets/photos/securite.webp";
import formationImg from "./assets/photos/formation.webp";
import telecomImg from "./assets/photos/telecom.webp";
import cloudImg from "./assets/photos/cloud.webp";
import digitalImg from "./assets/photos/digital.webp";
import imprimantesImg from "./assets/photos/imprimantes.webp";
import camerasImg from "./assets/photos/cameras.webp";

/** Coordonnées affichées partout sur le site. */
export const COORD = {
  adresse: "Lot N 142 Cite Touba Renaissance",
  tel: "33 830 67 72",
  mob: "77 773 67 00",
  email: "bonjour@itus.sn",
  site: "www.itus.sn",
};

/** Bouton WhatsApp. `numero` : format international sans « + » ; c'est ce numéro qui décide quel agent répond. */
export const WHATSAPP = {
  numero: "221777736700",
  sujets: [
    ["Demander un devis", "Bonjour i'tus, je souhaite un devis pour : "],
    ["Signaler une panne", "Bonjour i'tus, j'ai besoin d'un dépannage. Le problème : "],
    ["Commander un produit", "Bonjour i'tus, je souhaite commander : "],
    ["Autre question", "Bonjour i'tus, j'ai une question : "],
  ],
};

export type Service = { titre: string; desc: string; points: string[]; img: string; alt: string; contain?: boolean; Icon: LucideIcon };
export const SERVICES: Service[] = [
  { titre: "Infrastructure Réseau & Systèmes", desc: "Conception, câblage et mise en service de réseaux fiables pour bureaux, écoles, cliniques et sites multi-bâtiments.", points: ["Câblage structuré & baies de brassage", "Wi-Fi professionnel & liaisons inter-sites", "Serveurs, Active Directory, virtualisation"], img: reseauImg, alt: "Technicien i'tus sur une baie réseau", Icon: Network },
  { titre: "Maintenance & Support", desc: "Assistance réactive sur site et à distance, contrats de maintenance et parc informatique suivi de bout en bout.", points: ["Dépannage postes, imprimantes, réseau", "Contrats de maintenance préventive", "Assistance utilisateurs & helpdesk"], img: maintenanceImg, alt: "Maintenance d'un poste informatique par i'tus", Icon: Wrench },
  { titre: "Cybersécurité", desc: "Protégez vos données et vos accès : audit, pare-feu, antivirus managé et sensibilisation des équipes.", points: ["Audit de sécurité & plan d'action", "Pare-feu, VPN, filtrage web", "Sauvegarde & reprise d'activité"], img: securiteImg, alt: "Supervision de la sécurité des systèmes i'tus", Icon: ShieldCheck },
  { titre: "Télécommunications VoIP & Visioconférence", desc: "Standard téléphonique IP, postes VoIP et visioconférence pour communiquer sans frontières.", points: ["IPBX & téléphonie sur IP", "Numéros, files d'attente, enregistrement", "Salles de visio équipées"], img: telecomImg, alt: "Visioconférence et téléphonie VoIP i'tus", Icon: Phone },
  { titre: "Sécurité Électronique", desc: "Vidéosurveillance, contrôle d'accès et biométrie pour sécuriser vos locaux, jour et nuit.", points: ["Caméras IP & enregistreurs NVR", "Contrôle d'accès & badgeage", "Pointage biométrique"], img: camerasImg, alt: "Caméras de vidéosurveillance i'tus", contain: true, Icon: Camera },
  { titre: "Cloud, Serveurs & Sauvegarde", desc: "Serveurs sur site ou dans le cloud, sauvegarde automatisée et reprise d'activité pour ne jamais perdre vos données.", points: ["Serveurs & virtualisation", "Sauvegarde locale et cloud, tests de restauration", "Messagerie pro & hébergement"], img: cloudImg, alt: "Serveurs et sauvegarde cloud i'tus", Icon: Cloud },
  { titre: "Développement & Solutions Digitales", desc: "Sites web, applications métier et digitalisation de vos processus, pensés pour votre activité.", points: ["Sites vitrines & e-commerce", "Applications de gestion sur mesure", "Digitalisation des processus métier"], img: digitalImg, alt: "Développement de solutions digitales i'tus", Icon: Code2 },
  { titre: "Bureautique & Impression", desc: "Fourniture, installation et entretien d'imprimantes, scanners et équipements bureautiques.", points: ["Imprimantes & multifonctions", "Gestion des consommables", "Numérisation & archivage"], img: imprimantesImg, alt: "Imprimantes et équipements bureautiques i'tus", contain: true, Icon: Printer },
  { titre: "Formation & Conseil", desc: "Montée en compétences de vos équipes et accompagnement dans vos choix technologiques.", points: ["Bureautique & outils collaboratifs", "Réseau, système & sécurité", "Conseil & schéma directeur IT"], img: formationImg, alt: "Session de formation i'tus", Icon: GraduationCap },
];

export const CATEGORIES = [
  "Ordinateurs portables", "Desktops / tout-en-un / écrans", "Imprimantes / scanners", "Réseau",
  "Vidéosurveillance / contrôle d'accès", "Accessoires", "Stockage / composants",
  "Téléphonie / visio / tablettes", "Onduleurs / batteries / solaire", "Consommables / sacoches",
] as const;

/** Photos src/assets/produits/produit-01.webp → produit-50.webp, dans l'ordre du catalogue. */
const PHOTOS = Object.values(
  import.meta.glob<string>("./assets/produits/produit-*.webp", { eager: true, query: "?url", import: "default" }),
);

/** Nom, prix indicatif et description cohérents avec chaque visuel découpé (même ordre). */
const PRODUIT_INFOS: [string, number, string][] = [
  ["Gamme d'ordinateurs portables professionnels", 285000, "Plusieurs modèles bureautique et mobilité, configuration selon budget."],
  ["Portable gaming RGB", 685000, "Écran rapide et clavier rétroéclairé pour jeu et création."],
  ["Ultrabook fin blanc", 520000, "Châssis léger et fin, idéal déplacements et réunions."],
  ["Portable professionnel gris", 455000, "Poste fiable pour bureautique et gestion quotidienne."],
  ["Portable bureautique bleu", 365000, "Équilibre performance / prix pour équipes et étudiants."],
  ["PC tout-en-un blanc", 465000, "Écran et unité centrale intégrés, bureau dégagé."],
  ["PC tout-en-un noir", 445000, "Tout-en-un élégant pour accueil et postes fixes."],
  ["Écran LED bord fin argent", 115000, "Dalle fine et pied argent, confort visuel au quotidien."],
  ["Écran incurvé ultrawide", 245000, "Large champ de vision pour le multitâche."],
  ["PC tout-en-un compact blanc", 425000, "Format compact pour postes de travail et comptoirs."],
  ["Gamme imprimantes & scanners", 125000, "Laser, jet d'encre, multifonctions et scanners."],
  ["Imprimante multifonction laser noire", 285000, "Impression, copie et numérisation pour le bureau."],
  ["Multifonction laser à écran tactile", 325000, "Pilotage tactile et connexion réseau."],
  ["Scanner à plat A4", 95000, "Numérisation de documents et photos au format A4."],
  ["Imprimante jet d'encre couleur", 135000, "Couleur économique pour documents et photos."],
  ["Switch réseau 8 ports", 45000, "Commutation Gigabit pour petits bureaux."],
  ["Routeur Wi-Fi 5 antennes", 52000, "Couverture étendue pour bureaux et domiciles."],
  ["Point d'accès Wi-Fi plafond", 85000, "Wi-Fi professionnel discret, fixation au plafond."],
  ["Routeur Wi-Fi double bande", 48000, "Quatre antennes, couverture bureau et domicile."],
  ["Cordon de brassage RJ45", 5000, "Câble réseau prêt à l'emploi, plusieurs longueurs."],
  ["Caméras PTZ solaire double objectif", 145000, "Surveillance extérieure autonome, panneau solaire intégré."],
  ["Contrôle d'accès & enregistreurs NVR", 175000, "Badgeage, biométrie et enregistrement vidéo."],
  ["Câbles vidéosurveillance en bobines", 68000, "Câblage pour installations de caméras."],
  ["Caméra bullet extérieure", 58000, "Vision nocturne et boîtier étanche pour l'extérieur."],
  ["Kit d'installation vidéosurveillance", 95000, "Boîtiers, alimentation et accessoires de pose."],
  ["Gamme de claviers", 15000, "Claviers filaires et sans fil, disposition AZERTY."],
  ["Casque micro bureau", 35000, "Appels et visioconférence au quotidien."],
  ["Casque gaming RGB", 45000, "Microphone et éclairage RGB pour le jeu."],
  ["Souris gaming RGB", 22000, "Capteur précis et rétroéclairage RGB."],
  ["Enceintes bureau 2.0", 28000, "Son clair pour poste de travail et visio."],
  ["Gamme stockage & composants", 12000, "SSD, disques, NAS et clés USB."],
  ["Clés USB", 12000, "Plusieurs capacités pour vos fichiers nomades."],
  ["NAS & boîtiers de stockage réseau", 285000, "Partage de fichiers et sauvegarde centralisée."],
  ["Clés USB haute capacité", 18000, "Transfert rapide de gros fichiers."],
  ["Boîtiers disques & NAS compacts", 165000, "Étendez et sécurisez votre stockage."],
  ["Gamme téléphonie, visio & tablettes", 45000, "Téléphones, barres de visio et tablettes."],
  ["Téléphone sans fil DECT", 45000, "Combiné sans fil pour bureau et accueil."],
  ["Barre de visioconférence", 245000, "Caméra, micros et haut-parleur tout-en-un."],
  ["Tablette tactile", 185000, "Mobilité, consultation et point de vente."],
  ["Smartphone renforcé", 165000, "Boîtier robuste pour le terrain."],
  ["Gamme onduleurs, batteries & solaire", 85000, "Solutions d'autonomie pour vos équipements."],
  ["Onduleurs hybrides & batteries lithium", 650000, "Kit énergie complet avec panneaux solaires."],
  ["Onduleurs & panneaux solaires", 115000, "Production et secours électrique pour vos locaux."],
  ["Batteries & onduleurs solaires", 450000, "Stockage d'énergie pour continuité d'activité."],
  ["Panneaux solaires & accessoires énergie", 95000, "Panneaux et accessoires d'installation solaire."],
  ["Gamme consommables & sacoches", 12000, "Toners, papier, sacoches et supports."],
  ["Papier A4 80 g", 17500, "Ramettes et cartons pour impression quotidienne."],
  ["Sacoche pour ordinateur portable", 16000, "Protection rembourrée pour vos déplacements."],
  ["Supports portables pliables en métal", 18000, "Rehaussez votre portable, posture confortable."],
  ["Supports portables réglables", 20000, "Supports aluminium pliables et réglables."],
];

/** Catalogue boutique : 50 produits, 5 par catégorie. */
export const CATALOGUE = PRODUIT_INFOS.map(([nom, prix, desc], i) => ({
  nom, prix, desc, img: PHOTOS[i], cat: CATEGORIES[Math.floor(i / 5)] as string,
}));
