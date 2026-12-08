import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { services, steps, bounds } from "@/lib/site";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — MedRegAtlas" },
      {
        name: "description",
        content: "File review, core regulatory writing, QMS alignment, and review preparation for EU medical devices.",
      },
    ],
  }),
  component: Services,
});

function Services() {
  const { lang } = useLang();
  const ru = lang === "ru";
  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">{ru ? "Практика" : "The practice"}</p>
      <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">
        {ru ? "В чём состоит работа." : "What the work actually is."}
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        {ru
          ? "Четыре вида работы. Ни один не заменяет производителя: данные, решения и подпись остаются у вас. Задача — чтобы досье описывало одно изделие и выдерживало вопросы рецензента."
          : "Four kinds of work. None of them replaces the manufacturer: the data, the decisions, and the signature stay with you. The job is to make the file describe one device and survive the questions."}
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {services.map((item, i) => (
          <li key={item.id} className="border border-rule bg-sheet p-5">
            <p className="font-display text-stamp">0{i + 1}</p>
            <h2 className="mt-2 text-2xl">{ru ? item.titleRu : item.title}</h2>
            <p className="mt-2 text-sm text-muted">{ru ? item.textRu : item.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <Link to="/contact" className="inline-flex min-h-11 items-center bg-stamp px-5 text-sm text-stamp-ink">
          {ru ? "Обсудить досье" : "Discuss a file"}
        </Link>
      </div>

      <section className="mt-16">
        <h2 className="text-3xl">{ru ? "Границы." : "The edges."}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {bounds.map((item) => (
            <li key={item.title} className="border border-rule bg-sheet p-5">
              <h3 className="text-2xl">{ru ? item.titleRu : item.title}</h3>
              <p className="mt-2 text-sm text-muted">{ru ? item.textRu : item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl">{ru ? "Как идёт работа" : "How the work proceeds"}</h2>
        <ol className="mt-6 divide-y divide-rule border-y border-rule">
          {steps.map((step) => (
            <li key={step.n} className="grid gap-1 py-4 sm:grid-cols-[3rem_1fr_2fr] sm:items-baseline sm:gap-6">
              <span className="font-display text-stamp">{step.n}</span>
              <span className="font-display text-xl">{ru ? step.titleRu : step.title}</span>
              <span className="text-sm text-muted">{ru ? step.textRu : step.text}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl text-sm text-muted">
          {ru
            ? "Сертификат не обещается: его выдаёт нотифицированный орган. Работа заканчивается там, где досье читается как описание одного изделия."
            : "A certificate is not offered. The notified body decides. The work ends when the file can be read as a description of one device."}
        </p>
      </section>
    </SiteShell>
  );
}
