export const site = {
  name: "MedRegAtlas",
  domain: "medregatlas.com",
  owner: "Anton Barkov",
  email: "hello@medregatlas.com",
  location: "Working with EU device files",
};

export type Note = {
  slug: string;
  plate: string;
  title: string;
  titleRu: string;
  dek: string;
  dekRu: string;
  search: string;
  body: string[];
  bodyRu: string[];
  checks: string[];
  checksRu: string[];
};

export const notes: Note[] = [
  {
    slug: "mdr",
    plate: "01",
    title: "EU MDR 2017/745",
    titleRu: "EU MDR 2017/745",
    dek: "The file has to prove one intended purpose, not a neighbouring device.",
    dekRu: "Досье должно подтверждать одно назначение, а не соседнее изделие.",
    search: "EU MDR technical documentation clinical evaluation GSPR",
    body: [
      "Regulation (EU) 2017/745 sets the rules for most medical devices placed on the Union market. A longer file is not the requirement. The requirement is to show that the device, as described, is safe and performs as claimed, and to show it with evidence rather than adjectives.",
      "The usual failure is a split file. The label and instructions describe one use. The clinical evaluation investigates a broader or older one, often lifted from an equivalent device. The general safety and performance checklist then says “met” without pointing at the evidence that covers this purpose.",
      "Start with the intended purpose and fix the wording. Classification, clinical strategy, the risk file, labelling, and post-market surveillance all have to use that same sentence. If three sections describe three slightly different devices, the file cannot be closed.",
      "Post-market surveillance is not a folder you open after the certificate. Complaints, literature, and vigilance have to be able to change the risk file and the clinical evaluation. A plan that only collects data, and never says who reads it, will not survive a serious review.",
    ],
    bodyRu: [
      "Регламент (EU) 2017/745 задаёт правила для большинства медицинских изделий на рынке Союза. Более длинное досье само по себе не требуется. Требуется показать, что изделие в описанном виде безопасно и делает заявленное, и показать это доказательствами, а не прилагательными.",
      "Обычный провал — досье, которое разошлось само с собой. Этикетка и инструкция описывают одно применение. Клиническая оценка смотрит шире или в прошлое, часто по эквивалентному изделию. В чек-листе общих требований безопасности и эффективности стоит «выполнено», но ссылки на доказательство именно этого назначения нет.",
      "Начните с назначения и зафиксируйте формулировку. Класс, клиническая стратегия, файл рисков, маркировка и постмаркетинговое наблюдение должны опираться на ту же фразу. Если три раздела описывают три чуть разных изделия, сводить уже нечего.",
      "Постмаркетинговый надзор — не папка, которую открывают после сертификата. Жалобы, литература и сообщения о неблагоприятных событиях должны уметь менять файл рисков и клиническую оценку. План, который только собирает данные и не называет, кто их читает, серьёзной проверки не выдержит.",
    ],
    checks: [
      "Write the intended purpose in one paragraph and stop editing it.",
      "Search the clinical evaluation and the risk file for any use that paragraph does not allow.",
      "Every “met” on the GSPR checklist needs a document, not an impression.",
    ],
    checksRu: [
      "Напишите назначение одним абзацем и перестаньте его править.",
      "Поищите в клинической оценке и в файле рисков применение, которого в этом абзаце нет.",
      "Каждое «выполнено» в чек-листе GSPR должно ссылаться на документ, а не на ощущение.",
    ],
  },
  {
    slug: "ivdr",
    plate: "02",
    title: "IVDR 2017/746",
    titleRu: "IVDR 2017/746",
    dek: "An IVD is not an MDR device with a different cover page.",
    dekRu: "Диагностический набор — не изделие с другой обложкой.",
    search: "IVDR performance evaluation in vitro diagnostic technical documentation",
    body: [
      "Regulation (EU) 2017/746 covers in vitro diagnostic devices. The logic is close to the MDR and the documents are not interchangeable. An IVD proves analytical and clinical performance for a stated purpose: what is detected or measured, in which specimen, for which patient, and what decision the result is allowed to support.",
      "Performance evaluation is the centre of the file. Scientific validity, analytical performance, and clinical performance answer different questions. A literature pack that never states the question, or a study population that does not match the intended patient, leaves the claim unsupported.",
      "Classification under the IVDR is driven by the intended purpose and the risk to the patient and to public health, including companion diagnostics and self-testing. Copying a class from a similar kit without writing the rationale is how files get sent back.",
      "Labelling has to say what the result is for and what it is not for. If the instructions imply a clinical decision the performance data never tested, the device on the market is not the device in the file.",
    ],
    bodyRu: [
      "Регламент (EU) 2017/746 относится к изделиям для диагностики in vitro. Логика близка к MDR, но документы не взаимозаменяемы. Изделие in vitro подтверждает аналитические и клинические характеристики для заявленного назначения: что определяется или измеряется, в каком образце, у какого пациента и какое решение этот результат вправе поддерживать.",
      "Оценка эффективности — центр досье. Научная обоснованность, аналитические характеристики и клиническая эффективность отвечают на разные вопросы. Подборка литературы без сформулированного вопроса или исследование не на той популяции оставляют заявление без опоры.",
      "Класс по IVDR следует из назначения и из риска для пациента и для общественного здоровья, в том числе для сопутствующей диагностики и самотестирования. Взять класс у похожего набора и не написать обоснование — верный способ получить досье обратно.",
      "Маркировка должна говорить, для чего результат и для чего он не годится. Если инструкция намекает на клиническое решение, которого в данных об эффективности нет, на рынке оказывается не то изделие, что описано в досье.",
    ],
    checks: [
      "State the analyte, specimen, user, and decision the result supports.",
      "Keep scientific validity, analytical performance, and clinical performance in separate arguments.",
      "Check that the instructions do not promise a use the performance data do not cover.",
    ],
    checksRu: [
      "Назовите аналит, образец, пользователя и решение, которое результат поддерживает.",
      "Научную обоснованность, аналитические характеристики и клиническую эффективность держите отдельными аргументами.",
      "Проверьте, что инструкция не обещает применение, которого в данных об эффективности нет.",
    ],
  },
  {
    slug: "iso-13485",
    plate: "03",
    title: "ISO 13485",
    titleRu: "ISO 13485",
    dek: "A quality system is the record of decisions, not a set of unused procedures.",
    dekRu: "Система качества — это запись решений, а не набор процедур, которыми не пользуются.",
    search: "ISO 13485 quality management system medical devices design controls CAPA",
    body: [
      "ISO 13485 is the quality management standard medical device manufacturers are expected to work to. It sits on the ideas of ISO 9001 and adds the controls a device file actually needs: design and development, purchasing, production, complaint handling, and the records that show each of those happened.",
      "Auditors do not fail you for a missing logo on a procedure. They fail you for the gap between the procedure and the device. Design inputs that do not trace to the intended purpose, a supplier file that never defines what “critical” means, or a CAPA that closes with “training completed” and no check that the problem stopped — those are the findings.",
      "Management review is where the system is examined. If the inputs are a stack of charts nobody questions, the review does not examine the system. Put complaints, audit results, supplier problems, and the regulatory changes that affect this device on the agenda.",
      "The technical documentation and the QMS are one system. A design and development file that cannot be walked from input to output to verification will not be rescued by a well-formatted quality manual.",
    ],
    bodyRu: [
      "ISO 13485 — стандарт системы менеджмента качества, по которому работают производители медицинских изделий. Он опирается на ISO 9001 и добавляет то, без чего досье не живёт: проектирование и разработку, закупки, производство, работу с жалобами и записи о том, что это действительно было.",
      "Аудитора не смущает отсутствие логотипа на процедуре. Его смущает разрыв между процедурой и изделием. Входные данные проектирования, которые не прослеживаются к назначению. Файл поставщика, где не сказано, что значит «критичный». CAPA, закрытая фразой «обучение проведено», без проверки, что проблема прекратилась. Это и есть несоответствия.",
      "Анализ со стороны руководства — место, где систему проверяют. Если на вход кладут графики, которые никто не оспаривает, система не проверяется. В повестку должны входить жалобы, результаты аудитов, проблемы поставщиков и регуляторные изменения по этому изделию.",
      "Техническая документация и СМК — одна система. Файл проектирования и разработки, по которому нельзя пройти от входа к выходу и к верификации, не спасёт аккуратно свёрстанное руководство по качеству.",
    ],
    checks: [
      "Trace one design input back to the intended purpose and forward to a test.",
      "Name which suppliers are critical and what you actually check.",
      "Read the last CAPA: did anyone confirm the problem had stopped, or was training merely recorded?",
    ],
    checksRu: [
      "Проследите один вход проектирования назад к назначению и вперёд к тесту.",
      "Назовите, какие поставщики критичны и что вы реально проверяете.",
      "Прочитайте последнюю CAPA: подтвердили, что проблема прекратилась, или только зафиксировали обучение?",
    ],
  },
  {
    slug: "iso-14971",
    plate: "04",
    title: "ISO 14971",
    titleRu: "ISO 14971",
    dek: "Risk management is a living argument, not a spreadsheet left behind at design freeze.",
    dekRu: "Управление рисками — живой аргумент, а не таблица, застывшая в момент заморозки конструкции.",
    search: "ISO 14971 risk management medical devices residual risk benefit-risk",
    body: [
      "ISO 14971 is how a manufacturer identifies hazards, estimates and evaluates risk, controls it, and decides whether the residual risk is acceptable. The standard does not reward a long hazard list. It rewards a chain you can follow: hazard, hazardous situation, harm, control, and the evidence that the control works.",
      "Benefit-risk is not a paragraph of optimism at the end. If the clinical benefit is described in one document and the residual risks in another, and they never meet, the conclusion is decorative. The same intended purpose has to sit at the top of both.",
      "Production and post-production information is part of the process, not an appendix. Complaints, nonconformities, and new literature are how you learn whether the risk file was wrong. A file that cannot be updated is already out of date.",
      "Risk controls that exist only as warnings in the instructions are the weakest kind. ISO 14971 puts information for safety last, after design and protective measures. If the hazard can be designed out or guarded against, a sentence in the instructions for use is not a substitute for that earlier control.",
    ],
    bodyRu: [
      "ISO 14971 описывает, как производитель выявляет опасности, оценивает риск, снижает его и решает, приемлем ли остаточный риск. Длинный перечень опасностей сам по себе ничего не даёт. Нужна цепочка, по которой можно пройти: опасность, опасная ситуация, вред, мера и доказательство, что мера работает.",
      "Соотношение пользы и риска — не бодрый абзац в конце. Если польза описана в одном документе, а остаточные риски в другом, и они нигде не встречаются, вывод ничего не решает. В начале обоих документов должно стоять одно и то же назначение.",
      "Сведения с производства и из обращения — часть процесса, а не приложение. Жалобы, несоответствия и новая литература показывают, где оценка риска была неверной. Файл, который нельзя обновить, уже устарел.",
      "Мера, которая существует только как предупреждение в инструкции, — самая слабая. По ISO 14971 информация по безопасности идёт после конструктивных и защитных мер. Если опасность можно убрать конструкцией или закрыть защитой, фраза в инструкции по применению эту более раннюю меру не заменяет.",
    ],
    checks: [
      "Pick one hazard and walk it to a control and a verification record.",
      "Check that residual risk and claimed benefit use the same intended purpose.",
      "Show where a real complaint would change the risk file.",
    ],
    checksRu: [
      "Возьмите одну опасность и дойдите до меры и записи верификации.",
      "Проверьте, что остаточный риск и заявленная польза используют одно назначение.",
      "Покажите, где реальная жалоба изменит файл рисков.",
    ],
  },
  {
    slug: "intended-purpose",
    plate: "05",
    title: "Intended purpose",
    titleRu: "Назначение",
    dek: "One paragraph. The rest of the file has to stay within it.",
    dekRu: "Один абзац. Остальному досье нельзя от него отходить.",
    search: "medical device intended purpose MDR labelling clinical evaluation",
    body: [
      "The intended purpose is the claim the whole file has to stand behind: who the patient is, what the device does, in which setting, who uses it, and what it does not do. Under the MDR it is not a marketing line. It is the scope of the evidence.",
      "Drift usually starts in one of three places. The label is tightened by regulatory affairs, the clinical evaluation is widened by someone copying an equivalent device, or the risk file keeps a hazard from a feature that was deleted two versions ago. None of those people think they changed the device. Together they did.",
      "Write the purpose once, in plain sentences, and quote that text in every other section. If you claim equivalence, argue it against that text, not against a related device that happens to share a material.",
      "If you cannot state what the device is not for, the purpose is not yet defined. Exclusions are part of the purpose. They keep the clinical question and the warnings aligned with the evidence.",
    ],
    bodyRu: [
      "Назначение — заявление, на котором стоит всё досье: кто пациент, что делает изделие, в каких условиях, кто им пользуется и чего оно не делает. По MDR это не строка для рекламы. Это рамка, внутри которой должны лежать доказательства.",
      "Расхождение обычно начинается в одном из трёх мест. Маркировку сужает регуляторный раздел. Клиническую оценку расширяет тот, кто копирует эквивалентное изделие. Файл рисков хранит опасность от функции, которую убрали две версии назад. Каждый уверен, что изделие не менял. Вместе они его изменили.",
      "Напишите назначение один раз, простыми фразами, и пусть остальные разделы его цитируют. Эквивалентность, если вы на неё опираетесь, доказывают относительно этого текста, а не относительно соседнего изделия с тем же материалом.",
      "Если вы не можете сказать, для чего изделие не предназначено, вы ещё не знаете, для чего оно. Исключения — часть назначения. Без них клинический вопрос и предупреждения расходятся с фактом.",
    ],
    checks: [
      "Freeze one paragraph and paste it, unchanged, into the CER and the risk file.",
      "List the uses you are explicitly not claiming.",
      "Delete leftover claims that belonged to the equivalent device.",
    ],
    checksRu: [
      "Зафиксируйте один абзац и вставьте его без изменений в CER и файл рисков.",
      "Перечислите применения, которые вы явно не заявляете.",
      "Удалите оставшиеся заявления, которые принадлежали эквивалентному устройству.",
    ],
  },
  {
    slug: "gspr",
    plate: "06",
    title: "GSPR checklist",
    titleRu: "Чек-лист GSPR",
    dek: "“Met” is not an answer. It is a pointer that has to land on a document.",
    dekRu: "«Выполнено» — не ответ. Это указатель, который должен попасть в документ.",
    search: "MDR GSPR Annex I checklist general safety performance requirements",
    body: [
      "Annex I of the MDR lists the general safety and performance requirements. The checklist is how a manufacturer says, for each one, that it is met or that it does not apply — and, if it does not apply, why. Reviewers treat a bare “met” as unfinished work.",
      "A usable row names the requirement, says whether it applies to this device, points to the document that shows it, and notes anything still open. If the pointer is “see technical file”, the row is empty. The technical file is the whole binder.",
      "Some requirements concern design, some the information supplied with the device, and some clinical evidence. Mixing them in one sentence makes the pointer useless. Split the answer so a reviewer can open one document and see the claim covered.",
      "When a requirement does not apply, write why in one sentence that uses the intended purpose. “Not a sterile device” is a reason. “N/A” is not.",
    ],
    bodyRu: [
      "Приложение I к MDR перечисляет общие требования безопасности и эффективности. Чек-лист — это способ сказать по каждому пункту: выполнено, не применяется или не применяется по такой-то причине. Голое «выполнено» рецензент читает как незаконченную работу.",
      "Нормальная строка называет требование, говорит, относится ли оно к этому изделию, указывает документ, где это видно, и отмечает, что осталось. Ссылка «см. техническое досье» пустая: техническое досье — это вся папка.",
      "Одни требования про конструкцию, другие про информацию для пользователя, третьи про клинические данные. Если смешать их в одном предложении, ссылка бесполезна. Разделите ответ так, чтобы рецензент открыл один документ и увидел, чем заявление закрыто.",
      "Если требование не применяется, напишите почему одним предложением и со ссылкой на назначение. «Изделие не стерильное» — причина. «Неприменимо» без пояснения — нет.",
    ],
    checks: [
      "Open three “met” rows and follow the pointer to a real page.",
      "Rewrite every bare N/A with a one-sentence reason.",
      "Check that the reason uses the same intended purpose as the label.",
    ],
    checksRu: [
      "Откройте три строки «выполнено» и дойдите по указателю до реальной страницы.",
      "Перепишите каждое голое «неприменимо»: причина в одно предложение.",
      "Проверьте, что причина опирается на то же назначение, что и этикетка.",
    ],
  },
  {
    slug: "clinical-evaluation",
    plate: "07",
    title: "Clinical evaluation",
    titleRu: "Клиническая оценка",
    dek: "The question has to match the device you are actually selling.",
    dekRu: "Вопрос должен быть про то изделие, которое вы продаёте.",
    search: "MDR clinical evaluation report CER literature equivalence",
    body: [
      "A clinical evaluation asks whether the device, used as described, produces the benefit claimed at an acceptable risk. It is not a literature review with the product name on the cover. The question, the data, and the conclusion have to be about this purpose.",
      "Equivalence is accepted only within narrow limits. The devices have to be close in clinical, technical, and biological characteristics, and you have to have access to the data the claim rests on. A paragraph that says “similar materials” is not an equivalence argument.",
      "If you have your own clinical data, say what was measured, in whom, against what, and what was not shown. Gaps are allowed. Hidden gaps are not. The post-market plan is where the remaining questions are supposed to be answered.",
      "The conclusion should stay plain. Restate the purpose, the benefit that was shown, the residual risks that remain, and the data that would change the answer. Emphatic wording usually hides a gap.",
    ],
    bodyRu: [
      "Клиническая оценка отвечает на вопрос: даёт ли изделие при заявленном применении заявленную пользу при приемлемом риске. Это не обзор литературы с названием продукта на обложке. Вопрос, данные и вывод должны относиться к этому назначению.",
      "Эквивалентность доказывают узко. Изделия должны быть близки по клиническим, техническим и биологическим характеристикам, и у вас должен быть доступ к данным, на которых стоит заявление. Фраза «материалы похожи» аргументом не является.",
      "Если есть собственные клинические данные, напишите, что измеряли, у кого, с чем сравнивали и чего не показали. Пробел допустим. Скрытый пробел — нет. Оставшиеся вопросы должны быть закрыты в постмаркетинговом плане.",
      "Вывод должен быть сухим и точным. Повторите назначение, показанную пользу, оставшиеся остаточные риски и данные, которые изменят ответ. Резкая формулировка обычно закрывает пробел.",
    ],
    checks: [
      "Write the clinical question in one sentence that includes the intended purpose.",
      "If you claim equivalence, name the three characteristics and the data you actually have.",
      "List the gaps and tie each one to a post-market action.",
    ],
    checksRu: [
      "Напишите клинический вопрос одним предложением, которое включает назначение.",
      "Если заявляете эквивалентность, назовите три характеристики и данные, которые у вас действительно есть.",
      "Перечислите пробелы и привяжите каждый к действию после выхода на рынок.",
    ],
  },
  {
    slug: "post-market",
    plate: "08",
    title: "Post-market surveillance",
    titleRu: "Постмаркетинговый надзор",
    dek: "Collecting data is not surveillance. Someone has to be allowed to change the file.",
    dekRu: "Собрать данные — ещё не надзор. Кто-то должен иметь право менять досье.",
    search: "MDR post-market surveillance PMS PMCF vigilance complaints",
    body: [
      "Post-market surveillance is how a manufacturer learns whether the file was right after the device is in use. It covers complaints, vigilance, literature, and, where needed, a post-market clinical follow-up. A plan that only says “we will monitor” is not a plan.",
      "The useful plan names the sources, how often they are read, who reads them, and what happens if a signal appears. A signal that never reaches the risk file or the clinical evaluation has not been acted on.",
      "PMCF is not automatic. If the clinical evaluation left a question open, the follow-up should be aimed at that question. A survey that asks users whether they like the device does not answer a gap in performance data.",
      "Write the loop on one page: input, review, decision, update. If that page cannot be filled with named people and named documents, surveillance is not yet in place.",
    ],
    bodyRu: [
      "Постмаркетинговый надзор — способ проверить, совпало ли досье с тем, как изделие ведёт себя у пользователя. Сюда входят жалобы, сообщения о неблагоприятных событиях, литература и, где нужно, постмаркетинговое клиническое наблюдение (PMCF). План из одной фразы «будем наблюдать» планом не является.",
      "Рабочий план называет источники, как часто их смотрят, кто смотрит и что делают, если появляется сигнал. Сигнал, который не доходит до файла рисков или клинической оценки, для досье не существует.",
      "PMCF не включается само. Если клиническая оценка оставила вопрос открытым, наблюдение должно отвечать именно на него. Опрос «нравится ли изделие» пробел в данных об эффективности не закрывает.",
      "Опишите контур на одной странице: вход, разбор, решение, правка документа. Если на странице нельзя поставить реальные фамилии и реальные документы, надзор пока только обещание.",
    ],
    checks: [
      "Name who reads complaints and how a serious complaint reaches the risk file.",
      "Tie each open clinical question to a specific PMCF action, or close it.",
      "Show the last time the clinical evaluation was actually updated from post-market data.",
    ],
    checksRu: [
      "Назовите, кто читает жалобы и как серьёзная жалоба попадает в файл рисков.",
      "Каждый открытый клинический вопрос привяжите к конкретному действию PMCF или закройте его.",
      "Покажите, когда клиническую оценку в последний раз действительно правили по данным из обращения.",
    ],
  },
  {
    slug: "classification",
    plate: "09",
    title: "Classification",
    titleRu: "Классификация",
    dek: "The class follows the purpose. It is not a number you pick and then justify.",
    dekRu: "Класс следует из назначения. Это не номер, который сначала выбирают, а потом оправдывают.",
    search: "MDR classification rules Annex VIII medical device class",
    body: [
      "Annex VIII of the MDR sets the classification rules. The class is a consequence of the intended purpose, the duration of use, the degree of invasiveness, and whether the device is active. Writing the class first and the purpose second is how files contradict themselves.",
      "Borderline cases need a written rationale, not a feeling. If two rules could apply, say which one you used and why the other does not. A notified body will ask. Having the sentence ready is cheaper than rewriting the file.",
      "Software classification follows the same logic: what decision does the output support, and what is the state of the patient if that decision is wrong. A wellness claim that the instructions quietly turn into a diagnostic is a classification problem, not a wording problem.",
      "Once the class is set, the conformity route follows. Do not describe a self-declaration route for a device the rules place in a higher class. The route and the class have to agree.",
    ],
    bodyRu: [
      "Приложение VIII к MDR задаёт правила классификации. Класс — следствие назначения, длительности применения, степени инвазивности и того, является ли изделие активным. Если сначала пишут класс, а назначение подгоняют потом, досье начинает противоречить само себе.",
      "Пограничный случай нуждается в письменном обосновании, а не в ощущении. Если подходят два правила, напишите, какое взяли и почему второе не подходит. Нотифицированный орган это спросит. Готовая фраза дешевле, чем переписывать досье.",
      "Программное обеспечение классифицируют так же: какое решение поддерживает результат и что будет с пациентом, если решение неверное. Заявление «для здорового образа жизни», которое инструкция незаметно превращает в диагностику, — ошибка класса, а не стиля.",
      "Когда класс выбран, из него следует маршрут оценки соответствия. Не описывайте самодекларирование для изделия, которое правила относят к более высокому классу. Маршрут и класс должны совпадать.",
    ],
    checks: [
      "Write the class after the purpose, and cite the rule you used.",
      "If two rules looked possible, say why one was rejected.",
      "Check that the conformity route matches the class you just wrote.",
    ],
    checksRu: [
      "Напишите класс после назначения и укажите правило, которое использовали.",
      "Если два правила выглядели возможными, скажите, почему одно отвергли.",
      "Проверьте, что маршрут соответствия совпадает с классом, который вы только что написали.",
    ],
  },
  {
    slug: "sgr",
    plate: "10",
    title: "State registration (SGR)",
    titleRu: "Свидетельство о государственной регистрации",
    dek: "An SGR is not a certificate, and it is not a general permit. The list is closed.",
    dekRu: "СГР — не сертификат и не общий допуск. Перечень закрытый.",
    search: "СГР свидетельство о государственной регистрации ТР ТС 009 Решение 299 дезсредства косметика БАД",
    body: [
      "A certificate of state registration is issued against a closed list. It is not a certificate from a certification body, and it does not stand in for a declaration where the regulation asks for one.",
      "For cosmetics under TR CU 009/2011 the usual document is a declaration of conformity. State registration is for the products in Annex 12: children’s cosmetics, artificial tanning, skin lightening, tattoo cosmetics, intimate cosmetics, chemical hair colouring and perming, depilation, and some oral-hygiene products. The regulation does not require a certificate.",
      "Disinfectants are not cosmetics. They are registered under Decision No. 299 of the Customs Union Commission, through Rospotrebnadzor. The same section of the list covers household chemicals, materials for drinking water, articles in contact with food, and adult hygiene items. Other regulations require state registration for food supplements, specialised food, new food additives, and some children’s goods. Ordinary adult cosmetics, ordinary packaged water, toys, and medicines are not on these lists.",
      "A voluntary certificate, if the market asks for one, sits on top and replaces none of the mandatory documents. The applicant signs the declaration. The authority issues the state registration. This practice issues neither.",
    ],
    bodyRu: [
      "Свидетельство о государственной регистрации выдают по закрытому перечню. Это не сертификат органа по сертификации и не замена декларации там, где регламент требует именно её.",
      "Для косметики по ТР ТС 009/2011 обычный документ — декларация соответствия. СГР нужно продукции из приложения 12: детской, для загара, отбеливания кожи, татуажа, интимной, для химического окрашивания и завивки волос, для депиляции и части средств гигиены полости рта. Обязательного сертификата регламент не предусматривает.",
      "Дезсредства — не косметика. Их регистрируют по Решению Комиссии Таможенного союза № 299, через Роспотребнадзор. Тот же раздел перечня закрывает бытовую химию, материалы для питьевой воды, изделия в контакте с пищей и гигиену для взрослых. По другим регламентам СГР требуют БАД, специализированное питание, новые пищевые добавки и часть детских изделий. Обычная взрослая косметика, обычная упакованная вода, игрушки и лекарства в эти перечни не входят.",
      "Добровольный сертификат, если его просит рынок, идёт поверх и ни один обязательный документ не заменяет. Декларацию подписывает заявитель. СГР выдаёт уполномоченный орган. Эта практика не выдаёт ни того, ни другого.",
    ],
    checks: [
      "Match the claim to the list: Annex 12 of TR CU 009, Section II of Decision No. 299, or the specific regulation.",
      "Do not call an SGR a certificate, and do not put a voluntary certificate in place of the mandatory form.",
      "For a disinfectant, check that disinfection is actually claimed. Without that claim the route may be different.",
    ],
    checksRu: [
      "Сверьте заявление с перечнем: приложение 12 ТР ТС 009, раздел II Решения № 299 или конкретный регламент.",
      "Не называйте СГР сертификатом и не ставьте добровольный сертификат вместо обязательной формы.",
      "Для дезсредства проверьте, что обеззараживание действительно заявлено. Без этого заявления маршрут может быть другим.",
    ],
  },
];

