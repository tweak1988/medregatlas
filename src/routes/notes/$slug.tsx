import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { noteBySlug, notes } from "@/lib/site";
import { noteZh } from "@/lib/copy-zh";
import { byLang, useLang } from "@/lib/lang";

export const Route = createFileRoute("/notes/$slug")({
  loader: ({ params }) => {
    const note = noteBySlug(params.slug);
    if (!note) throw notFound();
    return { note };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.note.title} — MedRegAtlas` },
          { name: "description", content: `${loaderData.note.dek} ${loaderData.note.search}` },
        ]
      : [{ title: "Note — MedRegAtlas" }],
  }),
  component: NotePage,
  notFoundComponent: MissingNote,
});

function MissingNote() {
  const { lang } = useLang();
  return (
    <SiteShell>
      <h1 className="text-4xl">
        {byLang(lang, "This note is not in the set.", "Такой заметки нет.", "没有这一篇笔记。")}
      </h1>
      <Link to="/notes" className="mt-6 inline-block text-stamp">
        {byLang(lang, "Back to the notes", "Ко всем заметкам", "返回全部笔记")}
      </Link>
    </SiteShell>
  );
}

function NotePage() {
  const { note } = Route.useLoaderData();
  const { lang } = useLang();
  const zh = noteZh[note.slug];
  const others = notes.filter((n) => n.slug !== note.slug).slice(0, 3);
  const body = byLang(lang, note.body, note.bodyRu, zh.body);
  const checks = byLang(lang, note.checks, note.checksRu, zh.checks);
  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">
        {byLang(lang, "Note", "Заметка", "笔记")} {note.plate}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">{byLang(lang, note.title, note.titleRu, zh.title)}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{byLang(lang, note.dek, note.dekRu, zh.dek)}</p>
      <div className="mt-8 max-w-2xl space-y-5 text-base">
        {body.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
      <h2 className="mt-10 text-2xl">{byLang(lang, "In short", "Коротко", "简要")}</h2>
      <ul className="mt-4 max-w-2xl space-y-2">
        {checks.map((c) => (
          <li key={c} className="border-l-2 border-stamp pl-4">
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-wrap gap-3">
        <Link to="/contact" className="inline-flex min-h-11 items-center bg-stamp px-5 text-sm text-stamp-ink">
          {byLang(lang, "Discuss a file", "Обсудить досье", "讨论一份文档")}
        </Link>
        <Link to="/notes" className="inline-flex min-h-11 items-center border border-ink px-5 text-sm">
          {byLang(lang, "All notes", "Все заметки", "全部笔记")}
        </Link>
      </div>
      <ul className="mt-10 divide-y divide-rule border-t border-rule text-sm">
        {others.map((n) => (
          <li key={n.slug} className="py-3">
            <Link to="/notes/$slug" params={{ slug: n.slug }} className="hover:text-stamp">
              <span className="mr-3 font-display text-stamp">{n.plate}</span>
              {byLang(lang, n.title, n.titleRu, noteZh[n.slug].title)}
            </Link>
          </li>
        ))}
      </ul>
    </SiteShell>
  );
}
