import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999";
export const CONTACT_PHONE =
  process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91-99999-99999";
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "admissions@educatin.com";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://educatin.example.com";

export const waLink = (msg = "Hi! I'd like to know more about your courses.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const telLink = (n = CONTACT_PHONE) => `tel:${n.replace(/[^+\d]/g, "")}`;
export const mailLink = (e = CONTACT_EMAIL) => `mailto:${e}`;
