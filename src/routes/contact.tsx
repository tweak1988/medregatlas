import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";
import { useLang } from "@/lib/lang";
import { sendEnquiry } from "@/lib/send";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — MedRegAtlas" },
      { name: "description", content: "Write to Anton Barkov about an EU medical device file." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { lang } = useLang();
  const ru = lang === "ru";
  const [sent, setSent] = useState<"formspree" | "mailto" | false>(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("consent") !== "yes") {
      setError(ru ? "Согласие отмечается отдельно. Без галочки форма не отправится." : "The consent box is separate on purpose. Tick it, or do not send the form.");
      return;
    }
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) {
      setError(ru ? "Нужны имя, почта и короткое сообщение." : "Name, email, and a short note are required.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const result = await sendEnquiry({ name, email, message });
      setSent(result.via);
    } catch {
      setError(ru ? "Не удалось отправить. Напишите напрямую на почту." : "Could not send. Write directly to the email instead.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">{ru ? "Переписка" : "Correspondence"}</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">{ru ? "Обсудить досье" : "Discuss a file"}</h1>
      <p className="mt-4 max-w-2xl text-muted">
        {ru
          ? `${site.owner} читает письма сам. Напишите, под каким регламентом изделие и где текст не сходится: назначение, клинические данные, риски или система качества. Конфиденциальные отчёты в эту форму не вкладывайте.`
          : `${site.owner} reads every note. Say which regulation applies and where the file does not hold together — intended purpose, clinical evidence, risk, or the quality system. Do not attach confidential reports through this form.`}
      </p>

      {sent ? (
        <div className="mt-10 max-w-xl border border-rule bg-sheet p-6">
          <h2 className="text-2xl">{ru ? "Готово." : "Sent."}</h2>
          <p className="mt-3 text-muted">
            {sent === "mailto"
              ? ru
                ? "Открылся почтовый клиент с готовым письмом. Нажмите «Отправить» там — сообщение придёт на почту."
                : "Your mail app opened with the message ready. Send it from there."
              : ru
                ? "Сообщение отправлено. Ответ придёт на указанную почту."
                : "The message was sent. A reply will come to the address you gave."}
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 max-w-xl space-y-5" noValidate>
          <label className="block text-sm">
            {ru ? "Имя" : "Name"}
            <input name="name" autoComplete="name" className="mt-1 min-h-11 w-full border border-rule bg-sheet px-3 text-base text-ink" />
          </label>
          <label className="block text-sm">
            {ru ? "Почта" : "Email"}
            <input name="email" type="email" autoComplete="email" className="mt-1 min-h-11 w-full border border-rule bg-sheet px-3 text-base text-ink" />
          </label>
          <label className="block text-sm">
            {ru ? "Что не сходится" : "Where it does not hold"}
            <textarea name="message" rows={5} className="mt-1 w-full border border-rule bg-sheet px-3 py-2 text-base text-ink" />
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input name="consent" type="checkbox" value="yes" className="mt-1 size-4 accent-stamp" />
            <span>
              {ru
                ? `Соглашаюсь, что ${site.name} (${site.owner}) обработает имя, почту и текст, чтобы ответить на это обращение. Согласие отдельно от выбора cookies и от любых других документов. Отозвать можно письмом на ${site.email}.`
                : `I consent to ${site.name} (${site.owner}) processing my name, email, and message to answer this enquiry. This consent is separate from the cookie choice and from any other document. I can withdraw it by writing to ${site.email}.`}
            </span>
          </label>
          {error ? <p className="text-sm text-stamp">{error}</p> : null}
          <button type="submit" disabled={busy} className="min-h-11 bg-ink px-5 text-sm text-paper disabled:opacity-60">
            {busy ? (ru ? "Отправка…" : "Sending…") : ru ? "Отправить" : "Send"}
          </button>
        </form>
      )}
    </SiteShell>
  );
}
