import { Clock4, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  mailLink,
  telLink,
  waLink,
  WHATSAPP_NUMBER,
} from "@/lib/utils";

const ITEMS = [
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT_PHONE,
    href: telLink(),
    tone: "from-emerald-500 to-teal-600",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: `+${WHATSAPP_NUMBER}`,
    href: waLink(),
    tone: "from-green-500 to-emerald-600",
  },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_EMAIL,
    href: mailLink(),
    tone: "from-brand-500 to-brand-700",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Education Plaza, MG Road, New Delhi 110001",
    href: "https://maps.google.com/?q=MG+Road+New+Delhi",
    tone: "from-accent-500 to-rose-500",
  },
  {
    icon: Clock4,
    label: "Working Hours",
    value: "Mon–Sat · 9:00 am – 8:00 pm",
    href: undefined,
    tone: "from-accent-500 to-orange-600",
  },
] as const;

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-tight">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <span className="section-eyebrow">Get in touch</span>
          <h2 className="section-title mt-4">
            Visit us, call us, or{" "}
            <span className="gradient-text">message us</span>. We reply fast.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4" data-reveal>
            {ITEMS.map((it) => {
              const Icon = it.icon;
              const isExternal = it.href?.startsWith("http");
              const body = (
                <>
                  <span
                    className={`grid h-12 w-12 flex-none place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition group-hover:rotate-3 ${it.tone}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                      {it.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink-800 dark:text-ink-100">
                      {it.value}
                    </p>
                  </div>
                </>
              );
              const cls =
                "group flex items-start gap-4 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-ink-100 transition hover:-translate-y-0.5 hover:shadow-card dark:bg-ink-900 dark:ring-ink-800";
              return it.href ? (
                <a
                  key={it.label}
                  href={it.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  className={cls}
                >
                  {body}
                </a>
              ) : (
                <div key={it.label} className={cls}>
                  {body}
                </div>
              );
            })}
          </div>

          <div
            className="relative overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-100 dark:bg-ink-900 dark:ring-ink-800"
            data-reveal
            data-reveal-delay={150}
          >
            <iframe
              title="Educatin location map"
              className="h-full min-h-[420px] w-full"
              src="https://www.google.com/maps?q=Connaught+Place+New+Delhi&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
