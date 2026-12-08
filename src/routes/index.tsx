import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { notes } from "@/lib/site";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MedRegAtlas — device files that name one device" },
      { name: "description", content: "MedRegAtlas writes and reviews EU medical device technical files: intended purpose, MDR, IVDR, ISO 13485 and ISO 14971." },
    ],
  }),
  component: Home,
});

function Home() {
  const { lang } = useLang();
  const ru = lang === "ru";
  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">{ru ? "Пластина 00 — практика" : "Plate 00 — the practice"}</p>
      <h1 className="mt-4 max-w-3xl text-4xl text-ink sm:text-6xl">{ru ? "Технические досье, которые называют одно устройство." : "Technical files that name one device."}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">{ru ? "MedRegAtlas — практика Антона Баркова по документации медицинских изделий ЕС." : "MedRegAtlas is Anton Barkov’s practice for EU medical device documentation."}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/contact" className="inline-flex min-h-11 items-center bg-stamp px-5 text-sm text-stamp-ink">{ru ? "Написать о досье" : "Write about a file"}</Link>
        <Link to="/notes" className="inline-flex min-h-11 items-center border border-ink px-5 text-sm text-ink">{ru ? "Читать заметки" : "Read the notes"}</Link>
      </div>
    </SiteShell>
  );
}