export const services = [
  {
    id: "review",
    title: "File review",
    titleRu: "Разбор досье",
    text: "Read an existing technical file and state where the intended purpose, the clinical or performance evidence, the risk file, and the labelling have diverged. The deliverable is a short list of what has to change, not a rewritten file.",
    textRu: "Читаю готовое техническое досье и указываю, где разошлись назначение, клинические данные или данные об эффективности, файл рисков и маркировка. На выходе короткий список изменений, а не переписанное досье.",
  },
  {
    id: "writing",
    title: "Writing the core arguments",
    titleRu: "Написание ключевых аргументов",
    text: "Draft the intended purpose, the clinical or performance evaluation narrative, the benefit-risk conclusion, and the GSPR cross-references so they describe one device. The manufacturer still owns the data and the decisions.",
    textRu: "Черновик назначения, текста клинической оценки или оценки эффективности, вывода о соотношении пользы и риска и ссылок в чек-листе GSPR — так, чтобы всё описывало одно изделие. Данные и решения остаются у производителя.",
  },
  {
    id: "qms",
    title: "QMS that matches the device",
    titleRu: "СМК под конкретное изделие",
    text: "Look at design controls, supplier controls, complaint handling, and CAPA against the device you actually make. The aim is a trail an auditor can walk, not a new set of procedure titles.",
    textRu: "Смотрю управление проектированием, поставщиками, жалобами и CAPA на фоне изделия, которое вы действительно выпускаете. Нужен след, по которому пройдёт аудитор, а не новый набор названий процедур.",
  },
  {
    id: "prep",
    title: "Review preparation",
    titleRu: "Подготовка к проверке",
    text: "Before a notified body or internal audit, walk the file as a reviewer would. Find the questions that will be asked and the pages that do not yet answer them.",
    textRu: "Перед проверкой нотифицированного органа или внутренним аудитом читаю досье так, как его прочитал бы рецензент. Собираю вопросы, которые зададут, и страницы, которые на них пока не отвечают.",
  },
  {
    id: "localisation",
    title: "Localising production in Russia",
    titleRu: "Локализация производства в РФ",
    text: "When manufacturing moves to a site in the Russian Federation, the file, the labelling, and the quality system have to name that site. Resolution No. 719 asks whether the operations that earn localisation points are actually done there; the registration rules ask the same of the dossier. I set out what changes in the technical documentation, the quality agreement, and the procedures at the Russian site. A registration decision, and inclusion in the industrial-products register, are not offered.",
    textRu: "Если выпуск переносят на площадку в Российской Федерации, в досье, на маркировке и в системе качества должна стоять именно она. Постановление № 719 смотрит, выполняются ли на этой площадке операции, за которые начисляют баллы локализации; правила регистрации спрашивают то же у досье. Показываю, что меняется в технической документации, в соглашении о качестве и в процедурах площадки. Решение регистрирующего органа и включение в реестр промышленной продукции не обещаю.",
  },
  {
    id: "ar",
    title: "Authorised representative",
    titleRu: "Формирование УПП",
    text: "Under the Russian registration rules (Resolution No. 1684), a foreign manufacturer must appoint an authorised representative: a legal entity or a sole trader resident in the Russian Federation. This is not the EU authorised representative of MDR Article 11. I draft the authorisation, the list of duties, and check that the same name is used in the file and on the labelling. This practice does not itself become the representative, and a registration decision is not offered.",
    textRu: "По правилам регистрации медицинских изделий (постановление № 1684) иностранный изготовитель назначает уполномоченного представителя: юридическое лицо или индивидуального предпринимателя — резидента Российской Федерации. Это не уполномоченный представитель по статье 11 MDR. Готовлю доверенность, перечень обязанностей и сверку: в досье и на маркировке должно стоять одно и то же лицо. Сам представителем не становлюсь. Решение регистрирующего органа не обещаю.",
  },
  {
    id: "conformity",
    title: "Declaration and state registration",
    titleRu: "Декларация и СГР",
    text: "For cosmetics under TR CU 009/2011 the usual document is a declaration of conformity. Products on the regulation’s list, including children’s cosmetics, go to state registration instead. Disinfectants are not cosmetics: the mandatory document is a certificate of state registration under Decision No. 299 of the Customs Union Commission, issued through Rospotrebnadzor. The same form covers household chemicals, materials in contact with drinking water or food, adult hygiene items, and, under other regulations, food supplements, specialised food, and certain children’s goods. I prepare the composition, the labelling, the intended use, and the evidence each route actually asks for. A voluntary certificate, if one is wanted, sits on top and does not replace either document. The declaration is yours to sign. State registration is decided by the authority, not by this practice.",
    textRu: "Для косметики по ТР ТС 009/2011 обычный документ — декларация соответствия. Продукция из перечня регламента, в том числе детская, идёт на государственную регистрацию. Дезсредства — не косметика: обязательный документ — свидетельство о государственной регистрации по Решению Комиссии Таможенного союза № 299, через Роспотребнадзор. Та же форма закрывает бытовую химию, материалы для питьевой воды и контакта с пищей, гигиену для взрослых, а по другим регламентам — БАД, специализированное питание и часть детских изделий. Готовлю состав, маркировку, назначение и доказательства под тот маршрут, который действительно нужен. Добровольный сертификат, если он нужен, идёт поверх и ни один из этих документов не заменяет. Декларацию подписываете вы. СГР выдаёт орган, не эта практика.",
  },
];

