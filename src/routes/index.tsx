import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { notes, bounds, steps, standards } from "@/lib/site";
import { boundZh, noteZh, stepZh } from "@/lib/copy-zh";
import { byLang, useLang } from "@/lib/lang";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MedRegAtlas — technical documentation for one device" },
      {
        name: "description",
        content:
          "MedRegAtlas writes and reviews EU medical device technical files: intended purpose, MDR, IVDR, ISO 13485 and ISO 14971.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { lang } = useLang();
  const cards = byLang(
    lang,
    [
      ["01", "Scope first", "The intended purpose is fixed before the other sections are written."],
      ["02", "One chain", "The claim, the evidence, the risk control, and the label describe the same use."],
      ["03", "Procedures in use", "A procedure that nobody follows is not a quality system."],
    ],
    [
      ["01", "Сначала рамка", "Назначение фиксируют до того, как пишут остальные разделы."],
      ["02", "Одна цепочка", "Заявление, доказательства, мера по риску и этикетка описывают одно применение."],
      ["03", "Рабочие процедуры", "Процедура, которой никто не следует, не является системой качества."],
    ],
    [
      ["01", "先定范围", "先固定预期用途，再写其他章节。"],
      ["02", "一条链条", "声称、证据、风险控制措施和标签描述同一种用途。"],
      ["03", "在用的程序", "没有人执行的程序，就不能算质量管理体系。"],
    ],
  );
  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">
        {byLang(lang, "EU regulatory writing", "Регуляторные тексты", "欧盟法规文书")}
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl text-ink sm:text-6xl">
        {byLang(
          lang,
          "Technical documentation that describes one device.",
          "Техническая документация об одном изделии.",
          "只描述一台器械的技术文档。",
        )}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        {byLang(
          lang,
          "MedRegAtlas prepares and reviews technical documentation for EU medical devices: intended purpose, clinical and performance evaluation, risk management, and the quality system that has to support them. The writing is structured so a reviewer can follow the argument. Separate work covers production in Russia, the authorised representative under the Russian registration rules, and declaration or state registration for cosmetics, disinfectants, and the other products on those lists.",
          "MedRegAtlas готовит и проверяет техническую документацию медицинских изделий для рынка ЕС: назначение, клиническую оценку и оценку характеристик, управление рисками и систему качества. Текст строится так, чтобы рецензент мог пройти по аргументу. Отдельные задачи — локализация производства в РФ, уполномоченный представитель по российским правилам регистрации, декларация и свидетельство о государственной регистрации на косметику, дезсредства и другую продукцию из этих перечней.",
          "MedRegAtlas 为欧盟医疗器械准备并审阅技术文档，包括预期用途、临床评价与性能评价、风险管理，以及支撑这些内容的质量管理体系。行文的目的，是让审评人员能顺着论证往下读。另有三类工作：在俄罗斯落地生产、按俄罗斯注册规则设立授权代表，以及化妆品、消毒剂和相关清单内其他产品的符合性声明与国家注册。",
        )}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/contact" className="inline-flex min-h-11 items-center bg-stamp px-5 text-sm text-stamp-ink">
          {byLang(lang, "Discuss a file", "Обсудить досье", "讨论一份文档")}
        </Link>
        <Link to="/services" className="inline-flex min-h-11 items-center border border-ink px-5 text-sm text-ink">
          {byLang(lang, "How the work is organised", "Что входит в работу", "工作包括什么")}
        </Link>
      </div>

      <section className="mt-16 grid gap-px border border-rule bg-rule sm:grid-cols-3">
        {cards.map(([n, title, text]) => (
          <article key={n} className="bg-sheet p-5">
            <p className="font-display text-stamp">{n}</p>
            <h2 className="mt-2 text-2xl">{title}</h2>
            <p className="mt-2 text-sm text-muted">{text}</p>
          </article>
        ))}
      </section>

      <section className="mt-16">
        <p className="text-xs tracking-[0.18em] text-stamp uppercase">
          {byLang(lang, "Where it starts", "С чего начинают", "从哪里开始")}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl sm:text-4xl">
          {byLang(
            lang,
            "A file review comes before a full rewrite.",
            "Разбор досье идёт раньше полной переписки.",
            "先做文档审阅，整份重写不是起点。",
          )}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {bounds.map((item, i) => (
            <li key={item.title} className="border border-rule bg-sheet p-5">
              <h3 className="text-2xl">{byLang(lang, item.title, item.titleRu, boundZh[i].title)}</h3>
              <p className="mt-2 text-sm text-muted">{byLang(lang, item.text, item.textRu, boundZh[i].text)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <p className="text-xs tracking-[0.18em] text-stamp uppercase">
          {byLang(lang, "The method", "Ход работы", "工作方法")}
        </p>
        <h2 className="mt-3 text-3xl">{byLang(lang, "Four steps.", "Четыре шага.", "四个步骤。")}</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {steps.map((step, i) => (
            <li key={step.n} className="border border-rule p-5">
              <p className="font-display text-stamp">{step.n}</p>
              <h3 className="mt-2 text-2xl">{byLang(lang, step.title, step.titleRu, stepZh[i].title)}</h3>
              <p className="mt-2 text-sm text-muted">{byLang(lang, step.text, step.textRu, stepZh[i].text)}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-6 flex flex-wrap gap-2">
          {standards.map((name) => (
            <li key={name} className="border border-rule px-3 py-1 text-sm text-muted">
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-3xl">{byLang(lang, "Notes", "Заметки", "笔记")}</h2>
          <Link to="/notes" className="text-sm text-muted hover:text-ink">
            {byLang(lang, "All notes", "Все заметки", "全部笔记")}
          </Link>
        </div>
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          {notes.map((note) => (
            <li key={note.slug}>
              <Link
                to="/notes/$slug"
                params={{ slug: note.slug }}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-10 shrink-0 font-display text-stamp">{note.plate}</span>
                <span className="font-display text-xl">
                  {byLang(lang, note.title, note.titleRu, noteZh[note.slug].title)}
                </span>
                <span className="text-sm text-muted sm:ml-auto sm:max-w-sm sm:text-right">
                  {byLang(lang, note.dek, note.dekRu, noteZh[note.slug].dek)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
