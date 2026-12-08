# Контракт интерфейса Atlas Professional
Редакция UI-01, поправка RV-01, 08.12.2026. Автор: Grok. Ветка grok/atlas-ui.

## RV-01 delta (English)
- `details.nav-more` is closed on first load. Do not add `open`. If the current page is inside More, the `details` carries `class="section-here"` and the summary is underlined. The summary does not use `aria-current`.
- `aria-current="page"` is only the actual current page. On an insight article the Insights link uses `class="section-active"` instead. The insights index still uses `aria-current="page"`.
- Homepage: section headings stay `h2`. A group title inside `.group` is `h3`. A story title inside `.story` is `h3`. Visual size is kept in CSS.
- Catalogue: group `h2`, service title `h3`, result line `h4.result`. The ten `id`s and the card sentences are unchanged.
- Breadcrumb is an ordered list. Separators are `<span class="sep" aria-hidden="true">/</span>` so they are not spoken. The last item keeps `aria-current="page"`.

## Токены
ChatGPT может опираться на эти классы при сборке страниц услуг. Новые страницы по-прежнему обязаны работать и со старыми классами, если этот файл ещё не влит.

## Токены
Заданы в `site/assets/style.css` на `:root`.

| Токен | Значение | Назначение |
|---|---|---|
| `--navy` | `#10293d` | Hero, закрывающий блок, бренд |
| `--teal` | `#086e70` | Ссылки, основная кнопка на светлом фоне |
| `--aqua` | `#63d6c7` | Кнопка и кикер на тёмном фоне |
| `--ink` | `#172e3e` | Текст |
| `--muted` | `#465d6b` | Вторичный текст |
| `--paper` | `#f5f8fa` | Фон страницы |
| `--line` | `#cbd9df` | Рамки |
| `--focus` | `#b65b00` | Обводка фокуса на светлом |
| `--focus-on-dark` | `#f5d276` | Обводка фокуса на тёмном hero и блоке `.end` |
| `--container` | `1140px` | Ширина `.wrap` |

Системные шрифты, без внешних запросов. Для `lang=zh-Hans` отключены uppercase и letter-spacing у заголовков и кикеров.

## Графика
`site/assets/atlas.svg` — оригинальная схема маршрута из четырёх узлов на сетке. Декоративная: в разметке `<img class="atlas" alt="">`. Не заменяет текст.

## Шапка
Логотип ведёт на главную языка. Контакт — отдельная кнопка, не пункт меню. Язык сохраняет эквивалентный маршрут. Вторичные разделы (проектные решения, партнёрство, FAQ) внутри `details`, без JavaScript.

```html
<header>
  <div class="wrap head">
    <a class="brand" href="../../"><img src="../../../assets/favicon.svg" alt="" width="38" height="38">MedReg Atlas</a>
    <div class="lang"><!-- текущий язык: span aria-current="true"; остальные: a с lang и hreflang --></div>
    <a class="button head-cta" href="../../contact/">Контакты</a>
  </div>
  <nav class="wrap nav" aria-label="Основная навигация">
    <a href="../../services/">Услуги</a>
    <a href="../../markets/">Рынки</a>
    <a href="../../industries/">Отрасли</a>
    <a href="../../insights/" aria-current="page">Аналитика</a>
    <a href="../../expertise/">О нас</a>
    <details class="nav-more">
      <summary>Ещё</summary>
      <div class="more-panel">
        <a href="../../cases/">Проектные решения</a>
        <a href="../../partnership/">Партнёрство</a>
        <a href="../../faq/">Вопросы</a>
      </div>
    </details>
  </nav>
</header>
```

Текущая страница: `aria-current="page"` только на ссылке этой страницы. Раздел «Аналитика» на странице статьи подсвечивается классом `section-active`, без `aria-current`. Если открыта страница из «Ещё», у `details` стоит класс `section-here`, атрибута `open` нет. На странице контакта `aria-current` стоит на кнопке `.head-cta`.

