import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { notes, bounds, steps, standards } from "@/lib/site";
import { useLang } from "@/lib/lang";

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
  const ru = lang === "ru";
  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">{ru ? "Практика" : "EU regulatory writing"}</p>
      <h1 className="mt-4 max-w-3xl text-4xl text-ink sm:text-6xl">
        {ru ? "Техническая документация об одном изделии." : "Technical documentation that describes one device."}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        {ru
          ? "MedRegAtlas — практика Антона Баркова. Готовлю и проверяю тексты технического досье медицинских изделий для рынка ЕС: назначение, клиническую оценку и оценку эффективности, управление рисками и систему качества. Текст строится так, чтобы рецензент мог пройти по аргументу."
          : "MedRegAtlas is Anton Barkov’s practice. I draft and review technical documentation for EU medical devices: intended purpose, clinical and performance evaluation, risk management, and the quality system that has to support them. The writing is structured so a reviewer can follow the argument."}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/contact" className="inline-flex min-h-11 items-center bg-stamp px-5 text-sm text-stamp-ink">
          {ru ? "Обсудить досье" : "Discuss a file"}
        </Link>
        <Link to="/services" className="inline-flex min-h-11 items-center border border-ink px-5 text-sm text-ink">
          {ru ? "Что входит в работу" : "How the work is organised"}
        </Link>
      </div>

      <section className="mt-16 grid gap-px border border-rule bg-rule sm:grid-cols-3">
        {(ru
          ? [
              ["01", "Сначала рамка", "Назначение фиксируют до того, как пишут остальные разделы."],
              ["02", "Одна цепочка", "Заявление, доказательства, мера по риску и этикетка описывают одно применение."],
              ["03", "Рабочие процедуры", "Процедура, которой никто не следует, не является системой качества."],
            ]
          : [
              ["01", "Scope first", "Fix the intended purpose before the other sections are written."],
              ["02", "One chain", "The claim, the evidence, the risk control, and the label describe the same use."],
              ["03", "Procedures in use", "A procedure that nobody follows is not a quality system."],
            ]
        ).map(([n, t, d]) => (
          <article key={n} className="bg-sheet p-5">
            <p className="font-display text-stamp">{n}</p>
            <h2 className="mt-2 text-2xl">{t}</h2>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </article>
        ))}
      </section>

      <section className="mt-16">
        <p className="text-xs tracking-[0.18em] text-stamp uppercase">{ru ? "С чего начинают" : "Where it starts"}</p>
        <h2 className="mt-3 max-w-2xl text-3xl sm:text-4xl">
          {ru ? "Сначала разбор досье, а не полная переписка." : "Start with a file review, not a full rewrite."}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {bounds.map((item) => (
            <li key={item.title} className="border border-rule bg-sheet p-5">
              <h3 className="text-2xl">{ru ? item.titleRu : item.title}</h3>
              <p className="mt-2 text-sm text-muted">{ru ? item.textRu : item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <p className="text-xs tracking-[0.18em] text-stamp uppercase">{ru ? "Ход работы" : "The method"}</p>
        <h2 className="mt-3 text-3xl">{ru ? "Четыре шага." : "Four steps."}</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {steps.map((step) => (
            <li key={step.n} className="border border-rule p-5">
              <p className="font-display text-stamp">{step.n}</p>
              <h3 className="mt-2 text-2xl">{ru ? step.titleRu : step.title}</h3>
              <p className="mt-2 text-sm text-muted">{ru ? step.textRu : step.text}</p>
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
          <h2 className="text-3xl">{ru ? "Заметки" : "Notes"}</h2>
          <Link to="/notes" className="text-sm text-muted hover:text-ink">
            {ru ? "Все заметки" : "All notes"}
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
                <span className="font-display text-xl">{ru ? note.titleRu : note.title}</span>
                <span className="text-sm text-muted sm:ml-auto sm:max-w-sm sm:text-right">{ru ? note.dekRu : note.dek}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
