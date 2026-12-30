import { poles } from "@/app/_data/poles";
export const SITE_NAME = "NOVALIDA Conseil & Management";
export const SITE_URL = "https://www.novalida.com";
export const PHONE_DISPLAY = "+212 663 667 848";
export const PHONE_LINK = "+212663667848";
export const WHATSAPP_NUMBER = "212663667848";
export const COMPANY_INBOX = "novalida.consulting@gmail.com";
export const CONTACT_EMAIL = COMPANY_INBOX;
export const LOCATION = "Marrakech, Maroc";
export const SHOW_REALISATIONS = true;

export const SERVICE_CATEGORIES = poles.map(({title,id})=>({title,href:"/#"+id}));

export const whatsappMessages = {
  general: `Bonjour NOVALIDA Conseil & Management,

Je viens de visiter votre site et je souhaite avoir plus d’informations sur vos services.`,
  diagnostic: `Bonjour NOVALIDA Conseil & Management,

Je souhaite demander le diagnostic 180° offert pour mon entreprise.`,
  iso: `Bonjour NOVALIDA Conseil & Management,

Je souhaite demander un diagnostic ISO.`,
  formation: `Bonjour NOVALIDA Conseil & Management,

Je souhaite avoir des informations concernant vos formations professionnelles.`,
  digitalisation: `Bonjour NOVALIDA Conseil & Management,

Je souhaite discuter d’un projet de digitalisation de mon entreprise.`,
  organisation: `Bonjour NOVALIDA Conseil & Management,

Je souhaite améliorer le pilotage et l’organisation de mon entreprise, notamment sur les volets ISO et QSE.`,
  intra: `Bonjour NOVALIDA Conseil & Management,

Je souhaite organiser une formation intra-entreprise pour plusieurs collaborateurs et adapter le programme aux besoins de notre équipe.`,
} as const;

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}
