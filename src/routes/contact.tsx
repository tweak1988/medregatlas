import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";
import { byLang, useLang } from "@/lib/lang";
import { sendEnquiry } from "@/lib/send";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — MedRegAtlas" },
      { name: "description", content: "Write about an EU medical device file: the regulation, and where the text does not hold together." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { lang } = useLang();
  const [sent, setSent] = useState<"formspree" | "mailto" | false>(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("consent") !== "yes") {
      setError(
        byLang(
          lang,
          "The consent box is separate on purpose. Tick it, or do not send the form.",
          "Согласие отмечается отдельно. Без галочки форма не отправится.",
          "同意须单独勾选。未勾选则无法发送。",
        ),
      );
      return;
    }
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) {
      setError(
        byLang(
          lang,
          "Name, email, and a short note are required.",
          "Нужны имя, почта и короткое сообщение.",
          "需要姓名、电子邮箱和简短说明。",
        ),
      );
      return;
    }
    setError("");
    setBusy(true);
    try {
      const result = await sendEnquiry({ name, email, message });
      setSent(result.via);
    } catch {
      setError(
        byLang(
          lang,
          "Could not send. Write directly to the email instead.",
          "Не удалось отправить. Напишите напрямую на почту.",
          "未能发送。请直接写信到邮箱。",
        ),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">
        {byLang(lang, "Correspondence", "Переписка", "通信")}
      </p>
      <h1 className="mt-3 text-4xl sm:text-5xl">{byLang(lang, "Discuss a file", "Обсудить досье", "讨论一份文档")}</h1>
      <p className="mt-4 max-w-2xl text-muted">
        {byLang(
          lang,
          "The first message names the regulation and the place where the file does not hold together: intended purpose, clinical evidence, risk, or the quality system. Confidential reports do not belong in this form.",
          "В первом письме указывают регламент и место, где текст не сходится: назначение, клинические данные, риски или система качества. Конфиденциальные отчёты в эту форму не входят.",
          "第一封来信写明适用的法规，以及文档哪里对不上：预期用途、临床证据、风险或质量管理体系。保密报告不属于此表单。",
        )}
      </p>

      {sent ? (
        <div className="mt-10 max-w-xl border border-rule bg-sheet p-6">
          <h2 className="text-2xl">{byLang(lang, "Sent.", "Готово.", "已发送。")}</h2>
          <p className="mt-3 text-muted">
            {sent === "mailto"
              ? byLang(
                  lang,
                  "Your mail app opened with the message ready. Send it from there.",
                  "Открылся почтовый клиент с готовым письмом. Нажмите «Отправить» там — сообщение придёт на почту.",
                  "邮件程序已打开，信件已写好。请在那里发送。",
                )
              : byLang(
                  lang,
                  "The message was sent. A reply will come to the address you gave.",
                  "Сообщение отправлено. Ответ придёт на указанную почту.",
                  "信息已发出。回复会发到您留下的地址。",
                )}
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 max-w-xl space-y-5" noValidate>
          <label className="block text-sm">
            {byLang(lang, "Name", "Имя", "姓名")}
            <input name="name" autoComplete="name" className="mt-1 min-h-11 w-full border border-rule bg-sheet px-3 text-base text-ink" />
          </label>
          <label className="block text-sm">
            {byLang(lang, "Email", "Почта", "电子邮箱")}
            <input name="email" type="email" autoComplete="email" className="mt-1 min-h-11 w-full border border-rule bg-sheet px-3 text-base text-ink" />
          </label>
          <label className="block text-sm">
            {byLang(lang, "Where it does not hold", "Что не сходится", "文档哪里对不上")}
            <textarea name="message" rows={5} className="mt-1 w-full border border-rule bg-sheet px-3 py-2 text-base text-ink" />
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input name="consent" type="checkbox" value="yes" className="mt-1 size-4 accent-stamp" />
            <span>
              {byLang(
                lang,
                `I consent to ${site.name} (${site.owner}) processing my name, email, and message to answer this enquiry. This consent is separate from the cookie choice and from any other document. I can withdraw it by writing to ${site.email}.`,
                `Соглашаюсь, что ${site.name} (${site.owner}) обработает имя, почту и текст, чтобы ответить на это обращение. Согласие отдельно от выбора cookies и от любых других документов. Отозвать можно письмом на ${site.email}.`,
                `我同意 ${site.name}（${site.owner}）处理我的姓名、电子邮箱和留言，以便回复本次咨询。该同意与 Cookie 选择以及其他任何文件相互独立。我可以写信至 ${site.email} 撤回同意。`,
              )}
            </span>
          </label>
          {error ? <p className="text-sm text-stamp">{error}</p> : null}
          <button type="submit" disabled={busy} className="min-h-11 bg-ink px-5 text-sm text-paper disabled:opacity-60">
            {busy
              ? byLang(lang, "Sending…", "Отправка…", "发送中…")
              : byLang(lang, "Send", "Отправить", "发送")}
          </button>
        </form>
      )}
    </SiteShell>
  );
}
