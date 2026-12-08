import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { services, steps, bounds } from "@/lib/site";
import { boundZh, serviceZh, stepZh } from "@/lib/copy-zh";
import { byLang, useLang } from "@/lib/lang";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — MedRegAtlas" },
      {
        name: "description",
        content: "File review, regulatory writing, QMS, localising production in Russia, an authorised representative, and declaration or state registration for cosmetics and disinfectants.",
      },
    ],
  }),
  component: Services,
});

function Services() {
  const { lang } = useLang();
  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">
        {byLang(lang, "The practice", "Практика", "执业")}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">
        {byLang(lang, "What the work actually is.", "В чём состоит работа.", "工作具体做什么。")}
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        {byLang(
          lang,
          "Seven kinds of work. None of them replaces the person who signs: the data, the decisions, and the signature stay with you. For the EU, the file has to describe one device under MDR 2017/745 or IVDR 2017/746. In Russia the briefs sit under Resolution No. 719, Resolution No. 1684, TR CU 009/2011 for cosmetics, and Decision No. 299 for disinfectants.",
          "Семь видов работы. Ни один не подменяет того, кто подписывает: данные, решения и подпись остаются у вас. Для рынка ЕС досье должно описывать одно изделие по MDR 2017/745 или IVDR 2017/746. В России задачи опираются на постановление № 719, постановление № 1684, ТР ТС 009/2011 для косметики и Решение № 299 для дезсредств.",
          "共有七类工作，都不代替签字的人：数据、决定和签字仍由您保留。面向欧盟时，文档必须按 MDR 2017/745 或 IVDR 2017/746 描述同一台器械。在俄罗斯，委托依据第719号决议、第1684号决议，化妆品依据 TR CU 009/2011，消毒剂依据第299号决议。",
        )}
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {services.map((item, i) => (
          <li key={item.id} className="border border-rule bg-sheet p-5">
            <p className="font-display text-stamp">0{i + 1}</p>
            <h2 className="mt-2 text-2xl">{byLang(lang, item.title, item.titleRu, serviceZh[item.id].title)}</h2>
            <p className="mt-2 text-sm text-muted">{byLang(lang, item.text, item.textRu, serviceZh[item.id].text)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <Link to="/contact" className="inline-flex min-h-11 items-center bg-stamp px-5 text-sm text-stamp-ink">
          {byLang(lang, "Discuss a file", "Обсудить досье", "讨论一份文档")}
        </Link>
      </div>

      <section className="mt-16">
        <h2 className="text-3xl">{byLang(lang, "The edges.", "Границы.", "边界")}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {bounds.map((item, i) => (
            <li key={item.title} className="border border-rule bg-sheet p-5">
              <h3 className="text-2xl">{byLang(lang, item.title, item.titleRu, boundZh[i].title)}</h3>
              <p className="mt-2 text-sm text-muted">{byLang(lang, item.text, item.textRu, boundZh[i].text)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl">{byLang(lang, "How the work proceeds", "Как идёт работа", "工作如何推进")}</h2>
        <ol className="mt-6 divide-y divide-rule border-y border-rule">
          {steps.map((step, i) => (
            <li key={step.n} className="grid gap-1 py-4 sm:grid-cols-[3rem_1fr_2fr] sm:items-baseline sm:gap-6">
              <span className="font-display text-stamp">{step.n}</span>
              <span className="font-display text-xl">{byLang(lang, step.title, step.titleRu, stepZh[i].title)}</span>
              <span className="text-sm text-muted">{byLang(lang, step.text, step.textRu, stepZh[i].text)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl text-sm text-muted">
          {byLang(
            lang,
            "A certificate, a declaration, and state registration are not offered as outcomes. A notified body, a registering authority, or Rospotrebnadzor decides. The work ends when the file names one product and the claim that is actually being made.",
            "Сертификат, декларация и СГР как результат не обещаются. Решение принимает нотифицированный орган, регистрирующий орган или Роспотребнадзор. Работа заканчивается, когда досье называет одно изделие и то заявление, которое действительно делается.",
            "不把证书、符合性声明或国家注册作为结果来承诺。决定权在公告机构、注册机构或消费者权益保护局。文档写明同一件产品以及实际所做的声称时，这项工作即告结束。",
          )}
        </p>
      </section>
    </SiteShell>
  );
}