export const steps = [
  {
    n: "01",
    title: "Fix the intended purpose",
    titleRu: "Фиксируем назначение",
    text: "One paragraph, including what the device is not for. The other sections are checked against that wording.",
    textRu: "Один абзац, включая то, для чего изделие не предназначено. Остальные разделы сверяют с этой формулировкой.",
  },
  {
    n: "02",
    title: "Compare the sections",
    titleRu: "Сверяем разделы",
    text: "Labelling, clinical or performance evidence, the risk file, and the GSPR cross-references are read together. Differences are recorded.",
    textRu: "Маркировку, клинические данные или данные об эффективности, файл рисков и перекрёстные ссылки GSPR читают вместе. Расхождения записывают.",
  },
  {
    n: "03",
    title: "Draft what was agreed",
    titleRu: "Пишем согласованное",
    text: "Drafts cover only the arguments that were agreed. The manufacturer keeps the data, the decisions, and the signature.",
    textRu: "Черновик покрывает только согласованные аргументы. Данные, решения и подпись остаются у производителя.",
  },
  {
    n: "04",
    title: "Read it as a reviewer",
    titleRu: "Читаем как рецензент",
    text: "The questions a notified body or an auditor is likely to ask are listed, together with the pages that do not yet answer them.",
    textRu: "Записывают вопросы, которые, скорее всего, задаст нотифицированный орган или аудитор, и страницы, которые на них ещё не отвечают.",
  },
];

