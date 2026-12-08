import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";
import { CookieBanner } from "@/components/cookie-banner";
import { useLang } from "@/lib/lang";

const t = {
  en: {
    tag: "EU device documentation",
    notes: "Notes",
    services: "Services",
    contact: "Contact",
    privacy: "Privacy policy",
    owner: "Owner",
    data: "Personal data of people in Russia is stored on servers in Russia.",
    limit: "A certificate, and a notified body’s decision, are not offered.",
  },
  ru: {
    tag: "Заметки по досье",
    notes: "Заметки",
    services: "Услуги",
    contact: "Контакты",
    privacy: "Политика ПДн",
    owner: "Владелец",
    data: "Персональные данные граждан РФ хранятся на серверах в России.",
    limit: "Сертификат и решение нотифицированного органа не обещаются.",
  },
};

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { lang, setLang } = useLang();
  const s = t[lang];
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="pointer-events-none fixed inset-0 opacity-40" aria-hidden>
        <div className="h-full w-full bg-[linear-gradient(to_right,transparent_0,transparent_calc(100%-1px),var(--color-rule)_calc(100%-1px)),linear-gradient(to_bottom,transparent_0,transparent_47px,var(--color-rule)_48px)] bg-size-[100%_48px]" />
      </div>
      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-5 sm:px-8">
        <header className="flex items-center justify-between gap-4 border-b border-rule py-4">
          <Link to="/" className="group flex items-baseline gap-3">
            <span className="font-display text-xl tracking-tight">MedRegAtlas</span>
            <span className="hidden text-sm text-muted sm:inline">{s.tag}</span>
          </Link>
          <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-sm sm:gap-5">
            <Link to="/services" className="text-ink hover:text-stamp">
              {s.services}
            </Link>
            <Link to="/notes" className="text-ink hover:text-stamp">
              {s.notes}
            </Link>
            <Link to="/contact" className="text-ink hover:text-stamp">
              {s.contact}
            </Link>
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "ru" : "en")}
              className="min-h-11 border border-rule px-2 text-xs tracking-wide text-muted hover:text-ink"
            >
              {lang === "en" ? "RU" : "EN"}
            </button>
          </nav>
        </header>
        <main className="flex-1 py-10 sm:py-14">{children}</main>
        <footer className="border-t border-rule py-8 text-sm text-muted">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-ink">{site.name}</p>
              <p>
                {s.owner}: {site.owner}
              </p>
              <p>
                <a className="underline decoration-rule underline-offset-4 hover:text-ink" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </div>
            <div className="flex flex-col gap-1 sm:items-end">
              <Link to="/privacy" className="hover:text-ink">
                {s.privacy}
              </Link>
              <p>{s.limit}</p>
              <p>{s.data}</p>
            </div>
          </div>
        </footer>
      </div>
      <CookieBanner />
    </div>
  );
}
