import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { notes } from "@/lib/site";
import { noteZh } from "@/lib/copy-zh";
import { byLang, useLang } from "@/lib/lang";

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
  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">{byLang(lang, "Index", "Указатель", "目录")}</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">{byLang(lang, "Notes", "Заметки", "笔记")}</h1>
      <p className="mt-4 max-w-2xl text-muted">
        {byLang(
          lang,
          "Each note explains one point a reviewer of a technical file actually raises: the rule, where files usually break, and what closes the point.",
          "Каждая заметка объясняет один вопрос, который рецензент досье задаёт на самом деле: правило, типичный разрыв и то, чем этот разрыв закрывают.",
          "每篇笔记说明审评人员确实会提出的一个问题：规则是什么，文档通常在哪里断开，以及用什么把它补上。",
        )}
      </p>
      <ul className="mt-10 grid gap-4">
        {notes.map((note) => (
          <li key={note.slug} className="border border-rule bg-sheet p-5">
            <p className="text-xs tracking-[0.16em] text-stamp uppercase">
              {byLang(lang, "Note", "Заметка", "笔记")} {note.plate}
            </p>
            <h2 className="mt-2 text-3xl">
              <Link to="/notes/$slug" params={{ slug: note.slug }} className="hover:text-stamp">
                {byLang(lang, note.title, note.titleRu, noteZh[note.slug].title)}
              </Link>
            </h2>
            <p className="mt-2 max-w-2xl text-muted">{byLang(lang, note.dek, note.dekRu, noteZh[note.slug].dek)}</p>
          </li>
        ))}
      </ul>
    </SiteShell>
  );
}
