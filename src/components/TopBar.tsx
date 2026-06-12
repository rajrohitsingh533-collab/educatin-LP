import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Youtube,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  mailLink,
  telLink,
} from "@/lib/utils";

const SOCIALS = [
  { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { Icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

export function TopBar() {
  return (
    <div className="hidden bg-ink-900 text-ink-100 md:block">
      <div className="container-tight flex h-10 items-center justify-between gap-4 text-xs">
        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden text-ink-300 sm:inline">
            🎓 New Batch 28% off for
          </span>
          <span className="font-semibold text-accent-300">
            early enrolments
          </span>
          <ArrowRight className="h-3 w-3 text-accent-300" />
        </div>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={telLink()}
            className="inline-flex items-center gap-1.5 text-ink-200 transition hover:text-brand-300"
          >
            <Phone className="h-3.5 w-3.5 text-brand-300" />
            {CONTACT_PHONE}
          </a>
          <span className="h-3 w-px bg-ink-700" />
          <a
            href={mailLink()}
            className="inline-flex items-center gap-1.5 text-ink-200 transition hover:text-brand-300"
          >
            <Mail className="h-3.5 w-3.5 text-brand-300" />
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="text-ink-300 transition hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