Подписи EN: Services, Markets, Industries, Insights, About, More, Contact. ZH: 服务, 市场, 行业, 专业洞察, 关于我们, 更多, 联系.

Глубина префикса: `""` на главной языка, `../` на разделе, `../../` на статье.

## Строка предпросмотра
Класс `.preview` не убирать, пока release gate закрыт. Текст не обещает открытый приём.

## Хлебные крошки
Не ставятся на главную языка. На разделе: Главная → текущий раздел. На статье аналитики: Главная → Аналитика → заголовок H1.

```html
<nav class="wrap crumb" aria-label="Навигационная цепочка">
  <ol>
    <li><a href="../../">Главная</a></li>
    <li><span class="sep" aria-hidden="true">/</span><a href="../../insights/">Аналитика</a></li>
    <li><span class="sep" aria-hidden="true">/</span><span aria-current="page">Заголовок</span></li>
  </ol>
</nav>
```

EN `aria-label="Breadcrumb"`. ZH `aria-label="面包屑导航"`.

## Главная
Порядок секций: тёмный `.hero` + `.hero-grid` (текст и atlas.svg), полоса `.standards`, три `.group`, рынки `.market-grid`, профиль, три материала, тёмный `.end`.

Два основных действия в hero: контакт и каталог. Кнопка контакта ведёт на существующую страницу и не обещает отправку формы.

Полоса регламентов — подписи областей работы, с явной оговоркой, что это не сертификаты.

## Каталог услуг
Три группы, десять прежних `id`:

| Группа | id |
|---|---|
| Регистрация и выход на рынок | `registration`, `eu`, `ar` |
| Качество и производство | `qms`, `inspection`, `lab`, `localisation` |
| Соответствие и безопасность продукции | `software`, `pms`, `conformity` |

```html
<section class="group">
  <p class="group-kicker">01</p>
  <h2>Регистрация и выход на рынок</h2>
  <div class="grid">
    <article class="card" id="registration"><h3>…</h3>…<h4 class="result">Результат проекта</h4>…</article>
  </div>
</section>
```

Заголовок группы остаётся `h2`. Заголовок услуги — `h3`. Строка результата — `h4.result`. Размер карточки задаёт CSS, текст не менялся.

Маршруты `/{lang}/services/{slug}/` в этой ветке **не ссылаются**: страниц ещё нет, статический checker отклоняет отсутствующий путь. Зависимость от content PR. После появления страниц интегратор заменяет якорь на прямой URL и оставляет якорь как вход.

## Карточки рынков и материалов
Рынки: `id="russia|eaeu|eu"` на существующих карточках `site/{lang}/markets/`.
Материалы: сетка `.journal-index` на индексе аналитики; статья — `article.note-body.journal`. Внутренний hero — `.hero.compact`.

## Футер
Три колонки: представление, основные разделы, дополнительные и правовая ссылка. Смысл privacy-страниц не меняется; меняется только оболочка.

## Адаптив
- до 900px: hero, рынки и футер в одну колонку; панель «Ещё» в потоке документа и закрыта, пока её не откроют;
- до 480px: меньше вертикальных полей;
- цель нажатия меню, языка и кнопок: min-height 44px;
- печать скрывает шапку, крошки, кнопки и декоративный атлас.

## Совместимость
Сохранены классы `wrap`, `head`, `nav`, `lang`, `preview`, `hero`, `section`, `card`, `text`, `callout`, `button`, `actions`, `foot`, `skip`, `main#main`. Новые: `head-cta`, `nav-more`, `more-panel`, `crumb`, `hero-grid`, `atlas`, `hero compact`, `standards`, `group`, `group-kicker`, `result`, `market-grid`, `story`, `journal-index`, `journal`, `band`, `band-muted`, `end`, `lead`.

## Чего нет в контракте
Нет внешних шрифтов, аналитики, форм, скриптов и изменений `site/api`. Соответствие WCAG 2.2 AA не заявлено: контраст и клавиатура в браузере в этой редакции не измерялись.
