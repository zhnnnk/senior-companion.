(() => {
  "use strict";

  const STORAGE_LANG_KEY = "sc_ui_lang";
  const STORAGE_SOUND_KEY = "sc_alert_sound";
  const STORAGE_RESOLVED_KEY = "sc_resolved_alerts";
  const FALLBACK_PHONE = "+77000000000";
  const FEED_RENDER_LIMIT = 100;
  const DEFAULT_SLOT_TIMES = ["09:00", "14:00", "20:00", "12:00", "18:00"];

  const I18N = {
    kk: {
      pageTitle: "Senior Companion — Жақындарыңыздың жағдайын бақылау",
      brandSubtitle: "Жақындарыңызға қамқорлық және медперсонал қолдауы",
      loginTab: "Кіру",
      signupTab: "Тіркелу",
      emailLabel: "Электрондық пошта (Email)",
      passwordLabel: "Құпиясөз",
      passwordMinLabel: "Құпиясөз (кемі 6 таңба)",
      loginBtn: "Жүйеге кіру",
      chooseRoleLabel: "Кабинет рөлі",
      roleRelativeTitle: "Туысқан",
      roleRelativeHint: "Жақыныңыздың жағдайы, дәрілері және отбасылық кеңестер",
      roleStaffTitle: "Медперсонал",
      roleStaffHint: "Клиникалық бақылау, сценарийлер және науқастар тізімі",
      fullNameLabel: "Аты-жөніңіз",
      signupPatientLabel: "Қамқорлықтағы жанның аты",
      signupBtn: "Тіркелу және кіру",
      logoutBtn: "Шығу",
      authCheckEmail:
        "Тіркелу сәтті өтті! Егер поштаны растау қосулы болса, хатыңызды тексеріңіз, содан кейін жүйеге кіріңіз.",
      authNoConfig: "web/config.js ішінде SUPABASE_URL және SUPABASE_KEY көрсетілмеген.",
      staffPatientsLabel: "Науқастар:",
      allPatientsBtn: "Барлық науқастар",
      noPatientsYet: "Әзірге науқастар жоқ — төмендегі форма арқылы алғашқы қамқорлықтағы жанды қосыңыз.",
      noReportsYetTitle: "Есептер әлі жоқ",
      noReportsYetDesc: "Таңдалған қамқорлықтағы жан бойынша әзірге бірде-бір есеп түспеді.",
      plansEmptyForPatient: "Бұл қамқорлықтағы жан үшін әзірге кесте жоқ. Жоғарыдағы форма арқылы қосыңыз.",
      contactsEmptyForPatient: "Бұл қамқорлықтағы жан үшін хабарлама алушылар әлі қосылмаған.",
      statusIdle: "Баптауды күтуде",
      statusConnecting: "Қосылуда...",
      statusLive: "Қосылды",
      statusError: "Қосылу қатесі",
      statusNoSdk: "SDK жүктелмеді",
      dayStatusEyebrow: "Күннің ағымдағы мәртебесі",
      patientLabel: "Қамқорлықтағы жан",
      lastContactLabel: "Соңғы байланыс",
      medsTodayLabel: "Бүгін дәрі қабылдау",
      checkinsTodayLabel: "Бүгінгі чек-ин саны",
      noTodayTitle: "Бүгін чек-ин жоқ",
      noTodayLiveDesc:
        "Жақыныңыз ботқа дауыстық немесе мәтіндік хабарлама жібергенде, күн мәртебесі автоматты түрде жаңарады.",
      medsNoData: "Дерек жоқ",
      medsNoDataNote: "Бүгін дәрі туралы әлі айтылмады",
      medsYes: "Ішілді",
      medsYesNote: "Расталды",
      medsNo: "Ішілмеді",
      medsNoNote: "Ұмытылғаны айтылды",
      noCheckinsTodayNote: "Бүгін әзірге хабарлама түспеді",
      dayDistribution: "Күн бойынша үлестірім",
      riskGreen: "Қалыпты",
      riskGreenTitle: "Қалыпты — тыныш күн",
      riskGreenDesc: "Бүгінгі чек-индер тыныш, алаңдататын белгілер байқалмады.",
      riskYellow: "Назар",
      riskYellowTitle: "Назар аударыңыз — хабарласқан жөн",
      riskYellowDesc:
        "Ұмытшақтық, уайымдау, шаршау немесе дәріні өткізіп алу байқалды. Жағдайын сұрап қоңырау шалуды ұсынамыз.",
      riskRed: "Дабыл",
      riskRedTitle: "Дабыл — шұғыл байланыс қажет",
      riskRedDesc: "Қауіпті белгі тіркелді. Жақыныңызбен тез байланысыңыз.",
      speechClear: "Сөйлеуі анық",
      speechSlightlyUnclear: "Сәл анық емес",
      speechSlurred: "Сөйлеуі бұлыңғыр",
      medsBadgeYes: "💊 Дәрі ішілді",
      medsBadgeNo: "💊 Дәрі ішілмеді",
      medsBadgeNull: "Дәрі айтылмады",
      carePlansTitle: "Медперсонал сценарийлері мен кестесі",
      carePlansSubtitle:
        "Бот Алматы уақытымен (Asia/Almaty) дауыстық және мәтіндік сұрау жібереді.",
      staffNameLabel: "Дәрігер / мейірбике",
      patientNameLabel: "Қамқорлықтағы жан",
      patientChatIdLabel: "Қамқорлықтағы жанның Telegram ID-і",
      patientChatIdHint:
        "Қамқорлықтағы жанның Telegram ID-ін білу үшін оның телефонынан ботқа <code>/start</code> жіберіңіз.",
      timeLabel: "Уақыт (Алматы)",
      languageLabel: "Сценарий тілі",
      medsListLabel: "Тағайындалған дәрілер",
      scenarioPromptLabel: "Сұрақтар сценарийі (жағдай, көңіл-күй, еске салу)",
      slotTitle: "Уақыт слоты",
      addSlotBtn: "+ Уақыт қосу",
      removeSlotBtn: "Жою",
      cancelBtn: "Бас тарту",
      savePlanBtn: "Тағайындауды сақтау",
      updatePlanBtn: "Тағайындауды жаңарту",
      plansEmpty:
        "Әзірге тағайындаулар жоқ. Бот өздігінен хабарласуы үшін жоғарыдан кесте қосыңыз.",
      editBtn: "Өзгерту",
      pauseBtn: "Өшіру",
      enableBtn: "Қосу",
      deleteBtn: "Жою",
      almatyLabel: "Алматы",
      tgMissing: "✕ Telegram ID жоқ",
      contactsTitle: "Туысқандарды / алушыларды байланыстыру",
      contactsSubtitle:
        "Туыстары мен медперсонал 🟡 Назар және 🔴 Дабыл кезінде Telegram хабарлама алады.",
      relativeContactsTitle: "Туысқандарды / алушыларды байланыстыру",
      relativeContactsSubtitle:
        "Жақыныңызға көңіл бөлу қажет болғанда, бот сіздің Telegram-ыңызға жылы ескертпе жібереді.",
      settingsDrawerBtn: "⚙️ Баптаулар",
      drawerTitle: "⚙️ Баптаулар",
      drawerContactsTitle: "Туысқандарды / алушыларды байланыстыру",
      drawerContactsSubtitle:
        "Туыстары мен медперсонал 🟡 Назар және 🔴 Дабыл кезінде хабарлама алады.",
      drawerBotTitle: "Хабарламалар және Telegram-бот",
      drawerBotSubtitle:
        "Жаңа хабарламалар тілін таңдап, Telegram Chat ID алу үшін ботты іске қосыңыз.",
      openBotBtn: "✈️ Telegram-ботты ашу (/start)",
      chatIdHint:
        "<strong>Telegram Chat ID</strong> білу үшін ботқа <code>/start</code> жіберіңіз — бот бірден нөміріңізді жібереді.",
      contactRoleLabel: "Алушы рөлі",
      contactLangLabel: "Хабарлама тілі",
      contactNameLabel: "Аты-жөні",
      contactPatientLabel: "Қамқорлықтағы жан (пациент)",
      contactChatIdOptionalLabel: "Telegram Chat ID (міндетті емес)",
      contactEmailOptionalLabel: "Сайтқа кіруге арналған Email (міндетті емес)",
      contactNeedOneChannel: "Туысқанның кем дегенде Telegram Chat ID немесе Email-ін (немесе екеуін де) көрсетіңіз",
      roleRelativeOpt: "Туысы (қамқор қорытынды)",
      roleStaffOpt: "Медперсонал (клиникалық қорытынды)",
      roleRelativeChip: "Туысқан",
      roleStaffChip: "Медперсонал",
      addContactBtn: "Алушыны қосу",
      contactsEmpty: "Алушылар жоқ. Telegram Chat ID нөміріңізді қосыңыз.",
      toggleOn: "Қосу",
      toggleOff: "Өшіру",
      feedTitle: "Соңғы есептер лентасы",
      filterAll: "Барлығы",
      filterRed: "🔴 Дабыл",
      filterYellow: "🟡 Назар",
      filterGreen: "🟢 Қалыпты",
      emptyFilteredTitle: "Мұндай мәртебедегі есептер жоқ",
      emptyFilteredDesc: "Басқа жазбаларды көру үшін басқа сүзгіні таңдаңыз.",
      emptyAllTitle: "Әзірге есептер жоқ",
      emptyAllDesc:
        "Қамқорлықтағы жан Telegram-ботқа хабарлама жібергенде, есептер осында пайда болады.",
      clinicalHeader: "🩺 Медперсоналға арналған ЖИ қорытындысы",
      relativeHeader: "💛 Туыстарына арналған ескертпе",
      transcriptLabel: "Сөздің мәтіндік жазбасы",
      dictionLabel: "Дикция:",
      aiReplyToggle: "Көмекшінің жауабы (Telegram-да дыбысталды)",
      adviceHeader: "Білім базасынан кеңес (memini.ru)",
      todayWord: "Бүгін",
      yesterdayWord: "Кеше",
      defaultSenior: "Қадірлі жан",
      footerNote:
        'Senior Companion · Кеңестер <a href="https://memini.ru" target="_blank" rel="noopener noreferrer">memini.ru</a> білім базасы негізінде жасалады және дәрігердің кеңесін алмастырмайды.',
      toastNewCheckin: "Жаңа чек-ин түсті:",
      toastPlansSaved: "Тағайындаулар кестеге сақталды:",
      toastPlanUpdated: "Дәрігер тағайындауы жаңартылды",
      toastContactSaved: "Хабарлама алушы сақталды",
      // Дабылды өңдеу
      resolveBtn: "✅ Дабыл өңделді",
      resolvingBtn: "Сақталуда...",
      resolvedBadge: "Шешілді",
      resolvedAtText: "Өңделді: {time}",
      resolveSaved: "Дабыл өңделді деп белгіленді",
      resolveSavedLocally:
        "Белгі тек осы браузерде сақталды. Supabase-те supabase/migrations ішіндегі SQL-скриптті орындаңыз.",
      // Жылдам байланыс
      callBtn: "Қоңырау шалу",
      telegramBtn: "Telegram-ға жазу",
      phoneMissingHint: "Телефон нөмірі әлі көрсетілмеген — кестеге қосыңыз.",
      patientPhoneLabel: "Қамқорлықтағы жанның телефоны",
      patientTelegramLabel: "Telegram username / сілтеме",
      contactColumnsMissing:
        "Телефон мен Telegram сақталмады: Supabase-те supabase/migrations ішіндегі SQL-скриптті орындаңыз.",
      // Апталық динамика
      weekTrendTitle: "Апта бойынша жағдай динамикасы",
      weekNoData: "Бұл күні чек-ин болмады",
      weekCheckinsWord: "чек-ин",
      weekPressure: "Қан қысымы",
      weekMood: "Көңіл-күйі",
      weekMeds: "Дәрі",
      weekMedsTaken: "ішілді",
      weekMedsMissed: "өткізілді",
      weekResolved: "өңделді",
      // Шұғыл хабарлама
      emergencyEyebrow: "Шұғыл хабарлама",
      emergencyGoBtn: "Өту / Өңдеу",
      emergencyMore: "Тағы {n} өңделмеген дабыл",
      emergencyClose: "Жабу",
      toastNewAlarm: "🔴 Жаңа дабыл:",
      soundOn: "Дабыл дыбысы қосулы",
      soundOff: "Дабыл дыбысы өшірулі",
    },
    ru: {
      pageTitle: "Senior Companion — Мониторинг состояния близкого",
      brandSubtitle: "Забота о близких и поддержка медперсонала",
      loginTab: "Войти",
      signupTab: "Зарегистрироваться",
      emailLabel: "Электронная почта (Email)",
      passwordLabel: "Пароль",
      passwordMinLabel: "Пароль (минимум 6 символов)",
      loginBtn: "Войти в кабинет",
      chooseRoleLabel: "Роль кабинета",
      roleRelativeTitle: "Родственник",
      roleRelativeHint: "Понятный статус близкого, лекарства и советы для семьи",
      roleStaffTitle: "Медперсонал",
      roleStaffHint: "Клинический мониторинг, сценарии и список пациентов",
      fullNameLabel: "Ваше имя",
      signupPatientLabel: "Имя подопечного",
      signupBtn: "Зарегистрироваться",
      logoutBtn: "Выйти",
      authCheckEmail:
        "Регистрация успешна! Если включено подтверждение email, проверьте почту и затем войдите.",
      authNoConfig: "В web/config.js не заданы SUPABASE_URL и SUPABASE_KEY.",
      staffPatientsLabel: "Пациенты:",
      allPatientsBtn: "Все пациенты",
      noPatientsYet: "Пациентов пока нет — добавьте первого подопечного в форме расписания ниже.",
      noReportsYetTitle: "Отчётов пока нет",
      noReportsYetDesc: "По выбранному подопечному пока не поступало ни одного отчёта.",
      plansEmptyForPatient: "Для выбранного подопечного расписаний пока нет. Добавьте их в форме выше.",
      contactsEmptyForPatient: "Для выбранного подопечного получателей уведомлений пока нет.",
      statusIdle: "Ожидает настройки",
      statusConnecting: "Подключение...",
      statusLive: "Подключено",
      statusError: "Ошибка подключения",
      statusNoSdk: "SDK не загружен",
      dayStatusEyebrow: "Текущий статус дня",
      patientLabel: "Подопечный",
      lastContactLabel: "Последний контакт",
      medsTodayLabel: "Приём лекарств сегодня",
      checkinsTodayLabel: "Чек-инов за сегодня",
      noTodayTitle: "Нет чек-инов за сегодня",
      noTodayLiveDesc:
        "Когда близкий отправит голосовое или текстовое сообщение боту, статус дня обновится автоматически.",
      medsNoData: "Нет данных",
      medsNoDataNote: "Сегодня тема лекарств ещё не упоминалась",
      medsYes: "Приняты",
      medsYesNote: "Подтверждено",
      medsNo: "Не приняты",
      medsNoNote: "Упомянут пропуск",
      noCheckinsTodayNote: "Сегодня сообщений пока не поступало",
      dayDistribution: "Распределение за день",
      riskGreen: "Норма",
      riskGreenTitle: "Норма — спокойный день",
      riskGreenDesc: "Сегодняшние чек-ины спокойные, тревожных признаков не выявлено.",
      riskYellow: "Внимание",
      riskYellowTitle: "Внимание — стоит созвониться",
      riskYellowDesc:
        "Замечены признаки забывчивости, тревожности, усталости или пропуск лекарств. Рекомендуем мягко уточнить самочувствие.",
      riskRed: "Тревога",
      riskRedTitle: "Тревога — требуется связь",
      riskRedDesc: "Зафиксирован тревожный сигнал. Свяжитесь с близким в ближайшее время.",
      speechClear: "Речь чёткая",
      speechSlightlyUnclear: "Лёгкая нечёткость",
      speechSlurred: "Речь смазанная",
      medsBadgeYes: "💊 Лекарства приняты",
      medsBadgeNo: "💊 Лекарства не приняты",
      medsBadgeNull: "Лекарства не упомянуты",
      carePlansTitle: "Сценарии и расписание медперсонала",
      carePlansSubtitle:
        "Бот сам отправляет подопечному голосовой и текстовый опрос по времени Алматы (Asia/Almaty).",
      staffNameLabel: "Врач / медсестра",
      patientNameLabel: "Подопечный",
      patientChatIdLabel: "Telegram ID подопечного",
      patientChatIdHint:
        "Чтобы узнать Telegram ID подопечного, отправьте команду <code>/start</code> боту с его телефона.",
      timeLabel: "Время (Алматы)",
      languageLabel: "Язык сценария",
      medsListLabel: "Назначенные лекарства",
      scenarioPromptLabel: "Сценарий вопросов (самочувствие, эмоции, напоминания)",
      slotTitle: "Временной слот",
      addSlotBtn: "+ Добавить время",
      removeSlotBtn: "Удалить",
      cancelBtn: "Отмена",
      savePlanBtn: "Сохранить назначение",
      updatePlanBtn: "Обновить назначение",
      plansEmpty:
        "Назначений пока нет. Добавьте расписание выше, чтобы бот сам писал подопечному.",
      editBtn: "Изменить",
      pauseBtn: "Отключить",
      enableBtn: "Включить",
      deleteBtn: "Удалить",
      almatyLabel: "Алматы",
      tgMissing: "✕ Нет Telegram ID",
      contactsTitle: "Привязка родственников / получателей",
      contactsSubtitle:
        "Родственники и медперсонал получают оповещения в Telegram при статусах 🟡 Внимание и 🔴 Тревога.",
      relativeContactsTitle: "Привязка родственников / получателей",
      relativeContactsSubtitle:
        "Укажите свой Telegram Chat ID или Email, чтобы получать тёплые уведомления, когда близкому нужно внимание.",
      settingsDrawerBtn: "⚙️ Настройки",
      drawerTitle: "⚙️ Настройки",
      drawerContactsTitle: "Привязка родственников / получателей",
      drawerContactsSubtitle:
        "Родственники и медперсонал получают оповещения при статусах 🟡 Внимание и 🔴 Тревога.",
      drawerBotTitle: "Уведомления и Telegram-бот",
      drawerBotSubtitle:
        "Выберите язык уведомлений и откройте Telegram-бот, чтобы получить свой Chat ID через команду /start.",
      openBotBtn: "✈️ Открыть Telegram-бот (/start)",
      chatIdHint:
        "Чтобы узнать свой <strong>Telegram Chat ID</strong>, отправьте команду <code>/start</code> боту — он сразу пришлёт ваш номер.",
      contactRoleLabel: "Роль получателя",
      contactLangLabel: "Язык уведомлений",
      contactNameLabel: "Имя",
      contactPatientLabel: "Подопечный (пациент)",
      contactChatIdOptionalLabel: "Telegram Chat ID (необязательно)",
      contactEmailOptionalLabel: "Email для входа на сайт (необязательно)",
      contactNeedOneChannel: "Укажите хотя бы Telegram Chat ID или Email родственника (либо оба)",
      roleRelativeOpt: "Родственник (тёплая сводка)",
      roleStaffOpt: "Медперсонал (клиническая сводка)",
      roleRelativeChip: "Родственник",
      roleStaffChip: "Медперсонал",
      addContactBtn: "Добавить получателя",
      contactsEmpty: "Получателей пока нет. Добавьте свой Telegram Chat ID.",
      toggleOn: "Вкл",
      toggleOff: "Выкл",
      feedTitle: "Лента последних отчётов",
      filterAll: "Все",
      filterRed: "🔴 Тревога",
      filterYellow: "🟡 Внимание",
      filterGreen: "🟢 Норма",
      emptyFilteredTitle: "Нет отчётов с таким статусом",
      emptyFilteredDesc: "Попробуйте выбрать другой фильтр, чтобы увидеть остальные записи.",
      emptyAllTitle: "Отчётов пока нет",
      emptyAllDesc:
        "Когда подопечный отправит сообщение боту в Telegram, отчёты появятся здесь автоматически.",
      clinicalHeader: "🩺 Вывод ИИ для медперсонала",
      relativeHeader: "💛 Заметка для родственников",
      transcriptLabel: "Расшифровка речи",
      dictionLabel: "Дикция:",
      aiReplyToggle: "Ответ помощника (озвучен в Telegram)",
      adviceHeader: "Совет из базы знаний (memini.ru)",
      todayWord: "Сегодня",
      yesterdayWord: "Вчера",
      defaultSenior: "Близкий человек",
      footerNote:
        'Senior Companion · Рекомендации формируются на основе базы знаний <a href="https://memini.ru" target="_blank" rel="noopener noreferrer">memini.ru</a> и не заменяют очную консультацию врача.',
      toastNewCheckin: "Получен новый чек-ин:",
      toastPlansSaved: "Сохранено слотов расписания:",
      toastPlanUpdated: "Назначение врача обновлено",
      toastContactSaved: "Получатель уведомлений сохранён",
      // Обработка тревоги
      resolveBtn: "✅ Тревога обработана",
      resolvingBtn: "Сохраняем...",
      resolvedBadge: "Решено",
      resolvedAtText: "Обработано в {time}",
      resolveSaved: "Тревога отмечена как обработанная",
      resolveSavedLocally:
        "Отметка сохранена только в этом браузере. Выполните SQL-скрипт из supabase/migrations в Supabase.",
      // Быстрая связь
      callBtn: "Позвонить",
      telegramBtn: "Написать в Telegram",
      phoneMissingHint: "Номер телефона пока не указан — добавьте его в расписании.",
      patientPhoneLabel: "Телефон подопечного",
      patientTelegramLabel: "Telegram username / ссылка",
      contactColumnsMissing:
        "Телефон и Telegram не сохранены: выполните SQL-скрипт из supabase/migrations в Supabase.",
      // Недельная динамика
      weekTrendTitle: "Динамика состояния за неделю",
      weekNoData: "В этот день чек-инов не было",
      weekCheckinsWord: "чек-ин(ов)",
      weekPressure: "Давление",
      weekMood: "Самочувствие",
      weekMeds: "Лекарства",
      weekMedsTaken: "приняты",
      weekMedsMissed: "пропуск",
      weekResolved: "обработано",
      // Экстренное оповещение
      emergencyEyebrow: "Экстренное оповещение",
      emergencyGoBtn: "Перейти / Обработать",
      emergencyMore: "Ещё {n} необработанных тревог",
      emergencyClose: "Закрыть",
      toastNewAlarm: "🔴 Новая тревога:",
      soundOn: "Звук тревоги включён",
      soundOff: "Звук тревоги выключен",
    },
  };

  function safeStorageGet(k) {
    try {
      return localStorage.getItem(k);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (_) {}
  }

  const state = {
    lang: safeStorageGet(STORAGE_LANG_KEY) === "ru" ? "ru" : "kk",
    authMode: "login",
    user: null,
    profile: null,
    selectedPatient: "all",
    connectionKind: "idle",
    connectionKey: "statusIdle",
    checkins: [],
    carePlans: [],
    contacts: [],
    filter: "all",
    supabaseClient: null,
    realtimeChannel: null,
    pollingTimer: null,
    realtimeFallbackTimer: null,
    newestId: null,
    patientDirectory: [],
    alertQueue: [],
    weekData: [],
    soundEnabled: safeStorageGet(STORAGE_SOUND_KEY) !== "off",
    audioCtx: null,
    localResolutions: loadLocalResolutions(),
    resolvingIds: new Set(),
  };

  function loadLocalResolutions() {
    try {
      const parsed = JSON.parse(safeStorageGet(STORAGE_RESOLVED_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.kk[key] || key;
  }

  function isStaff() {
    return state.profile && state.profile.role === "staff";
  }

  function getRiskMeta(level) {
    const map = {
      green: {
        emoji: "🟢",
        label: t("riskGreen"),
        dayTitle: t("riskGreenTitle"),
        dayDesc: t("riskGreenDesc"),
        toneClass: "tone-green",
        badgeClass: "badge-green",
        priority: 1,
      },
      yellow: {
        emoji: "🟡",
        label: t("riskYellow"),
        dayTitle: t("riskYellowTitle"),
        dayDesc: t("riskYellowDesc"),
        toneClass: "tone-yellow",
        badgeClass: "badge-yellow",
        priority: 2,
      },
      red: {
        emoji: "🔴",
        label: t("riskRed"),
        dayTitle: t("riskRedTitle"),
        dayDesc: t("riskRedDesc"),
        toneClass: "tone-red",
        badgeClass: "badge-red",
        priority: 3,
      },
    };
    return map[level] || map.green;
  }

  function getSpeechMeta(clarity) {
    const map = {
      clear: { label: t("speechClear"), badgeClass: "badge-speech-clear" },
      slightly_unclear: {
        label: t("speechSlightlyUnclear"),
        badgeClass: "badge-speech-slightly_unclear",
      },
      slurred: { label: t("speechSlurred"), badgeClass: "badge-speech-slurred" },
    };
    return map[clarity] || map.clear;
  }

  const els = {
    authScreen: document.getElementById("auth-screen"),
    dashboardShell: document.getElementById("dashboard-shell"),
    authTabLogin: document.getElementById("auth-tab-login"),
    authTabSignup: document.getElementById("auth-tab-signup"),
    authMessage: document.getElementById("auth-message"),
    loginForm: document.getElementById("login-form"),
    loginEmail: document.getElementById("login-email"),
    loginPassword: document.getElementById("login-password"),
    signupForm: document.getElementById("signup-form"),
    signupFullname: document.getElementById("signup-fullname"),
    signupPatient: document.getElementById("signup-patient"),
    signupEmail: document.getElementById("signup-email"),
    signupPassword: document.getElementById("signup-password"),

    langBtns: Array.from(document.querySelectorAll(".lang-btn")),
    connectionBadge: document.getElementById("connection-badge"),
    connectionLabel: document.getElementById("connection-label"),
    userNameDisplay: document.getElementById("user-name-display"),
    userRoleBadge: document.getElementById("user-role-badge"),
    settingsDrawerBtn: document.getElementById("settings-drawer-btn"),
    settingsDrawerOverlay: document.getElementById("settings-drawer-overlay"),
    settingsDrawerClose: document.getElementById("settings-drawer-close"),
    logoutBtn: document.getElementById("logout-btn"),

    staffPatientsBar: document.getElementById("staff-patients-bar"),
    staffPatientsList: document.getElementById("staff-patients-list"),

    dayStatusCard: document.getElementById("day-status-card"),
    dayStatusEmoji: document.getElementById("day-status-emoji"),
    dayStatusTitle: document.getElementById("day-status-title"),
    dayStatusDesc: document.getElementById("day-status-description"),
    seniorNameDisplay: document.getElementById("senior-name-display"),
    lastContactDisplay: document.getElementById("last-contact-display"),

    medsStatusValue: document.getElementById("meds-status-value"),
    medsStatusNote: document.getElementById("meds-status-note"),
    todayCountValue: document.getElementById("today-count-value"),
    todayCountNote: document.getElementById("today-count-note"),

    managementGrid: document.getElementById("management-grid"),
    carePlansPanel: document.getElementById("care-plans-panel"),
    contactsPanelTitle: document.getElementById("contacts-panel-title"),
    contactsPanelSubtitle: document.getElementById("contacts-panel-subtitle"),
    contactRoleField: document.getElementById("contact-role-field"),

    carePlansCount: document.getElementById("care-plans-count"),
    carePlanForm: document.getElementById("care-plan-form"),
    planEditId: document.getElementById("plan-edit-id"),
    planStaffInput: document.getElementById("plan-staff-input"),
    planPatientInput: document.getElementById("plan-patient-input"),
    planPatientChatIdInput: document.getElementById("plan-patient-chatid-input"),
    planLangInput: document.getElementById("plan-lang-input"),
    planSlotsContainer: document.getElementById("plan-slots-container"),
    addPlanSlotBtn: document.getElementById("add-plan-slot-btn"),
    planCancelEditBtn: document.getElementById("plan-cancel-edit-btn"),
    planSubmitBtn: document.getElementById("plan-submit-btn"),
    carePlansList: document.getElementById("care-plans-list"),

    contactsCount: document.getElementById("contacts-count"),
    contactForm: document.getElementById("contact-form"),
    contactRoleInput: document.getElementById("contact-role-input"),
    contactLangInput: document.getElementById("contact-lang-input"),
    contactNameInput: document.getElementById("contact-name-input"),
    contactPatientInput: document.getElementById("contact-patient-input"),
    contactChatIdInput: document.getElementById("contact-chatid-input"),
    contactEmailInput: document.getElementById("contact-email-input"),
    contactValidationMsg: document.getElementById("contact-validation-msg"),
    contactsList: document.getElementById("contacts-list"),

    feedTotalCount: document.getElementById("feed-total-count"),
    reportsFeed: document.getElementById("reports-feed"),
    realtimeToast: document.getElementById("realtime-toast"),
    filterBtns: Array.from(document.querySelectorAll(".filter-btn")),

    emergencyBanner: document.getElementById("emergency-banner"),
    soundToggleBtn: document.getElementById("sound-toggle-btn"),
    patientContactActions: document.getElementById("patient-contact-actions"),
    weekTrendCard: document.getElementById("week-trend-card"),
    weekTrendChart: document.getElementById("week-trend-chart"),
    weekTrendTotal: document.getElementById("week-trend-total"),
    weekTrendTooltip: document.getElementById("week-trend-tooltip"),
    planPatientPhoneInput: document.getElementById("plan-patient-phone-input"),
    planPatientTelegramInput: document.getElementById("plan-patient-telegram-input"),
  };

  function getSupabaseClient() {
    if (state.supabaseClient) return state.supabaseClient;
    const cfg = window.SENIOR_COMPANION_CONFIG || {};
    const url = (cfg.SUPABASE_URL || "").trim();
    const key = (cfg.SUPABASE_KEY || "").trim();
    if (!url || !key || !window.supabase || typeof window.supabase.createClient !== "function") {
      return null;
    }
    state.supabaseClient = window.supabase.createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    return state.supabaseClient;
  }

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showAuthMessage(text, isError) {
    els.authMessage.textContent = text;
    els.authMessage.className = `auth-message ${isError ? "is-error" : "is-success"}`;
    els.authMessage.classList.remove("hidden");
  }

  function clearAuthMessage() {
    els.authMessage.classList.add("hidden");
    els.authMessage.textContent = "";
  }

  function switchAuthTab(mode) {
    state.authMode = mode;
    clearAuthMessage();
    const isLogin = mode === "login";
    els.authTabLogin.classList.toggle("active", isLogin);
    els.authTabSignup.classList.toggle("active", !isLogin);
    els.authTabLogin.setAttribute("aria-selected", String(isLogin));
    els.authTabSignup.setAttribute("aria-selected", String(!isLogin));
    els.loginForm.classList.toggle("hidden", !isLogin);
    els.signupForm.classList.toggle("hidden", isLogin);
  }

  // Динамические слоты времени в форме расписания медперсонала
  function createSlotElement({ time = "09:00", meds = "", scenario = "" } = {}) {
    const slot = document.createElement("div");
    slot.className = "slot-card";
    slot.innerHTML = `
      <div class="slot-header">
        <span class="slot-badge"></span>
        <button class="btn-xs btn-xs-danger slot-remove-btn" type="button">${t("removeSlotBtn")}</button>
      </div>
      <div class="form-row-2">
        <label class="field">
          <span>${t("timeLabel")}</span>
          <input class="slot-time-input" type="time" value="${escapeHtml(time)}" required />
        </label>
        <label class="field">
          <span>${t("medsListLabel")}</span>
          <input class="slot-meds-input" type="text" value="${escapeHtml(meds)}" placeholder="Мемантин 10 мг, Эналаприл 5 мг" />
        </label>
      </div>
      <label class="field">
        <span>${t("scenarioPromptLabel")}</span>
        <textarea class="slot-scenario-input" rows="2" required placeholder="Ұйқысы, қан қысымы, көңіл-күйі туралы сұрап, дәріні ішуді еске сал.">${escapeHtml(scenario)}</textarea>
      </label>
    `;
    return slot;
  }

  function refreshSlotHeaders() {
    const slots = Array.from(els.planSlotsContainer.querySelectorAll(".slot-card"));
    slots.forEach((slot, idx) => {
      const badge = slot.querySelector(".slot-badge");
      if (badge) badge.textContent = `${t("slotTitle")} #${idx + 1}`;
      const removeBtn = slot.querySelector(".slot-remove-btn");
      if (removeBtn) {
        removeBtn.textContent = t("removeSlotBtn");
        removeBtn.classList.toggle("hidden", slots.length <= 1);
      }
    });
  }

  function setPlanSlots(slotList) {
    els.planSlotsContainer.innerHTML = "";
    const items = slotList && slotList.length ? slotList : [{ time: "09:00", meds: "", scenario: "" }];
    items.forEach((item) => {
      els.planSlotsContainer.appendChild(createSlotElement(item));
    });
    refreshSlotHeaders();
  }

  function addPlanSlot() {
    const count = els.planSlotsContainer.querySelectorAll(".slot-card").length;
    const nextTime = DEFAULT_SLOT_TIMES[count % DEFAULT_SLOT_TIMES.length];
    els.planSlotsContainer.appendChild(createSlotElement({ time: nextTime }));
    refreshSlotHeaders();
  }

  function readPlanSlots() {
    return Array.from(els.planSlotsContainer.querySelectorAll(".slot-card")).map((slot) => ({
      scheduled_time: slot.querySelector(".slot-time-input").value.trim(),
      medication_list: slot.querySelector(".slot-meds-input").value.trim() || null,
      scenario_prompt: slot.querySelector(".slot-scenario-input").value.trim(),
    }));
  }

  function applyRoleLayout() {
    const staff = isStaff();
    els.managementGrid.classList.toggle("hidden", !staff);
    els.managementGrid.classList.add("single-col");
    els.carePlansPanel.classList.toggle("hidden", !staff);
    els.staffPatientsBar.classList.toggle("hidden", !staff);
    els.contactRoleField.classList.toggle("hidden", !staff);

    if (!staff) {
      els.contactRoleInput.value = "relative";
      els.contactsPanelTitle.textContent = t("relativeContactsTitle");
      els.contactsPanelSubtitle.textContent = t("relativeContactsSubtitle");
      if (state.profile) {
        if (!els.contactNameInput.value) els.contactNameInput.value = state.profile.full_name || "";
        if (!els.contactPatientInput.value) els.contactPatientInput.value = state.profile.patient_name || "";
      }
    } else {
      els.contactsPanelTitle.textContent = t("contactsTitle");
      els.contactsPanelSubtitle.textContent = t("contactsSubtitle");
      if (state.profile) {
        if (!els.planStaffInput.value) els.planStaffInput.value = state.profile.full_name || "";
        if (
          state.profile.patient_name &&
          !["*", "Все", "Барлығы"].includes(state.profile.patient_name.trim()) &&
          !els.planPatientInput.value
        ) {
          els.planPatientInput.value = state.profile.patient_name;
        }
        if (!els.contactPatientInput.value) {
          els.contactPatientInput.value = state.profile.patient_name || "*";
        }
      }
    }

    if (state.profile) {
      els.userNameDisplay.textContent = state.profile.full_name || state.user?.email || "—";
      els.userRoleBadge.textContent = staff ? t("roleStaffChip") : t("roleRelativeChip");
      els.userRoleBadge.className = `time-chip ${staff ? "role-chip-staff" : "role-chip-relative"}`;
    }
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");

    els.langBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (!key) return;
      if (key === "chatIdHint" || key === "patientChatIdHint" || key === "footerNote") {
        node.innerHTML = t(key);
      } else {
        node.textContent = t(key);
      }
    });

    els.planSubmitBtn.textContent = els.planEditId.value ? t("updatePlanBtn") : t("savePlanBtn");
    setConnectionStatus(state.connectionKind, state.connectionKey);

    // Перерисовываем подписи внутри слотов, сохраняя введённые значения
    if (els.planSlotsContainer.children.length > 0) {
      const current = readPlanSlots().map((s) => ({
        time: s.scheduled_time || "09:00",
        meds: s.medication_list || "",
        scenario: s.scenario_prompt || "",
      }));
      setPlanSlots(current);
    }

    if (state.profile) applyRoleLayout();
  }

  function setUiLanguage(lang) {
    state.lang = lang === "ru" ? "ru" : "kk";
    safeStorageSet(STORAGE_LANG_KEY, state.lang);
    applyStaticTranslations();
    if (state.profile) renderAll();
  }

  function setConnectionStatus(kind, key) {
    state.connectionKind = kind;
    state.connectionKey = key;
    els.connectionBadge.className = `connection-badge status-${kind}`;
    els.connectionLabel.textContent = t(key);
  }

  function isToday(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    return (
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate()
    );
  }

  function formatDateTime(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "—";
    const locale = state.lang === "ru" ? "ru-RU" : "kk-KZ";
    const timeStr = date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
    if (isToday(isoString)) return `${t("todayWord")}, ${timeStr}`;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (
      date.getFullYear() === yesterday.getFullYear() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getDate() === yesterday.getDate()
    ) {
      return `${t("yesterdayWord")}, ${timeStr}`;
    }
    const dateStr = date.toLocaleDateString(locale, { day: "numeric", month: "short" });
    return `${dateStr}, ${timeStr}`;
  }

  function showToast(message) {
    els.realtimeToast.textContent = message;
    els.realtimeToast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.realtimeToast.classList.add("hidden");
    }, 4500);
  }

  const WILDCARD_PATIENTS = new Set(["*", "все", "барлығы"]);

  function normalizePatientKey(name) {
    return String(name || "").trim().toLowerCase();
  }

  function matchesSelectedPatient(name) {
    if (!isStaff() || state.selectedPatient === "all") return true;
    return normalizePatientKey(name) === normalizePatientKey(state.selectedPatient);
  }

  function checkinAllowedForCurrentUser(checkin) {
    if (!checkin) return false;
    if (isStaff()) return true;
    if (!state.profile) return false;

    const profilePatientId = String(state.profile.patient_id || "").trim();
    const checkinPatientId = String(checkin.patient_id || "").trim();
    if (profilePatientId && checkinPatientId) {
      return checkinPatientId === profilePatientId;
    }

    const profilePatientName = normalizePatientKey(state.profile.patient_name);
    if (!profilePatientName || WILDCARD_PATIENTS.has(profilePatientName)) {
      return false;
    }
    return normalizePatientKey(checkin.senior_name) === profilePatientName;
  }

  function filterCheckinsForCurrentUser(rows) {
    if (!Array.isArray(rows)) return [];
    if (isStaff()) return rows;
    return rows.filter(checkinAllowedForCurrentUser);
  }

  function getScopedCheckins() {
    if (!isStaff()) {
      return state.checkins.filter(checkinAllowedForCurrentUser);
    }
    if (state.selectedPatient === "all") return state.checkins;
    return state.checkins.filter((c) => matchesSelectedPatient(c.senior_name));
  }

  function getScopedCarePlans() {
    if (!isStaff() || state.selectedPatient === "all") return state.carePlans;
    return state.carePlans.filter((p) => matchesSelectedPatient(p.patient_name));
  }

  function getScopedContacts() {
    if (!isStaff() || state.selectedPatient === "all") return state.contacts;
    return state.contacts.filter((c) => {
      const key = normalizePatientKey(c.patient_name);
      return WILDCARD_PATIENTS.has(key) || key === normalizePatientKey(state.selectedPatient);
    });
  }

  function collectUniquePatients() {
    const byKey = new Map();
    const addName = (raw) => {
      const clean = String(raw || "").trim();
      const key = clean.toLowerCase();
      if (!clean || WILDCARD_PATIENTS.has(key)) return;
      if (!byKey.has(key)) byKey.set(key, clean);
    };
    state.carePlans.forEach((p) => addName(p.patient_name));
    state.checkins.forEach((c) => addName(c.senior_name));
    return Array.from(byKey.values());
  }

  function syncFormsToSelectedPatient() {
    if (!isStaff() || els.planEditId.value) return;
    if (state.selectedPatient !== "all") {
      els.planPatientInput.value = state.selectedPatient;
      els.contactPatientInput.value = state.selectedPatient;
      const existingPlan = state.carePlans.find(
        (p) => matchesSelectedPatient(p.patient_name) && String(p.patient_chat_id || "").trim()
      );
      els.planPatientChatIdInput.value = existingPlan
        ? String(existingPlan.patient_chat_id).trim()
        : "";
    } else {
      els.planPatientInput.value = "";
      els.planPatientChatIdInput.value = "";
      els.contactPatientInput.value = "";
    }
  }

  function renderStaffPatientsBar() {
    if (!isStaff()) return;
    const list = collectUniquePatients();

    if (list.length === 0) {
      state.selectedPatient = "all";
      els.staffPatientsList.innerHTML = `<span class="entity-meta">${t("noPatientsYet")}</span>`;
      return;
    }

    // Если выбранный ранее пациент был удалён, сбрасываем на "all"
    if (
      state.selectedPatient !== "all" &&
      !list.some((name) => normalizePatientKey(name) === normalizePatientKey(state.selectedPatient))
    ) {
      state.selectedPatient = "all";
    }

    els.staffPatientsList.innerHTML = [
      `<button class="patient-chip ${state.selectedPatient === "all" ? "active" : ""}" data-patient="all" type="button">${t("allPatientsBtn")}</button>`,
      ...list.map((name) => {
        const isActive =
          state.selectedPatient !== "all" &&
          normalizePatientKey(state.selectedPatient) === normalizePatientKey(name);
        return `<button class="patient-chip ${isActive ? "active" : ""}" data-patient="${escapeHtml(name)}" type="button">${escapeHtml(name)}</button>`;
      }),
    ].join("");
  }

  function renderSummary() {
    const scoped = getScopedCheckins();
    const todayItems = scoped.filter((item) => isToday(item.created_at));
    const latest = scoped[0] || null;

    const selectedDisplay =
      isStaff() && state.selectedPatient !== "all"
        ? state.selectedPatient
        : state.profile &&
            state.profile.patient_name &&
            !WILDCARD_PATIENTS.has(normalizePatientKey(state.profile.patient_name))
          ? state.profile.patient_name
          : "—";

    els.seniorNameDisplay.textContent = latest ? latest.senior_name : selectedDisplay;
    els.lastContactDisplay.textContent = latest ? formatDateTime(latest.created_at) : "—";

    els.dayStatusCard.classList.remove("tone-neutral", "tone-green", "tone-yellow", "tone-red");
    if (scoped.length === 0) {
      els.dayStatusCard.classList.add("tone-neutral");
      els.dayStatusEmoji.textContent = "⚪";
      els.dayStatusTitle.textContent = t("noReportsYetTitle");
      els.dayStatusDesc.textContent = t("noReportsYetDesc");
    } else if (todayItems.length === 0) {
      els.dayStatusCard.classList.add("tone-neutral");
      els.dayStatusEmoji.textContent = "⚪";
      els.dayStatusTitle.textContent = t("noTodayTitle");
      els.dayStatusDesc.textContent = t("noTodayLiveDesc");
    } else {
      let worst = getRiskMeta("green");
      for (const item of todayItems) {
        const meta = getRiskMeta(item.risk_level);
        if (meta.priority > worst.priority) worst = meta;
      }
      els.dayStatusCard.classList.add(worst.toneClass);
      els.dayStatusEmoji.textContent = worst.emoji;
      els.dayStatusTitle.textContent = worst.dayTitle;
      els.dayStatusDesc.textContent = worst.dayDesc;
    }

    const todayMedsMention = todayItems.find(
      (item) => item.meds_taken === true || item.meds_taken === false
    );
    els.medsStatusValue.classList.remove("meds-yes", "meds-no");
    if (!todayMedsMention) {
      els.medsStatusValue.textContent = t("medsNoData");
      els.medsStatusNote.textContent = t("medsNoDataNote");
    } else if (todayMedsMention.meds_taken === true) {
      els.medsStatusValue.textContent = t("medsYes");
      els.medsStatusValue.classList.add("meds-yes");
      els.medsStatusNote.textContent = `${t("medsYesNote")}: ${formatDateTime(todayMedsMention.created_at)}`;
    } else {
      els.medsStatusValue.textContent = t("medsNo");
      els.medsStatusValue.classList.add("meds-no");
      els.medsStatusNote.textContent = `${t("medsNoNote")}: ${formatDateTime(todayMedsMention.created_at)}`;
    }

    els.todayCountValue.textContent = String(todayItems.length);
    if (todayItems.length === 0) {
      els.todayCountNote.textContent = t("noCheckinsTodayNote");
    } else {
      const greenCnt = todayItems.filter((i) => i.risk_level === "green").length;
      const yellowCnt = todayItems.filter((i) => i.risk_level === "yellow").length;
      const redCnt = todayItems.filter((i) => i.risk_level === "red").length;
      const parts = [];
      if (greenCnt) parts.push(`🟢 ${greenCnt}`);
      if (yellowCnt) parts.push(`🟡 ${yellowCnt}`);
      if (redCnt) parts.push(`🔴 ${redCnt}`);
      els.todayCountNote.textContent = `${t("dayDistribution")}: ${parts.join(" · ")}`;
    }
  }

  function renderMedsBadge(medsTaken) {
    if (medsTaken === true) return `<span class="badge badge-meds-yes">${t("medsBadgeYes")}</span>`;
    if (medsTaken === false) return `<span class="badge badge-meds-no">${t("medsBadgeNo")}</span>`;
    return `<span class="badge badge-meds-null">${t("medsBadgeNull")}</span>`;
  }

  function renderSpeechClarityBadge(speechClarity) {
    const meta = getSpeechMeta(speechClarity);
    return `<span class="badge ${meta.badgeClass}">🎙️ ${meta.label}</span>`;
  }

  function langTag(code) {
    return (code || "kk").toLowerCase() === "ru" ? "РУС" : "ҚАЗ";
  }

  function renderCarePlans() {
    if (!isStaff()) return;
    const scopedPlans = getScopedCarePlans();
    const activeCount = scopedPlans.filter((p) => p.is_active !== false).length;
    els.carePlansCount.textContent = String(activeCount);

    if (scopedPlans.length === 0) {
      const emptyMsg = state.selectedPatient !== "all" ? t("plansEmptyForPatient") : t("plansEmpty");
      els.carePlansList.innerHTML = `<div class="entity-empty">${emptyMsg}</div>`;
      return;
    }

    els.carePlansList.innerHTML = scopedPlans
      .map((plan) => {
        const pausedClass = plan.is_active === false ? " is-paused" : "";
        const toggleLabel = plan.is_active === false ? t("enableBtn") : t("pauseBtn");
        const chatId = String(plan.patient_chat_id || "").trim();
        const tgBadge = chatId
          ? `<span class="time-chip tg-chip-ok">✓ TG: ${escapeHtml(chatId)}</span>`
          : `<span class="time-chip tg-chip-missing">${t("tgMissing")}</span>`;

        return `
          <div class="entity-item${pausedClass}">
            <div class="entity-top">
              <div class="entity-title-row">
                <span class="time-chip">⏰ ${escapeHtml(plan.scheduled_time)} · ${t("almatyLabel")}</span>
                <span class="time-chip">${langTag(plan.language)}</span>
                ${tgBadge}
                <strong>${escapeHtml(plan.staff_name)}</strong>
                <span class="entity-meta">→ ${escapeHtml(plan.patient_name)}</span>
              </div>
              <div class="entity-actions">
                <button class="btn-xs" data-plan-action="edit" data-id="${escapeHtml(plan.id)}" type="button">${t("editBtn")}</button>
                <button class="btn-xs" data-plan-action="toggle" data-id="${escapeHtml(plan.id)}" type="button">${toggleLabel}</button>
                <button class="btn-xs btn-xs-danger" data-plan-action="delete" data-id="${escapeHtml(plan.id)}" type="button">${t("deleteBtn")}</button>
              </div>
            </div>
            ${plan.medication_list ? `<div class="entity-meta">💊 ${escapeHtml(plan.medication_list)}</div>` : ""}
            <p class="entity-body">${escapeHtml(plan.scenario_prompt)}</p>
          </div>
        `;
      })
      .join("");
  }

  function renderContacts() {
    const scopedContacts = getScopedContacts();
    const activeCount = scopedContacts.filter((c) => c.is_active !== false).length;
    els.contactsCount.textContent = String(activeCount);

    if (scopedContacts.length === 0) {
      const emptyMsg =
        isStaff() && state.selectedPatient !== "all"
          ? t("contactsEmptyForPatient")
          : t("contactsEmpty");
      els.contactsList.innerHTML = `<div class="entity-empty">${emptyMsg}</div>`;
      return;
    }

    els.contactsList.innerHTML = scopedContacts
      .map((c) => {
        const pausedClass = c.is_active === false ? " is-paused" : "";
        const isStaffContact = c.role === "staff";
        const roleLabel = isStaffContact ? t("roleStaffChip") : t("roleRelativeChip");
        const roleClass = isStaffContact ? "role-chip-staff" : "role-chip-relative";
        const toggleLabel = c.is_active === false ? t("toggleOn") : t("toggleOff");
        const patientChip = c.patient_name
          ? `<span class="time-chip">👤 ${escapeHtml(c.patient_name)}</span>`
          : "";
        const tgChip = c.telegram_chat_id
          ? `<span class="time-chip tg-chip-ok">TG: ${escapeHtml(c.telegram_chat_id)}</span>`
          : "";
        const emailChip = c.email
          ? `<span class="time-chip role-chip-staff">Email: ${escapeHtml(c.email)}</span>`
          : "";

        return `
          <div class="entity-item${pausedClass}">
            <div class="entity-top">
              <div class="entity-title-row">
                <span class="time-chip ${roleClass}">${roleLabel}</span>
                <span class="time-chip">${langTag(c.preferred_language)}</span>
                ${patientChip}
                <strong>${escapeHtml(c.name)}</strong>
                ${tgChip}
                ${emailChip}
              </div>
              <div class="entity-actions">
                <button class="btn-xs" data-contact-action="toggle" data-id="${escapeHtml(c.id)}" type="button">${toggleLabel}</button>
                <button class="btn-xs btn-xs-danger" data-contact-action="delete" data-id="${escapeHtml(c.id)}" type="button">${t("deleteBtn")}</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderFeed() {
    const scoped = getScopedCheckins();
    const filtered =
      state.filter === "all" ? scoped : scoped.filter((item) => item.risk_level === state.filter);

    els.feedTotalCount.textContent = String(filtered.length);

    if (filtered.length === 0) {
      const hasAny = scoped.length > 0;
      els.reportsFeed.innerHTML = `
        <div class="empty-state">
          <h3>${hasAny ? t("emptyFilteredTitle") : t("emptyAllTitle")}</h3>
          <p>${hasAny ? t("emptyFilteredDesc") : t("emptyAllDesc")}</p>
        </div>
      `;
      return;
    }

    const staff = isStaff();

    els.reportsFeed.innerHTML = filtered
      .map((item) => {
        const meta = getRiskMeta(item.risk_level);
        const isNewClass = item.id === state.newestId ? " is-new" : "";

        const summaryBlocks = staff
          ? `
            <div class="dual-summary-grid">
              ${
                item.clinical_summary
                  ? `<div class="clinical-block"><div class="clinical-header">${t("clinicalHeader")}</div><p class="dual-summary-text">${escapeHtml(item.clinical_summary)}</p></div>`
                  : ""
              }
              ${
                item.relative_alert_text
                  ? `<div class="relative-block"><div class="relative-header">${t("relativeHeader")}</div><p class="dual-summary-text">${escapeHtml(item.relative_alert_text)}</p></div>`
                  : ""
              }
            </div>
          `
          : item.relative_alert_text
            ? `<div class="relative-block" style="margin-bottom:14px"><div class="relative-header">${t("relativeHeader")}</div><p class="dual-summary-text">${escapeHtml(item.relative_alert_text)}</p></div>`
            : "";

        return `
          <article class="report-card${isNewClass}">
            <header class="report-header">
              <div class="report-author">
                <span class="report-name">${escapeHtml(item.senior_name || t("defaultSenior"))}</span>
                <time class="report-time" datetime="${escapeHtml(item.created_at)}">${escapeHtml(
                  formatDateTime(item.created_at)
                )}</time>
                ${item.detected_language ? `<span class="time-chip">${langTag(item.detected_language)}</span>` : ""}
                ${staff && item.staff_name ? `<span class="badge badge-staff">🩺 ${escapeHtml(item.staff_name)}</span>` : ""}
              </div>
              <div class="report-badges">
                <span class="badge ${meta.badgeClass}">${meta.emoji} ${meta.label}</span>
                ${item.emotional_state ? `<span class="badge badge-emotion">🧠 ${escapeHtml(item.emotional_state)}</span>` : ""}
                ${staff ? renderSpeechClarityBadge(item.speech_clarity) : ""}
                ${renderMedsBadge(item.meds_taken)}
              </div>
            </header>

            <p class="report-summary">${escapeHtml(item.summary)}</p>

            ${summaryBlocks}

            <div class="transcript-block">
              <div class="block-label">${t("transcriptLabel")}</div>
              <p class="transcript-text">«${escapeHtml(item.transcript)}»</p>
              ${
                staff && item.speech_notes
                  ? `<p class="speech-notes-line"><strong>${t("dictionLabel")}</strong> ${escapeHtml(item.speech_notes)}</p>`
                  : ""
              }
            </div>

            ${
              item.ai_reply
                ? `<details class="ai-reply-details"><summary>${t("aiReplyToggle")}</summary><p>${escapeHtml(item.ai_reply)}</p></details>`
                : ""
            }

            <div class="advice-block">
              <div class="advice-header">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
                <span>${t("adviceHeader")}</span>
              </div>
              <p class="advice-text">${escapeHtml(item.advice_for_family)}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAll() {
    applyRoleLayout();
    renderStaffPatientsBar();
    renderSummary();
    renderCarePlans();
    renderContacts();
    renderFeed();
  }

  function stopPolling() {
    if (state.pollingTimer) {
      clearInterval(state.pollingTimer);
      state.pollingTimer = null;
    }
    if (state.realtimeFallbackTimer) {
      clearTimeout(state.realtimeFallbackTimer);
      state.realtimeFallbackTimer = null;
    }
  }

  function disconnectRealtime() {
    stopPolling();
    if (state.supabaseClient && state.realtimeChannel) {
      try {
        state.supabaseClient.removeChannel(state.realtimeChannel);
      } catch (_) {}
      state.realtimeChannel = null;
    }
  }

  function startPolling() {
    if (state.pollingTimer || !state.supabaseClient || !state.user) return;
    state.pollingTimer = setInterval(async () => {
      if (!state.supabaseClient || !state.user) {
        stopPolling();
        return;
      }
      try {
        let query = state.supabaseClient
          .from("checkins")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(50);

        if (!isStaff() && state.profile) {
          const pid = String(state.profile.patient_id || "").trim();
          const pname = String(state.profile.patient_name || "").trim();
          if (pid) {
            query = query.eq("patient_id", pid);
          } else if (pname && !WILDCARD_PATIENTS.has(normalizePatientKey(pname))) {
            query = query.ilike("senior_name", pname);
          }
        }

        const { data, error } = await query;

        if (error || !Array.isArray(data)) return;

        const scopedData = filterCheckinsForCurrentUser(data);
        const existingIds = new Set(state.checkins.map((c) => c.id));
        const newlyArrived = scopedData.filter((item) => !existingIds.has(item.id));
        if (newlyArrived.length > 0 || scopedData.length !== state.checkins.length) {
          if (newlyArrived.length > 0) {
            state.newestId = newlyArrived[0].id;
            showToast(`${t("toastNewCheckin")} ${newlyArrived[0].senior_name || t("defaultSenior")}`);
          }
          state.checkins = scopedData;
          renderStaffPatientsBar();
          renderSummary();
          renderFeed();
        }
      } catch (_) {}
    }, 4000);
  }

  async function loadManagementTables() {
    if (!state.supabaseClient || !state.user) return;
    if (isStaff()) {
      try {
        const { data, error } = await state.supabaseClient
          .from("care_plans")
          .select("*")
          .order("scheduled_time", { ascending: true });
        if (!error && Array.isArray(data)) state.carePlans = data;
      } catch (_) {}
    } else {
      state.carePlans = [];
    }

    try {
      const { data, error } = await state.supabaseClient
        .from("alert_contacts")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && Array.isArray(data)) state.contacts = data;
    } catch (_) {}

    renderStaffPatientsBar();
    renderCarePlans();
    renderContacts();
  }

  async function resolveRelativePatientByEmail(client, email) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanEmail) return { patient_name: "", patient_id: "" };
    try {
      const { data, error } = await client
        .from("alert_contacts")
        .select("*")
        .eq("is_active", true)
        .ilike("email", cleanEmail)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (!error && data) {
        return {
          patient_name: String(data.patient_name || "").trim(),
          patient_id: String(data.patient_id || "").trim(),
        };
      }
    } catch (_) {}
    return { patient_name: "", patient_id: "" };
  }

  async function loadUserProfile(user, preferredRole) {
    const client = getSupabaseClient();
    const meta = user.user_metadata || {};
    const fallbackProfile = {
      id: user.id,
      full_name: meta.full_name || user.email?.split("@")[0] || "User",
      role: meta.role === "staff" || preferredRole === "staff" ? "staff" : "relative",
      patient_name: meta.patient_name || "",
      patient_id: meta.patient_id || "",
    };

    try {
      let profile = null;
      const { data, error } = await client
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (!error && data) {
        profile = data;
      } else {
        const { data: inserted } = await client
          .from("profiles")
          .upsert(fallbackProfile, { onConflict: "id" })
          .select()
          .maybeSingle();
        profile = inserted || fallbackProfile;
      }

      // Если вошёл родственник — проверяем привязку его Email в alert_contacts
      if (profile.role === "relative" && user.email) {
        const linked = await resolveRelativePatientByEmail(client, user.email);
        if (linked.patient_id && !profile.patient_id) {
          profile = { ...profile, patient_id: linked.patient_id };
        }
        if (
          linked.patient_name &&
          normalizePatientKey(linked.patient_name) !== normalizePatientKey(profile.patient_name)
        ) {
          profile = { ...profile, patient_name: linked.patient_name };
          await client
            .from("profiles")
            .update({ patient_name: linked.patient_name })
            .eq("id", user.id);
        }
      }

      return profile;
    } catch (_) {
      return fallbackProfile;
    }
  }

  function showAuthScreen() {
    disconnectRealtime();
    closeSettingsDrawer();
    state.user = null;
    state.profile = null;
    state.checkins = [];
    state.carePlans = [];
    state.contacts = [];
    state.selectedPatient = "all";
    els.dashboardShell.classList.add("hidden");
    els.authScreen.classList.remove("hidden");
  }

  async function enterAuthenticatedDashboard(user, preferredRole) {
    state.user = user;
    state.profile = await loadUserProfile(user, preferredRole);
    state.selectedPatient = "all";

    els.authScreen.classList.add("hidden");
    els.dashboardShell.classList.remove("hidden");

    setPlanSlots([{ time: "09:00", meds: "", scenario: "" }]);
    applyRoleLayout();
    await loadLiveDashboardData();
  }

  async function loadLiveDashboardData() {
    disconnectRealtime();
    const client = getSupabaseClient();
    if (!client) {
      setConnectionStatus("error", "statusNoSdk");
      return;
    }

    setConnectionStatus("idle", "statusConnecting");
    try {
      let query = client
        .from("checkins")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);

      if (!isStaff() && state.profile) {
        const pid = String(state.profile.patient_id || "").trim();
        const pname = String(state.profile.patient_name || "").trim();
        if (pid) {
          query = query.eq("patient_id", pid);
        } else if (pname && !WILDCARD_PATIENTS.has(normalizePatientKey(pname))) {
          query = query.ilike("senior_name", pname);
        }
      }

      const { data, error } = await query;

      if (error) throw error;

      els.realtimeToast.classList.add("hidden");
      setConnectionStatus("live", "statusLive");
      state.checkins = filterCheckinsForCurrentUser(data || []);
      await loadManagementTables();
      renderAll();

      state.realtimeFallbackTimer = setTimeout(() => {
        if (state.user) startPolling();
      }, 5000);

      try {
        state.realtimeChannel = client
          .channel("public:checkins")
          .on(
            "postgres_changes",
            { event: "INSERT", schema: "public", table: "checkins" },
            (payload) => {
              if (!payload.new) return;
              const incoming = payload.new;
              if (!checkinAllowedForCurrentUser(incoming)) return;
              if (!state.checkins.some((c) => c.id === incoming.id)) {
                state.newestId = incoming.id;
                state.checkins.unshift(incoming);
                renderStaffPatientsBar();
                renderSummary();
                renderFeed();
                showToast(`${t("toastNewCheckin")} ${incoming.senior_name || t("defaultSenior")}`);
              }
            }
          )
          .subscribe((status) => {
            if (status === "SUBSCRIBED") {
              stopPolling();
              setConnectionStatus("live", "statusLive");
            } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
              setConnectionStatus("live", "statusLive");
              startPolling();
            }
          });
      } catch (_) {
        setConnectionStatus("live", "statusLive");
        startPolling();
      }
    } catch (err) {
      console.error("Supabase load error:", err);
      setConnectionStatus("error", "statusError");
      state.checkins = [];
      renderAll();
      els.realtimeToast.textContent = `Supabase: ${err.message || err}`;
      els.realtimeToast.classList.remove("hidden");
    }
  }

  // Строгий вход и регистрация по Email и паролю
  async function handleLoginSubmit(event) {
    event.preventDefault();
    clearAuthMessage();
    const client = getSupabaseClient();
    if (!client) {
      showAuthMessage(t("authNoConfig"), true);
      return;
    }

    const email = els.loginEmail.value.trim();
    const password = els.loginPassword.value;
    const roleNode = els.loginForm.querySelector('input[name="login-role"]:checked');
    const selectedRole = roleNode ? roleNode.value : "relative";

    try {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data.user) {
        await enterAuthenticatedDashboard(data.user, selectedRole);
      }
    } catch (err) {
      showAuthMessage(err.message || String(err), true);
    }
  }

  async function handleSignupSubmit(event) {
    event.preventDefault();
    clearAuthMessage();
    const client = getSupabaseClient();
    if (!client) {
      showAuthMessage(t("authNoConfig"), true);
      return;
    }

    const roleNode = els.signupForm.querySelector('input[name="signup-role"]:checked');
    const role = roleNode ? roleNode.value : "relative";
    const full_name = els.signupFullname.value.trim();
    const patient_name = els.signupPatient.value.trim();
    const email = els.signupEmail.value.trim();
    const password = els.signupPassword.value;

    try {
      const { data, error } = await client.auth.signUp({
        email,
        password,
        options: {
          data: { full_name, role, patient_name },
        },
      });
      if (error) throw error;

      if (data.session && data.user) {
        await client.from("profiles").upsert(
          { id: data.user.id, full_name, role, patient_name },
          { onConflict: "id" }
        );
        await enterAuthenticatedDashboard(data.user, role);
      } else {
        showAuthMessage(t("authCheckEmail"), false);
        switchAuthTab("login");
        els.loginEmail.value = email;
      }
    } catch (err) {
      showAuthMessage(err.message || String(err), true);
    }
  }

  async function handleLogout() {
    if (state.supabaseClient) {
      try {
        await state.supabaseClient.auth.signOut();
      } catch (_) {}
    }
    showAuthScreen();
  }

  // CRUD: care_plans (поддержка нескольких временных слотов за одно сохранение)
  function resetCarePlanForm() {
    els.planEditId.value = "";
    els.carePlanForm.reset();
    els.planLangInput.value = "kk";
    if (state.profile) els.planStaffInput.value = state.profile.full_name || "";
    setPlanSlots([{ time: "09:00", meds: "", scenario: "" }]);
    els.addPlanSlotBtn.classList.remove("hidden");
    els.planSubmitBtn.textContent = t("savePlanBtn");
    els.planCancelEditBtn.classList.add("hidden");
    syncFormsToSelectedPatient();
  }

  async function handleCarePlanSubmit(event) {
    event.preventDefault();
    if (!isStaff() || !state.supabaseClient || !state.user) return;

    const editId = els.planEditId.value.trim();
    const staff_name = els.planStaffInput.value.trim();
    const patient_name = els.planPatientInput.value.trim();
    const patient_chat_id = els.planPatientChatIdInput.value.trim();
    const language = els.planLangInput.value || "kk";
    const slots = readPlanSlots().filter((s) => s.scheduled_time && s.scenario_prompt);

    if (!staff_name || !patient_name || !patient_chat_id || slots.length === 0) return;

    try {
      if (editId) {
        const slot = slots[0];
        const { error } = await state.supabaseClient
          .from("care_plans")
          .update({
            staff_name,
            patient_name,
            patient_chat_id,
            language,
            scheduled_time: slot.scheduled_time,
            medication_list: slot.medication_list,
            scenario_prompt: slot.scenario_prompt,
            is_active: true,
          })
          .eq("id", editId);
        if (error) throw error;
        showToast(t("toastPlanUpdated"));
      } else {
        const rows = slots.map((slot) => ({
          owner_id: state.user.id,
          staff_name,
          patient_name,
          patient_chat_id,
          language,
          scheduled_time: slot.scheduled_time,
          medication_list: slot.medication_list,
          scenario_prompt: slot.scenario_prompt,
          is_active: true,
        }));
        const { error } = await state.supabaseClient.from("care_plans").insert(rows);
        if (error) throw error;
        showToast(`${t("toastPlansSaved")} ${rows.length}`);
      }
      resetCarePlanForm();
      await loadManagementTables();
    } catch (err) {
      showToast(`Supabase: ${err.message || err}`);
    }
  }

  async function handleCarePlanAction(action, id) {
    const target = state.carePlans.find((p) => String(p.id) === String(id));
    if (!target || !state.supabaseClient) return;

    if (action === "edit") {
      els.planEditId.value = target.id;
      els.planStaffInput.value = target.staff_name || "";
      els.planPatientInput.value = target.patient_name || "";
      els.planPatientChatIdInput.value = target.patient_chat_id || "";
      els.planLangInput.value = target.language || "kk";
      setPlanSlots([
        {
          time: (target.scheduled_time || "09:00").slice(0, 5),
          meds: target.medication_list || "",
          scenario: target.scenario_prompt || "",
        },
      ]);
      els.addPlanSlotBtn.classList.add("hidden");
      els.planSubmitBtn.textContent = t("updatePlanBtn");
      els.planCancelEditBtn.classList.remove("hidden");
      els.planStaffInput.focus();
      return;
    }

    try {
      if (action === "toggle") {
        const { error } = await state.supabaseClient
          .from("care_plans")
          .update({ is_active: target.is_active === false })
          .eq("id", id);
        if (error) throw error;
      } else if (action === "delete") {
        const { error } = await state.supabaseClient.from("care_plans").delete().eq("id", id);
        if (error) throw error;
      }
      await loadManagementTables();
    } catch (err) {
      showToast(`Supabase: ${err.message || err}`);
    }
  }

  // CRUD: alert_contacts (с привязкой к patient_name; нужен Telegram ID, Email или оба сразу)
  async function handleContactSubmit(event) {
    event.preventDefault();
    if (!state.supabaseClient || !state.user) return;

    els.contactValidationMsg.classList.add("hidden");
    els.contactValidationMsg.textContent = "";

    const name = els.contactNameInput.value.trim();
    const patient_name = els.contactPatientInput.value.trim();
    const telegram_chat_id = els.contactChatIdInput.value.trim();
    const email = els.contactEmailInput.value.trim().toLowerCase();

    if (!name || !patient_name) return;

    if (!telegram_chat_id && !email) {
      els.contactValidationMsg.textContent = t("contactNeedOneChannel");
      els.contactValidationMsg.classList.remove("hidden");
      return;
    }

    const payload = {
      owner_id: state.user.id,
      role: isStaff() ? els.contactRoleInput.value : "relative",
      preferred_language: els.contactLangInput.value || "kk",
      name,
      patient_name,
      telegram_chat_id: telegram_chat_id || null,
      email: email || null,
      is_active: true,
    };

    try {
      const { error } = await state.supabaseClient.from("alert_contacts").insert(payload);
      if (error) throw error;
      els.contactForm.reset();
      els.contactLangInput.value = "kk";
      if (!isStaff() && state.profile) {
        els.contactNameInput.value = state.profile.full_name || "";
        els.contactPatientInput.value = state.profile.patient_name || "";
      } else {
        syncFormsToSelectedPatient();
      }
      showToast(t("toastContactSaved"));
      await loadManagementTables();
    } catch (err) {
      showToast(`Supabase: ${err.message || err}`);
    }
  }

  async function handleContactAction(action, id) {
    const target = state.contacts.find((c) => String(c.id) === String(id));
    if (!target || !state.supabaseClient) return;

    try {
      if (action === "toggle") {
        const { error } = await state.supabaseClient
          .from("alert_contacts")
          .update({ is_active: target.is_active === false })
          .eq("id", id);
        if (error) throw error;
      } else if (action === "delete") {
        const { error } = await state.supabaseClient.from("alert_contacts").delete().eq("id", id);
        if (error) throw error;
      }
      await loadManagementTables();
    } catch (err) {
      showToast(`Supabase: ${err.message || err}`);
    }
  }

  // События
  els.langBtns.forEach((btn) =>
    btn.addEventListener("click", () => setUiLanguage(btn.dataset.lang))
  );
  els.authTabLogin.addEventListener("click", () => switchAuthTab("login"));
  els.authTabSignup.addEventListener("click", () => switchAuthTab("signup"));
  els.loginForm.addEventListener("submit", handleLoginSubmit);
  els.signupForm.addEventListener("submit", handleSignupSubmit);
  els.logoutBtn.addEventListener("click", handleLogout);

  els.addPlanSlotBtn.addEventListener("click", addPlanSlot);
  els.planSlotsContainer.addEventListener("click", (event) => {
    const btn = event.target.closest(".slot-remove-btn");
    if (!btn) return;
    const card = btn.closest(".slot-card");
    if (card && els.planSlotsContainer.querySelectorAll(".slot-card").length > 1) {
      card.remove();
      refreshSlotHeaders();
    }
  });

  els.staffPatientsList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-patient]");
    if (!btn) return;
    state.selectedPatient = btn.dataset.patient || "all";
    syncFormsToSelectedPatient();
    renderStaffPatientsBar();
    renderSummary();
    renderCarePlans();
    renderContacts();
    renderFeed();
  });

  els.carePlanForm.addEventListener("submit", handleCarePlanSubmit);
  els.planCancelEditBtn.addEventListener("click", resetCarePlanForm);
  els.carePlansList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-plan-action]");
    if (btn) handleCarePlanAction(btn.dataset.planAction, btn.dataset.id);
  });

  function openSettingsDrawer() {
    if (!els.settingsDrawerOverlay) return;
    els.settingsDrawerOverlay.classList.add("is-open");
    els.settingsDrawerOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
  }

  function closeSettingsDrawer() {
    if (!els.settingsDrawerOverlay) return;
    els.settingsDrawerOverlay.classList.remove("is-open");
    els.settingsDrawerOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
  }

  if (els.settingsDrawerBtn) {
    els.settingsDrawerBtn.addEventListener("click", openSettingsDrawer);
  }
  if (els.settingsDrawerClose) {
    els.settingsDrawerClose.addEventListener("click", closeSettingsDrawer);
  }
  if (els.settingsDrawerOverlay) {
    els.settingsDrawerOverlay.addEventListener("click", (event) => {
      if (event.target === els.settingsDrawerOverlay) {
        closeSettingsDrawer();
      }
    });
  }
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      els.settingsDrawerOverlay &&
      els.settingsDrawerOverlay.classList.contains("is-open")
    ) {
      closeSettingsDrawer();
    }
  });

  els.contactForm.addEventListener("submit", handleContactSubmit);
  els.contactsList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-contact-action]");
    if (btn) handleContactAction(btn.dataset.contactAction, btn.dataset.id);
  });

  els.filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter || "all";
      els.filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderFeed();
    });
  });

  async function init() {
    applyStaticTranslations();
    const client = getSupabaseClient();
    if (!client) {
      showAuthScreen();
      return;
    }
    try {
      const { data } = await client.auth.getSession();
      if (data && data.session && data.session.user) {
        await enterAuthenticatedDashboard(data.session.user);
      } else {
        showAuthScreen();
      }
    } catch (_) {
      showAuthScreen();
    }
  }

  init();
})();
