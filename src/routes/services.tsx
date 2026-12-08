import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { services } from "@/lib/site";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — MedRegAtlas" },
      { name: "description", content: "File review, core regulatory writing, QMS alignment, and review preparation for EU medical devices." },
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
      <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">{ru ? "Что именно делается." : "What the work actually is."}</h1>
      <p className="mt-4 max-w-2xl text-muted">{ru ? "Четыре вида работы. Ни одно из них не заменяет производителя: данные, решения и подпись остаются у вас. Задача — чтобы досье описывало одно устройство и выдерживало вопросы." : "Four kinds of work. None of them replaces the manufacturer: the data, the decisions, and the signature stay with you. The job is to make the file describe one device and survive the questions."}</p>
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
        <Link to="/contact" className="inline-flex min-h-11 items-center bg-stamp px-5 text-sm text-stamp-ink">{ru ? "Написать о досье" : "Write about a file"}</Link>
      </div>
    </SiteShell>
  );
}
