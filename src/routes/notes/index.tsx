import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { notes } from "@/lib/site";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/notes/")({
  head: () => ({
    meta: [
      { title: "Notes — MedRegAtlas" },
      {
        name: "description",
        content: "Notes on EU MDR, IVDR, ISO 13485, ISO 14971, the GSPR checklist, clinical evaluation, post-market surveillance, and classification.",
      },
    ],
  }),
  component: NotesIndex,
});

function NotesIndex() {
  const { lang } = useLang();
  const ru = lang === "ru";
  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">{ru ? "Указатель" : "Index"}</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">{ru ? "Заметки" : "Notes"}</h1>
      <p className="mt-4 max-w-2xl text-muted">
        {ru
          ? "Каждая заметка — один вопрос, который рецензент досье задаёт на самом деле. Коротко, чтобы сверять с живым досье, а не складывать в архив."
          : "Each note states one point a reviewer actually raises, shortly enough to check against a live file."}
      </p>
      <ul className="mt-10 grid gap-4">
        {notes.map((note) => (
          <li key={note.slug} className="border border-rule bg-sheet p-5">
            <p className="text-xs tracking-[0.16em] text-stamp uppercase">{ru ? "Заметка" : "Note"} {note.plate}</p>
            <h2 className="mt-2 text-3xl">
              <Link to="/notes/$slug" params={{ slug: note.slug }} className="hover:text-stamp">
                {ru ? note.titleRu : note.title}
              </Link>
            </h2>
            <p className="mt-2 max-w-2xl text-muted">{ru ? note.dekRu : note.dek}</p>
          </li>
        ))}
      </ul>
    </SiteShell>
  );
}