export const bounds = [
  {
    title: "What you get",
    titleRu: "Что на выходе",
    text: "A short list of where the file has diverged, or a draft of the core arguments so that they describe one device. The file is not rewritten in full.",
    textRu: "Короткий список мест, где досье разошлось, или черновик ключевых аргументов так, чтобы они описывали одно изделие. Досье целиком не переписывается.",
  },
  {
    title: "What stays with you",
    titleRu: "Что остаётся у вас",
    text: "Test data, clinical decisions, and the signature on the file. This practice does not replace the manufacturer and does not promise a certificate.",
    textRu: "Данные испытаний, клинические решения и подпись на досье. Практика не заменяет производителя и не обещает сертификат.",
  },
  {
    title: "How to start",
    titleRu: "С чего начать",
    text: "Write which regulation applies, and where the file does not hold together. Do not attach confidential reports in the first note.",
    textRu: "Напишите, под каким регламентом изделие и где текст не сходится. Конфиденциальные отчёты в первое письмо не вкладывайте.",
  },
];

export const standards = ["MDR 2017/745", "IVDR 2017/746", "ISO 13485", "ISO 14971", "GSPR", "PMS", "PP RF 719", "PP RF 1684", "TR CU 009", "Decision 299"];

export function noteBySlug(slug: string) {
  return notes.find((n) => n.slug === slug);
}
