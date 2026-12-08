import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/lang";

const KEY = "mra-cookie";

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const { lang } = useLang();
  const ru = lang === "ru";

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  if (!open) return null;

  function choose(value: "all" | "necessary") {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setOpen(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-rule bg-sheet px-5 py-4 shadow-[0_-8px_24px_rgba(20,34,28,0.06)] sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-xl text-sm text-ink">
          {ru
            ? "Сайт запоминает этот выбор в одном служебном файле cookie. Аналитика не включается, пока вы сами не разрешите. Подробности — в "
            : "This site uses a single preference cookie so we remember this choice. No analytics runs until you allow it. Details are in the "}
          <Link to="/privacy" className="underline decoration-rule underline-offset-4">
            {ru ? "политике" : "privacy policy"}
          </Link>
          {ru ? ". Согласие на cookie не связано с формой обращения." : ". Consent for cookies is separate from any form you send."}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("necessary")}
            className="min-h-11 border border-ink bg-sheet px-4 text-sm text-ink"
          >
            {ru ? "Только необходимые" : "Necessary only"}
          </button>
          <button
            type="button"
            onClick={() => choose("all")}
            className="min-h-11 bg-stamp px-4 text-sm text-stamp-ink"
          >
            {ru ? "Разрешить" : "Allow"}
          </button>
        </div>
      </div>
    </div>
  );
}
