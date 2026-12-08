import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";
import { useLang } from "@/lib/lang";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — MedRegAtlas" },
      {
        name: "description",
        content: "How MedRegAtlas handles personal data, including under Russian Federal Law 152-FZ.",
      },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  const { lang } = useLang();
  const ru = lang === "ru";

  useEffect(() => {
    document.title = ru ? "Политика в отношении персональных данных — MedRegAtlas" : "Privacy policy — MedRegAtlas";
  }, [ru]);

  return (
    <SiteShell>
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">{ru ? "Документ" : "Legal"}</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">{ru ? "Политика в отношении персональных данных" : "Privacy policy"}</h1>
      <p className="mt-4 text-sm text-muted">
        {ru
          ? `Оператор: ${site.owner}, физическое лицо. Сайт: ${site.domain}.`
          : `Operator: ${site.owner}, an individual. Site: ${site.domain}.`}
      </p>

      <div className="mt-8 max-w-2xl space-y-4">
        <h2 className="text-2xl">{ru ? "Что собирается" : "What is collected"}</h2>
        <p>
          {ru
            ? "Если вы отправляете форму, оператор получает имя, адрес электронной почты и текст сообщения. Согласие на эту обработку отмечается отдельной галочкой. Выбор по cookie хранится только в вашем браузере: «только необходимые» или «разрешить». Сторонняя аналитика не запускается, пока вы сами не разрешите cookie, и тогда это только счётчик на сервере в России."
            : "If you use the contact form, the operator receives your name, email address, and the text you write. A separate checkbox records that you agreed to that processing. The cookie choice is stored only in your browser, as “necessary only” or “allow”. The site does not run third-party analytics unless you allow cookies, and even then only a counter hosted in Russia."}
        </p>
        <h2 className="text-2xl">{ru ? "Зачем" : "Why"}</h2>
        <p>
          {ru
            ? "Форма обрабатывается только для ответа на обращение. Сообщения не продаются и не используются для рекламного профиля."
            : "The form is processed to answer your enquiry. Nothing else. Messages are not sold and are not used to build an advertising profile."}
        </p>
        <h2 className="text-2xl">{ru ? "Где" : "Where"}</h2>
        <p>
          {ru
            ? "Когда сайт опубликован, персональные данные граждан Российской Федерации сначала записываются на серверах, физически расположенных в России, как того требует Федеральный закон № 152-ФЗ. Оператор уведомляет Роскомнадзор до начала такой обработки."
            : "When the site is published, personal data of people in the Russian Federation is recorded first on servers physically located in Russia, as required by Federal Law No. 152-FZ. The operator notifies Roskomnadzor before that processing starts."}
        </p>
        <h2 className="text-2xl">{ru ? "Срок и ваши права" : "How long, and your rights"}</h2>
        <p>
          {ru
            ? `Данные обращения хранятся, пока нужен ответ и запись о нём, затем удаляются. Можно спросить, что хранится, попросить исправление или отозвать согласие письмом на ${site.email}. Отзыв не отменяет ответ, который уже отправлен.`
            : `Enquiry data is kept only as long as needed to answer and to keep a record of the reply, then deleted. You may ask what is held, ask for a correction, or withdraw consent by writing to ${site.email}. Withdrawal does not undo a reply already sent.`}
        </p>
        <p>
          <Link to="/contact" className="text-stamp">
            {ru ? "Написать" : "Contact"}
          </Link>
        </p>
      </div>
    </SiteShell>
  );
}
