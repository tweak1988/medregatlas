import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";
import { CookieBanner } from "@/components/cookie-banner";
import { type Lang, useLang } from "@/lib/lang";

const t = {
  en: {
    tag: "EU device documentation",
    notes: "Notes",
    services: "Services",
    contact: "Contact",
    privacy: "Privacy policy",
    data: "Personal data of people in Russia is stored on servers in Russia.",
    limit: "A certificate is issued by a notified body, not by this site.",
  },
  ru: {
    tag: "Заметки по досье",
    notes: "Заметки",
    services: "Услуги",
    contact: "Контакты",
    privacy: "Политика ПДн",
    data: "Персональные данные граждан РФ хранятся на серверах в России.",
    limit: "Сертификат выдаёт нотифицированный орган, не этот сайт.",
  },
  zh: {
    tag: "欧盟器械技术文档",
    notes: "笔记",
    services: "服务",
    contact: "联系",
    privacy: "隐私政策",
    data: "俄罗斯联邦居民的个人数据存放在俄罗斯境内的服务器上。",
    limit: "证书由公告机构颁发，不是由本网站颁发。",
  },
};

const codes: { id: Lang; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "ru", label: "RU" },
  { id: "zh", label: "中文" },
];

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
            <div className="flex border border-rule" role="group" aria-label={s.tag}>
              {codes.map((code) => (
                <button
                  key={code.id}
                  type="button"
                  onClick={() => setLang(code.id)}
                  aria-pressed={lang === code.id}
                  className={`min-h-11 px-2 text-xs tracking-wide ${lang === code.id ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
                >
                  {code.label}
                </button>
              ))}
            </div>
          </nav>
        </header>
        <main className="flex-1 py-10 sm:py-14">{children}</main>
        <footer className="border-t border-rule py-8 text-sm text-muted">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-ink">{site.name}</p>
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
