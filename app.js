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
        "Бот қамқорлықтағы жанның жағдайы туралы хабарлама жіберуі үшін туыстардың немесе күтушінің Telegram Chat ID-ін қосыңыз.",
      relativeContactsTitle: "Туыстар және хабарлама алушылар",
      relativeContactsSubtitle:
        "Бот қамқорлықтағы жанның жағдайы туралы хабарлама жіберуі үшін туыстардың немесе күтушінің Telegram Chat ID-ін қосыңыз.",
      settingsDrawerBtn: "Туыстар",
      accessBtnRelative: "Туыстар",
      accessBtnStaff: "Пациенттер және туыстар",
      drawerTitle: "Туыстар",
      youBadge: "Сіз",
      archiveToggleLabel: "Архив",
      archivePatientBtn: "Архивке жіберу",
      restorePatientBtn: "Қалпына келтіру",
      deletePatientBtn: "Біржола жою",
      clinicNameLabel: "Медициналық ұйым",
      clinicNamePlaceholder: "Тізімнен таңдаңыз немесе қолмен жазыңыз",
      clinicNameRequired: "Медициналық ұйым атауын таңдаңыз немесе енгізіңіз.",
      clinicCodeLabel: "Мекеменің инвайт-коды",
      clinicCodePlaceholder: "Инвайт-кодты енгізіңіз",
      clinicCodeInvalid: "Медициналық мекеменің инвайт-коды қате.",
      noArchivedPatients: "Архивте науқастар жоқ.",
      toastPatientArchived: "Науқас архивке жіберілді, бот хабарламалары өшірілді",
      toastPatientRestored: "Науқас белсенді бақылауға қайтарылды",
      deletePatientConfirm:
        "«{name}» науқасын және оның барлық тарихын, еске салулары мен байланыстарын толық жоюға сенімдісіз бе?",
      toastPatientDeleted: "Науқас және оның барлық тарихы жойылды",
      tabHome: "Басты бет",
      tabMedcard: "Медкарта",
      tabHistory: "Тарих",
      sosBtn: "SOS — 103",
      sosModalEyebrow: "ЖЕДЕЛ ЖӘРДЕМ БРИГАДАСЫНА АРНАЛҒАН КАРТА",
      sosModalTitle: "🚨 SOS — 103",
      sosLatestAiLabel: "ЖИ-дің соңғы қорытындысы",
      sosCall103Btn: "📞 103-ке қоңырау шалу",
      sosCopyBtn: "📋 Диспетчерге қорытындыны көшіру",
      sosCopiedToast: "Жедел жәрдем диспетчеріне арналған қорытынды көшірілді!",
      sosNoAiYet: "Әзірге ЖИ қорытындысы жоқ",
      patientSearchPlaceholder: "Пациентті аты бойынша іздеу...",
      historyTitle: "Өткен күндердің есептер тарихы",
      historySearchPlaceholder: "Мәтін бойынша іздеу...",
      historyEmpty: "Тарихта әзірге есептер жоқ.",
      scheduleModeLabel: "Қайталану режимі",
      scheduleDaily: "Күн сайын",
      scheduleOnce: "Бір реттік",
      scheduleDateLabel: "Күні (ЖЖЖЖ-АА-КК)",
      medcardAgeLabel: "Жасы:",
      medcardBloodLabel: "Қан тобы:",
      medcardAllergiesLabel: "Дәрілерге аллергия",
      medcardChronicLabel: "Созылмалы аурулар",
      medcardMedsLabel: "Қабылдайтын дәрілер тізімі",
      medcardAddressLabel: "Мекенжайы",
      medcardPersonalContactsLabel: "Жеке деректер және байланыс",
      medcardEmergencyContactLabel: "Байланыс тұлғасы және телефоны (туысы / күтуші)",
      sosPatientPhoneLabel: "Пациент телефоны",
      sosEmergencyContactLabel: "Туысы / күтуші байланысы",
      changeTgIdBtn: "ID өзгерту",
      medcardPhotoLabel: "Пациент фотосы",
      medcardFullNameLabel: "Аты-жөні (ТАӘ)",
      medcardEditBtn: "Өңдеу",
      medcardSaveBtn: "Медкартаны сақтау",
      medcardSavedToast: "Медкарта сәтті сақталды",
      medcardNotSpecified: "Көрсетілмеген",
      drawerContactsTitle: "Туыстар және хабарлама алушылар",
      drawerContactsSubtitle:
        "Бот қамқорлықтағы жанның жағдайы туралы хабарлама жіберуі үшін туыстардың немесе күтушінің Telegram Chat ID-ін қосыңыз.",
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
      resolveBtn: "✓ Қаралды",
      resolvingBtn: "Сақталуда...",
      resolvedBadge: "✓ Қаралды",
      resolvedAtText: "Қаралды: {time}",
      resolveSaved: "Дабыл «Қаралды» деп белгіленді",
      resolveSavedLocally:
        "Белгі жергілікті түрде сақталды. Supabase-те SQL-миграцияны орындаңыз.",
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
      soundOn: "🔔 Дыбыстық дабыл қосылды",
      soundOff: "🔕 Дыбыстық дабыл өшірілді",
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
        "Добавьте Telegram Chat ID родственников или сиделки, чтобы бот присылал им уведомления о состоянии подопечного.",
      relativeContactsTitle: "Родственники и получатели уведомлений",
      relativeContactsSubtitle:
        "Добавьте Telegram Chat ID родственников или сиделки, чтобы бот присылал им уведомления о состоянии подопечного.",
      settingsDrawerBtn: "Родственники",
      accessBtnRelative: "Родственники",
      accessBtnStaff: "Пациенты и родственники",
      drawerTitle: "Родственники",
      youBadge: "Вы",
      archiveToggleLabel: "Архив",
      archivePatientBtn: "В архив",
      restorePatientBtn: "Восстановить",
      deletePatientBtn: "Удалить навсегда",
      clinicNameLabel: "Медицинская организация",
      clinicNamePlaceholder: "Выберите из списка или введите вручную",
      clinicNameRequired: "Выберите или введите название медицинской организации.",
      clinicCodeLabel: "Инвайт-код медучреждения",
      clinicCodePlaceholder: "Введите инвайт-код",
      clinicCodeInvalid: "Неверный инвайт-код медучреждения.",
      noArchivedPatients: "В архиве пока нет пациентов.",
      toastPatientArchived: "Пациент переведён в архив, рассылки бота отключены",
      toastPatientRestored: "Пациент восстановлен в активный список",
      deletePatientConfirm:
        "Вы уверены, что хотите удалить пациента «{name}» и всю его историю, напоминания и привязки?",
      toastPatientDeleted: "Пациент и вся его история удалены",
      tabHome: "Главная",
      tabMedcard: "Медкарта",
      tabHistory: "История",
      sosBtn: "SOS — 103",
      sosModalEyebrow: "ЭКСТРЕННАЯ КАРТОЧКА ДЛЯ БРИГАДЫ СКОРОЙ ПОМОЩИ",
      sosModalTitle: "🚨 SOS — 103",
      sosLatestAiLabel: "Последнее заключение ИИ",
      sosCall103Btn: "📞 Позвонить 103",
      sosCopyBtn: "📋 Скопировать сводку для диспетчера",
      sosCopiedToast: "Сводка для диспетчера скорой помощи скопирована!",
      sosNoAiYet: "Заключений ИИ пока нет",
      patientSearchPlaceholder: "Поиск пациента по имени...",
      historyTitle: "История отчётов за предыдущие дни",
      historySearchPlaceholder: "Поиск по тексту отчёта...",
      historyEmpty: "В истории пока нет отчётов.",
      scheduleModeLabel: "Режим повторения",
      scheduleDaily: "Каждый день",
      scheduleOnce: "Одноразовая",
      scheduleDateLabel: "Дата (ГГГГ-ММ-ДД)",
      medcardAgeLabel: "Возраст:",
      medcardBloodLabel: "Группа крови:",
      medcardAllergiesLabel: "Аллергии на лекарства",
      medcardChronicLabel: "Хронические заболевания",
      medcardMedsLabel: "Список принимаемых лекарств",
      medcardAddressLabel: "Адрес проживания",
      medcardPersonalContactsLabel: "Личные данные и контакты",
      medcardEmergencyContactLabel: "Контактное лицо и телефон (родственник / сиделка)",
      sosPatientPhoneLabel: "Телефон пациента",
      sosEmergencyContactLabel: "Контакт родственника / сиделки",
      changeTgIdBtn: "Изменить ID",
      medcardPhotoLabel: "Фотография пациента",
      medcardFullNameLabel: "ФИО пациента",
      medcardEditBtn: "Редактировать",
      medcardSaveBtn: "Сохранить медкарту",
      medcardSavedToast: "Медкарта успешно сохранена",
      medcardNotSpecified: "Не указано",
      drawerContactsTitle: "Родственники и получатели уведомлений",
      drawerContactsSubtitle:
        "Добавьте Telegram Chat ID родственников или сиделки, чтобы бот присылал им уведомления о состоянии подопечного.",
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
      resolveBtn: "✓ Снять тревогу",
      resolvingBtn: "Сохраняем...",
      resolvedBadge: "✓ Проверено",
      resolvedAtText: "Проверено: {time}",
      resolveSaved: "Тревога снята и сохранена в истории",
      resolveSavedLocally:
        "Отметка сохранена локально. Выполните SQL-миграцию в Supabase.",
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
      soundOn: "🔔 Звук тревоги включён",
      soundOff: "🔕 Звук тревоги выключен",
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
    activeTab: "home",
    patientSearch: "",
    historySearch: "",
    profilePatients: [],
    medicalCards: {},
    pendingPhotoDataUrl: "",
    showArchivedPatients: false,
    localArchivedPatients: loadLocalArchivedPatients(),
  };

  const STORAGE_ARCHIVED_KEY = "sc_archived_patients_v1";

  function loadLocalArchivedPatients() {
    try {
      const parsed = JSON.parse(safeStorageGet("sc_archived_patients_v1") || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveLocalArchivedPatients() {
    try {
      safeStorageSet(STORAGE_ARCHIVED_KEY, JSON.stringify(state.localArchivedPatients || {}));
    } catch (_) {}
  }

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
    signupPatientField: document.getElementById("signup-patient-field"),
    signupPatient: document.getElementById("signup-patient"),
    signupClinicNameField: document.getElementById("signup-clinic-name-field"),
    signupClinicName: document.getElementById("signup-clinic-name"),
    signupClinicCodeField: document.getElementById("signup-clinic-code-field"),
    signupClinicCode: document.getElementById("signup-clinic-code"),
    signupEmail: document.getElementById("signup-email"),
    signupPassword: document.getElementById("signup-password"),

    langBtns: Array.from(document.querySelectorAll(".lang-btn")),
    connectionBadge: document.getElementById("connection-badge"),
    connectionLabel: document.getElementById("connection-label"),
    userNameDisplay: document.getElementById("user-name-display"),
    userRoleBadge: document.getElementById("user-role-badge"),
    userClinicBadge: document.getElementById("user-clinic-badge"),
    settingsDrawerBtn: document.getElementById("settings-drawer-btn"),
    settingsDrawerBtnLabel: document.getElementById("settings-drawer-btn-label"),
    settingsDrawerTitle: document.getElementById("settings-drawer-title"),
    settingsDrawerOverlay: document.getElementById("settings-drawer-overlay"),
    settingsDrawerClose: document.getElementById("settings-drawer-close"),
    logoutBtn: document.getElementById("logout-btn"),
    sosBtn: document.getElementById("sos-btn"),

    staffPatientsBar: document.getElementById("staff-patients-bar"),
    staffPatientSearch: document.getElementById("staff-patient-search"),
    staffArchiveToggleBtn: document.getElementById("staff-archive-toggle-btn"),
    staffArchiveCount: document.getElementById("staff-archive-count"),
    staffPatientsList: document.getElementById("staff-patients-list"),

    navTabs: Array.from(document.querySelectorAll(".nav-tab")),
    tabHome: document.getElementById("tab-home"),
    tabMedcard: document.getElementById("tab-medcard"),
    tabHistory: document.getElementById("tab-history"),

    planDateField: document.getElementById("plan-date-field"),
    planDateInput: document.getElementById("plan-date-input"),
    schedulePatientsList: document.getElementById("schedule-patients-list"),
    planChatidBadgeRow: document.getElementById("plan-chatid-badge-row"),
    planChatidBadgeText: document.getElementById("plan-chatid-badge-text"),
    planChatidEditBtn: document.getElementById("plan-chatid-edit-btn"),
    planChatidInputWrap: document.getElementById("plan-chatid-input-wrap"),

    medcardPhotoImg: document.getElementById("medcard-photo-img"),
    medcardPhotoInitials: document.getElementById("medcard-photo-initials"),
    medcardFullname: document.getElementById("medcard-fullname"),
    medcardAge: document.getElementById("medcard-age"),
    medcardBloodType: document.getElementById("medcard-blood-type"),
    medcardStaffActions: document.getElementById("medcard-staff-actions"),
    medcardEditBtn: document.getElementById("medcard-edit-btn"),
    medcardArchiveBtn: document.getElementById("medcard-archive-btn"),
    medcardDeleteBtn: document.getElementById("medcard-delete-btn"),
    medcardReadonlyGrid: document.getElementById("medcard-readonly-grid"),
    medcardAllergies: document.getElementById("medcard-allergies"),
    medcardChronic: document.getElementById("medcard-chronic"),
    medcardMeds: document.getElementById("medcard-meds"),
    medcardAddress: document.getElementById("medcard-address"),
    medcardPhone: document.getElementById("medcard-phone"),
    medcardTelegram: document.getElementById("medcard-telegram"),
    medcardEmergencyContact: document.getElementById("medcard-emergency-contact"),
    medcardEditForm: document.getElementById("medcard-edit-form"),
    medcardPhotoInput: document.getElementById("medcard-photo-input"),
    medcardFullnameInput: document.getElementById("medcard-fullname-input"),
    medcardAgeInput: document.getElementById("medcard-age-input"),
    medcardBloodInput: document.getElementById("medcard-blood-input"),
    medcardPhoneInput: document.getElementById("medcard-phone-input"),
    medcardTelegramInput: document.getElementById("medcard-telegram-input"),
    medcardEmergencyContactInput: document.getElementById("medcard-emergency-contact-input"),
    medcardAllergiesInput: document.getElementById("medcard-allergies-input"),
    medcardChronicInput: document.getElementById("medcard-chronic-input"),
    medcardMedsInput: document.getElementById("medcard-meds-input"),
    medcardAddressInput: document.getElementById("medcard-address-input"),
    medcardCancelBtn: document.getElementById("medcard-cancel-btn"),

    historyTotalCount: document.getElementById("history-total-count"),
    historySearchInput: document.getElementById("history-search-input"),
    historyFeed: document.getElementById("history-feed"),

    sosModalOverlay: document.getElementById("sos-modal-overlay"),
    sosModalClose: document.getElementById("sos-modal-close"),
    sosPhotoImg: document.getElementById("sos-photo-img"),
    sosPhotoInitials: document.getElementById("sos-photo-initials"),
    sosFullname: document.getElementById("sos-fullname"),
    sosAge: document.getElementById("sos-age"),
    sosBlood: document.getElementById("sos-blood"),
    sosAddress: document.getElementById("sos-address"),
    sosPhoneRow: document.getElementById("sos-phone-row"),
    sosPhone: document.getElementById("sos-phone"),
    sosEmergencyRow: document.getElementById("sos-emergency-row"),
    sosEmergencyContact: document.getElementById("sos-emergency-contact"),
    sosAllergies: document.getElementById("sos-allergies"),
    sosMeds: document.getElementById("sos-meds"),
    sosLatestAi: document.getElementById("sos-latest-ai"),
    sosCopyBtn: document.getElementById("sos-copy-btn"),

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
    soundToggleIcon: document.getElementById("sound-toggle-icon"),
    soundAlertBadge: document.getElementById("sound-alert-badge"),
    patientContactActions: document.getElementById("patient-contact-actions"),
    weekTrendCard: document.getElementById("week-trend-card"),
    weekTrendChart: document.getElementById("week-trend-chart"),
    weekTrendTotal: document.getElementById("week-trend-total"),
    weekTrendTooltip: document.getElementById("week-trend-tooltip"),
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

  const DEFAULT_CLINIC_NAME = "МЦ «Шипагер Плюс»";
  const STAFF_CLINIC_CODE = "SHIPAGER2026";
  const DEMO_CLINIC_CODE = "CLINIC2026";
  const STORAGE_CLINICS_KEY = "sc_staff_clinics_v1";

  function loadLocalClinicName(userId) {
    if (!userId) return "";
    try {
      const map = JSON.parse(safeStorageGet(STORAGE_CLINICS_KEY) || "{}");
      return (map && typeof map === "object" && String(map[userId] || "").trim()) || "";
    } catch (_) {
      return "";
    }
  }

  function saveLocalClinicName(userId, clinicName) {
    if (!userId || !clinicName) return;
    try {
      const map = JSON.parse(safeStorageGet(STORAGE_CLINICS_KEY) || "{}");
      const next = map && typeof map === "object" ? map : {};
      next[userId] = clinicName;
      safeStorageSet(STORAGE_CLINICS_KEY, JSON.stringify(next));
    } catch (_) {}
  }

  function isPilotShipagerClinic(clinicName) {
    const clean = String(clinicName || "").trim().toLowerCase();
    return clean === DEFAULT_CLINIC_NAME.toLowerCase() || clean.includes("шипагер плюс");
  }

  function isValidClinicInviteCode(clinicName, enteredCode) {
    const code = String(enteredCode || "").trim().toUpperCase();
    if (!code) return false;
    if (isPilotShipagerClinic(clinicName)) {
      return code === STAFF_CLINIC_CODE;
    }
    return code === DEMO_CLINIC_CODE || code === STAFF_CLINIC_CODE;
  }

  function resolveStaffClinicName() {
    const fromProfile = String(state.profile?.clinic_name || "").trim();
    if (fromProfile) return fromProfile;
    const fromMeta = String(state.user?.user_metadata?.clinic_name || "").trim();
    if (fromMeta) return fromMeta;
    const fromLocal = loadLocalClinicName(state.user?.id);
    if (fromLocal) return fromLocal;
    return DEFAULT_CLINIC_NAME;
  }

  function syncSignupRoleFields() {
    if (!els.signupForm || !els.signupPatientField || !els.signupPatient) return;
    const roleNode = els.signupForm.querySelector('input[name="signup-role"]:checked');
    const isStaffRole = Boolean(roleNode && roleNode.value === "staff");
    els.signupPatientField.classList.toggle("hidden", isStaffRole);
    els.signupPatient.required = !isStaffRole;
    if (isStaffRole) {
      els.signupPatient.value = "";
    }
    if (els.signupClinicNameField && els.signupClinicName) {
      els.signupClinicNameField.classList.toggle("hidden", !isStaffRole);
      els.signupClinicName.required = isStaffRole;
      if (!isStaffRole) {
        els.signupClinicName.value = "";
      }
    }
    if (els.signupClinicCodeField && els.signupClinicCode) {
      els.signupClinicCodeField.classList.toggle("hidden", !isStaffRole);
      els.signupClinicCode.required = isStaffRole;
      if (!isStaffRole) {
        els.signupClinicCode.value = "";
      }
    }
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
    if (!isLogin) syncSignupRoleFields();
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

    // Иконка колокольчика видна ТОЛЬКО для роли Медперсонал
    if (els.soundToggleBtn) {
      els.soundToggleBtn.classList.toggle("hidden", !staff);
    }

    // Ролевое название кнопки и заголовка боковой панели доступа
    const accessTitle = staff ? t("accessBtnStaff") : t("accessBtnRelative");
    if (els.settingsDrawerBtnLabel) {
      els.settingsDrawerBtnLabel.textContent = accessTitle;
    }
    if (els.settingsDrawerTitle) {
      els.settingsDrawerTitle.textContent = accessTitle;
    }

    // Вкладка Медкарта: редактирование только для медперсонала
    if (els.medcardStaffActions) {
      els.medcardStaffActions.classList.toggle("hidden", !staff);
    }
    if (!staff && els.medcardEditForm) {
      els.medcardEditForm.classList.add("hidden");
      if (els.medcardReadonlyGrid) els.medcardReadonlyGrid.classList.remove("hidden");
    }

    if (!staff) {
      els.contactRoleInput.value = "relative";
      els.contactsPanelTitle.textContent = t("relativeContactsTitle");
      els.contactsPanelSubtitle.textContent = t("relativeContactsSubtitle");
      const lockedPatientName =
        String(state.profile?.patient_name || "").trim() || getActivePatientNameForCard() || "";
      if (els.contactPatientInput) {
        els.contactPatientInput.value = lockedPatientName;
        els.contactPatientInput.readOnly = true;
        els.contactPatientInput.placeholder = "";
        els.contactPatientInput.classList.add("is-readonly");
      }
      if (state.profile && !els.contactNameInput.value) {
        els.contactNameInput.value = state.profile.full_name || "";
      }
    } else {
      els.contactsPanelTitle.textContent = t("contactsTitle");
      els.contactsPanelSubtitle.textContent = t("contactsSubtitle");
      if (els.contactPatientInput) {
        els.contactPatientInput.readOnly = false;
        els.contactPatientInput.placeholder = "Айгүл апа (немесе *)";
        els.contactPatientInput.classList.remove("is-readonly");
      }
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
      if (els.userClinicBadge) {
        els.userClinicBadge.textContent = resolveStaffClinicName();
        els.userClinicBadge.classList.toggle("hidden", !staff);
      }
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

    if (els.staffPatientSearch) {
      els.staffPatientSearch.placeholder = t("patientSearchPlaceholder");
    }
    if (els.historySearchInput) {
      els.historySearchInput.placeholder = t("historySearchPlaceholder");
    }
    if (els.signupClinicName) {
      els.signupClinicName.placeholder = t("clinicNamePlaceholder");
    }
    if (els.signupClinicCode) {
      els.signupClinicCode.placeholder = t("clinicCodePlaceholder");
    }

    els.planSubmitBtn.textContent = els.planEditId.value ? t("updatePlanBtn") : t("savePlanBtn");
    setConnectionStatus(state.connectionKind, state.connectionKey);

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

  function isPatientArchived(patientName) {
    const key = normalizePatientKey(patientName);
    if (!key) return false;
    const card = state.medicalCards && state.medicalCards[key];
    if (card && typeof card.is_archived === "boolean") return card.is_archived;
    return Boolean(state.localArchivedPatients && state.localArchivedPatients[key]);
  }

  function getScopedCheckins() {
    if (!isStaff()) {
      return state.checkins.filter(checkinAllowedForCurrentUser);
    }
    if (state.selectedPatient === "all") {
      return state.checkins.filter((c) =>
        state.showArchivedPatients
          ? isPatientArchived(c.senior_name)
          : !isPatientArchived(c.senior_name)
      );
    }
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

  function getPatientActiveAlertLevel(patientName) {
    const key = normalizePatientKey(patientName);
    if (!key) return "green";
    const items = state.checkins.filter((c) => normalizePatientKey(c.senior_name) === key);
    if (items.length === 0) return "green";
    if (typeof computeActiveRiskForPatientItems === "function") {
      return computeActiveRiskForPatientItems(items) || "green";
    }
    return items[0].risk_level || "green";
  }

  function alertPriorityScore(level) {
    if (level === "red") return 2;
    if (level === "yellow") return 1;
    return 0;
  }

  function collectUniquePatients(mode = "active") {
    const byKey = new Map();
    const addName = (raw) => {
      const clean = String(raw || "").trim();
      const key = clean.toLowerCase();
      if (!clean || WILDCARD_PATIENTS.has(key)) return;
      if (!byKey.has(key)) byKey.set(key, clean);
    };
    (state.profilePatients || []).forEach((name) => addName(name));
    state.carePlans.forEach((p) => addName(p.patient_name));
    state.checkins.forEach((c) => addName(c.senior_name));
    Object.values(state.medicalCards || {}).forEach((card) => addName(card?.patient_name));

    let list = Array.from(byKey.values());
    if (mode === "active") {
      list = list.filter((name) => !isPatientArchived(name));
    } else if (mode === "archived") {
      list = list.filter((name) => isPatientArchived(name));
    }

    const locale = state.lang === "ru" ? "ru" : "kk";
    return list.sort((a, b) => {
      const scoreDiff =
        alertPriorityScore(getPatientActiveAlertLevel(b)) -
        alertPriorityScore(getPatientActiveAlertLevel(a));
      if (scoreDiff !== 0) return scoreDiff;
      return a.localeCompare(b, locale);
    });
  }

  function findKnownChatIdForPatient(patientName) {
    const key = normalizePatientKey(patientName);
    if (!key) return "";
    const existingPlan = state.carePlans.find(
      (p) => normalizePatientKey(p.patient_name) === key && String(p.patient_chat_id || "").trim()
    );
    return existingPlan ? String(existingPlan.patient_chat_id).trim() : "";
  }

  function updateSchedulePatientsDatalist() {
    if (!els.schedulePatientsList) return;
    const activeList = collectUniquePatients("active");
    els.schedulePatientsList.innerHTML = activeList
      .map((name) => `<option value="${escapeHtml(name)}"></option>`)
      .join("");
  }

  function syncScheduleChatIdUi(forceShowInput = false) {
    if (!els.planPatientChatIdInput) return;
    const typedPatient = String(els.planPatientInput?.value || "").trim();
    const knownId = findKnownChatIdForPatient(typedPatient);

    if (!forceShowInput && knownId) {
      els.planPatientChatIdInput.value = knownId;
      if (els.planChatidBadgeText) {
        els.planChatidBadgeText.textContent = `TG ID: ${knownId}`;
      }
      if (els.planChatidBadgeRow) els.planChatidBadgeRow.classList.remove("hidden");
      if (els.planChatidInputWrap) els.planChatidInputWrap.classList.add("hidden");
    } else {
      if (els.planChatidBadgeRow) els.planChatidBadgeRow.classList.add("hidden");
      if (els.planChatidInputWrap) els.planChatidInputWrap.classList.remove("hidden");
      if (!forceShowInput && !knownId && !els.planEditId?.value) {
        els.planPatientChatIdInput.value = "";
      }
    }
  }

  function syncFormsToSelectedPatient() {
    if (!isStaff() || els.planEditId.value) return;
    if (state.selectedPatient !== "all") {
      els.planPatientInput.value = state.selectedPatient;
      els.contactPatientInput.value = state.selectedPatient;
      els.planPatientChatIdInput.value = findKnownChatIdForPatient(state.selectedPatient);
    } else {
      els.planPatientInput.value = "";
      els.planPatientChatIdInput.value = "";
      els.contactPatientInput.value = "";
    }
    syncScheduleChatIdUi(false);
  }

  function renderStaffPatientsBar() {
    if (!isStaff()) return;
    updateSchedulePatientsDatalist();
    const activeList = collectUniquePatients("active");
    const archivedList = collectUniquePatients("archived");

    if (els.staffArchiveCount) {
      els.staffArchiveCount.textContent = String(archivedList.length);
    }
    if (els.staffArchiveToggleBtn) {
      els.staffArchiveToggleBtn.classList.toggle("is-active", Boolean(state.showArchivedPatients));
      els.staffArchiveToggleBtn.setAttribute("aria-pressed", String(Boolean(state.showArchivedPatients)));
    }

    const allList = state.showArchivedPatients ? archivedList : activeList;

    if (allList.length === 0) {
      state.selectedPatient = "all";
      els.staffPatientsList.innerHTML = `<span class="entity-meta">${
        state.showArchivedPatients ? t("noArchivedPatients") : t("noPatientsYet")
      }</span>`;
      return;
    }

    if (
      state.selectedPatient !== "all" &&
      !allList.some((name) => normalizePatientKey(name) === normalizePatientKey(state.selectedPatient))
    ) {
      state.selectedPatient = "all";
    }

    const q = String(state.patientSearch || "").trim().toLowerCase();
    const visibleList = q ? allList.filter((name) => name.toLowerCase().includes(q)) : allList;

    const allBtnHtml = state.showArchivedPatients
      ? ""
      : `<button class="patient-chip ${state.selectedPatient === "all" ? "active" : ""}" data-patient="all" type="button">${t("allPatientsBtn")} (${allList.length})</button>`;

    els.staffPatientsList.innerHTML = [
      allBtnHtml,
      ...visibleList.map((name) => {
        const isActive =
          state.selectedPatient !== "all" &&
          normalizePatientKey(state.selectedPatient) === normalizePatientKey(name);
        if (state.showArchivedPatients) {
          return `<button class="patient-chip${isActive ? " active" : ""}" data-patient="${escapeHtml(name)}" type="button">📦 ${escapeHtml(name)}</button>`;
        }
        const alertLevel = getPatientActiveAlertLevel(name);
        const alertClass =
          alertLevel === "red"
            ? " has-alert-red"
            : alertLevel === "yellow"
              ? " has-alert-yellow"
              : "";
        const prefix = alertLevel === "red" ? "🔴 " : alertLevel === "yellow" ? "🟡 " : "";
        return `<button class="patient-chip${isActive ? " active" : ""}${alertClass}" data-patient="${escapeHtml(name)}" type="button">${prefix}${escapeHtml(name)}</button>`;
      }),
    ]
      .filter(Boolean)
      .join("");
  }

  function saveLocalResolutions() {
    try {
      safeStorageSet(STORAGE_RESOLVED_KEY, JSON.stringify(state.localResolutions || {}));
    } catch (_) {}
  }

  function isCheckinResolved(item) {
    if (!item) return false;
    return (
      item.is_resolved === true ||
      Boolean(item.resolved_at) ||
      Boolean(state.localResolutions && state.localResolutions[String(item.id)])
    );
  }

  function getResolvedAt(item) {
    if (!item) return "";
    return (
      item.resolved_at ||
      (state.localResolutions && state.localResolutions[String(item.id)]) ||
      ""
    );
  }

  // Вычисляет активный (не снятый и не перекрытый более новым «green») уровень риска для списка отчётов одного пациента
  function computeActiveRiskForPatientItems(itemsDesc) {
    if (!itemsDesc || itemsDesc.length === 0) return null;
    // Если самый последний ответ пациента спокойный (green) — тревога автоматически снята
    if (itemsDesc[0].risk_level === "green") {
      return "green";
    }
    let worst = null;
    for (const item of itemsDesc) {
      if (item.risk_level === "green") break;
      if (isCheckinResolved(item)) continue;
      const meta = getRiskMeta(item.risk_level);
      if (!worst || meta.priority > worst.priority) worst = meta;
    }
    return worst ? worst.priority === 3 ? "red" : "yellow" : "green";
  }

  // Считает количество активных необработанных тревог («Назар» и «Дабыл») для бейджа колокольчика
  function getActiveUnresolvedAlertsCount() {
    const byPatient = new Map();
    for (const item of state.checkins) {
      const key = normalizePatientKey(item.senior_name) || "_default";
      if (!byPatient.has(key)) byPatient.set(key, []);
      byPatient.get(key).push(item);
    }
    let count = 0;
    for (const items of byPatient.values()) {
      for (const item of items) {
        if (item.risk_level === "green") break;
        if ((item.risk_level === "yellow" || item.risk_level === "red") && !isCheckinResolved(item)) {
          count += 1;
        }
      }
    }
    return count;
  }

  function playAlertTone(kind = "test") {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!state.audioCtx) state.audioCtx = new AudioCtx();
      const ctx = state.audioCtx;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const notes =
        kind === "alarm"
          ? [
              { freq: 880, start: 0, dur: 0.14 },
              { freq: 660, start: 0.18, dur: 0.18 },
            ]
          : [
              { freq: 784, start: 0, dur: 0.09 },
              { freq: 1046.5, start: 0.1, dur: 0.12 },
            ];
      for (const note of notes) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(note.freq, now + note.start);
        gain.gain.setValueAtTime(0.001, now + note.start);
        gain.gain.exponentialRampToValueAtTime(0.14, now + note.start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + note.start + note.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + note.start);
        osc.stop(now + note.start + note.dur + 0.02);
      }
    } catch (_) {}
  }

  function updateSoundToggleUi() {
    if (!els.soundToggleBtn) return;
    const on = Boolean(state.soundEnabled);
    els.soundToggleBtn.setAttribute("aria-pressed", String(on));
    els.soundToggleBtn.classList.toggle("is-sound-on", on);
    els.soundToggleBtn.classList.toggle("is-sound-off", !on);
    if (els.soundToggleIcon) {
      els.soundToggleIcon.textContent = on ? "🔔" : "🔕";
    }
    if (els.soundAlertBadge) {
      const activeCount = getActiveUnresolvedAlertsCount();
      els.soundAlertBadge.textContent = activeCount > 99 ? "99+" : String(activeCount);
      els.soundAlertBadge.classList.toggle("hidden", activeCount <= 0);
    }
  }

  async function handleResolveCheckin(checkinId) {
    if (!checkinId) return;
    const key = String(checkinId);
    if (state.resolvingIds.has(key)) return;
    state.resolvingIds.add(key);

    const resolvedAt = new Date().toISOString();
    state.localResolutions[key] = resolvedAt;
    saveLocalResolutions();

    const target = state.checkins.find((c) => String(c.id) === key);
    if (target) {
      target.is_resolved = true;
      target.resolved_at = resolvedAt;
    }

    renderSummary();
    renderFeed();
    renderHistory();
    updateSoundToggleUi();

    let savedRemote = false;
    if (state.supabaseClient && state.user) {
      try {
        const { error } = await state.supabaseClient
          .from("checkins")
          .update({ is_resolved: true, resolved_at: resolvedAt })
          .eq("id", checkinId);
        if (!error) savedRemote = true;
      } catch (_) {}
    }

    state.resolvingIds.delete(key);
    showToast(savedRemote ? t("resolveSaved") : t("resolveSavedLocally"));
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
      // Учитываем автовосстановление при новом спокойном ответе (green) и ручное закрытие (is_resolved)
      let worst = getRiskMeta("green");
      if (isStaff() && state.selectedPatient === "all") {
        const byPatient = new Map();
        for (const item of todayItems) {
          const pKey = normalizePatientKey(item.senior_name) || "_default";
          if (!byPatient.has(pKey)) byPatient.set(pKey, []);
          byPatient.get(pKey).push(item);
        }
        for (const pItems of byPatient.values()) {
          const level = computeActiveRiskForPatientItems(pItems) || "green";
          const meta = getRiskMeta(level);
          if (meta.priority > worst.priority) worst = meta;
        }
      } else {
        const level = computeActiveRiskForPatientItems(todayItems) || "green";
        worst = getRiskMeta(level);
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
        const isOnce = plan.schedule_type === "once";
        const modeBadge = isOnce
          ? `<span class="time-chip role-chip-relative">📅 ${t("scheduleOnce")}${plan.scheduled_date ? `: ${escapeHtml(plan.scheduled_date)}` : ""}</span>`
          : `<span class="time-chip">🔁 ${t("scheduleDaily")}</span>`;

        return `
          <div class="entity-item${pausedClass}">
            <div class="entity-top">
              <div class="entity-title-row">
                <span class="time-chip">⏰ ${escapeHtml(plan.scheduled_time)} · ${t("almatyLabel")}</span>
                ${modeBadge}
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
    const scopedContacts = getScopedContacts().slice();
    const currentEmail = String(state.user?.email || "").trim().toLowerCase();

    // Для роли «Туысқан / Родственник» всегда показываем первым самого авторизованного пользователя
    let displayItems = scopedContacts;
    if (!isStaff() && state.user) {
      const existingIdx = currentEmail
        ? scopedContacts.findIndex(
            (c) => String(c.email || "").trim().toLowerCase() === currentEmail
          )
        : -1;
      if (existingIdx >= 0) {
        const selfEntry = { ...scopedContacts[existingIdx], _isCurrentUser: true };
        displayItems = [
          selfEntry,
          ...scopedContacts.filter((_, idx) => idx !== existingIdx),
        ];
      } else {
        const selfVirtual = {
          id: "__self__",
          role: "relative",
          preferred_language: state.lang,
          name: state.profile?.full_name || state.user.email?.split("@")[0] || t("roleRelativeChip"),
          patient_name: state.profile?.patient_name || getActivePatientNameForCard() || "",
          telegram_chat_id: null,
          email: state.user.email || "",
          is_active: true,
          _isCurrentUser: true,
          _isVirtualSelf: true,
        };
        displayItems = [selfVirtual, ...scopedContacts];
      }
    }

    const activeCount = displayItems.filter((c) => c.is_active !== false).length;
    els.contactsCount.textContent = String(activeCount);

    if (displayItems.length === 0) {
      const emptyMsg =
        isStaff() && state.selectedPatient !== "all"
          ? t("contactsEmptyForPatient")
          : t("contactsEmpty");
      els.contactsList.innerHTML = `<div class="entity-empty">${emptyMsg}</div>`;
      return;
    }

    els.contactsList.innerHTML = displayItems
      .map((c) => {
        const pausedClass = c.is_active === false ? " is-paused" : "";
        const isStaffContact = c.role === "staff";
        const roleLabel = isStaffContact ? t("roleStaffChip") : t("roleRelativeChip");
        const roleClass = isStaffContact ? "role-chip-staff" : "role-chip-relative";
        const toggleLabel = c.is_active === false ? t("toggleOn") : t("toggleOff");
        const youChip = c._isCurrentUser
          ? `<span class="time-chip you-chip">${t("youBadge")}</span>`
          : "";
        const patientChip = c.patient_name
          ? `<span class="time-chip">👤 ${escapeHtml(c.patient_name)}</span>`
          : "";
        const tgChip = c.telegram_chat_id
          ? `<span class="time-chip tg-chip-ok">TG: ${escapeHtml(c.telegram_chat_id)}</span>`
          : "";
        const emailChip = c.email
          ? `<span class="time-chip role-chip-staff">Email: ${escapeHtml(c.email)}</span>`
          : "";
        const actionsHtml = c._isVirtualSelf
          ? ""
          : `
              <div class="entity-actions">
                <button class="btn-xs" data-contact-action="toggle" data-id="${escapeHtml(c.id)}" type="button">${toggleLabel}</button>
                <button class="btn-xs btn-xs-danger" data-contact-action="delete" data-id="${escapeHtml(c.id)}" type="button">${t("deleteBtn")}</button>
              </div>
            `;

        return `
          <div class="entity-item${pausedClass}">
            <div class="entity-top">
              <div class="entity-title-row">
                ${youChip}
                <span class="time-chip ${roleClass}">${roleLabel}</span>
                <span class="time-chip">${langTag(c.preferred_language)}</span>
                ${patientChip}
                <strong>${escapeHtml(c.name)}</strong>
                ${tgChip}
                ${emailChip}
              </div>
              ${actionsHtml}
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Двуязычный словарь для резервного перевода типовых статусов настроения (если в старых строках БД нет *_kk / *_ru)
  const EMOTION_DICT = [
    { kk: "Сабырлы", ru: "Спокойное" },
    { kk: "Жақсы көңіл-күй", ru: "Хорошее настроение" },
    { kk: "Тұрақты", ru: "Стабильное" },
    { kk: "Жоғары мазасыздық", ru: "Повышенная тревожность" },
    { kk: "Мазасыздық", ru: "Тревожность" },
    { kk: "Шаршау", ru: "Усталость" },
    { kk: "Әлсіздік", ru: "Слабость" },
    { kk: "Абдырау", ru: "Растерянность" },
    { kk: "Көңілсіздік", ru: "Подавленность" },
    { kk: "Ұйқылы", ru: "Сонливость" },
  ];

  function translateEmotionFallback(raw) {
    const clean = String(raw || "").trim();
    if (!clean) return "";
    const low = clean.toLowerCase();
    const hit = EMOTION_DICT.find(
      (row) => row.kk.toLowerCase() === low || row.ru.toLowerCase() === low
    );
    return hit ? hit[state.lang] : clean;
  }

  function pickLocalizedField(item, baseField) {
    if (!item) return "";
    const langKey = `${baseField}_${state.lang}`;
    const otherKey = `${baseField}_${state.lang === "kk" ? "ru" : "kk"}`;
    const primary = String(item[langKey] || "").trim();
    if (primary) return primary;
    const base = String(item[baseField] || "").trim();
    if (base) {
      return baseField === "emotional_state" ? translateEmotionFallback(base) : base;
    }
    const secondary = String(item[otherKey] || "").trim();
    return baseField === "emotional_state" ? translateEmotionFallback(secondary) : secondary;
  }

  function renderCheckinCardHtml(item, staff) {
    const meta = getRiskMeta(item.risk_level);
    const isNewClass = item.id === state.newestId ? " is-new" : "";
    const emotionText = pickLocalizedField(item, "emotional_state");
    const summaryText = pickLocalizedField(item, "summary");
    const clinicalText = pickLocalizedField(item, "clinical_summary");
    const relativeText = pickLocalizedField(item, "relative_alert_text");
    const adviceText = pickLocalizedField(item, "advice_for_family");

    const summaryBlocks = staff
      ? `
        <div class="dual-summary-grid">
          ${
            clinicalText
              ? `<div class="clinical-block"><div class="clinical-header">${t("clinicalHeader")}</div><p class="dual-summary-text">${escapeHtml(clinicalText)}</p></div>`
              : ""
          }
          ${
            relativeText
              ? `<div class="relative-block"><div class="relative-header">${t("relativeHeader")}</div><p class="dual-summary-text">${escapeHtml(relativeText)}</p></div>`
              : ""
          }
        </div>
      `
      : relativeText
        ? `<div class="relative-block" style="margin-bottom:14px"><div class="relative-header">${t("relativeHeader")}</div><p class="dual-summary-text">${escapeHtml(relativeText)}</p></div>`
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
            ${emotionText ? `<span class="badge badge-emotion">🧠 ${escapeHtml(emotionText)}</span>` : ""}
            ${staff ? renderSpeechClarityBadge(item.speech_clarity) : ""}
            ${renderMedsBadge(item.meds_taken)}
          </div>
        </header>

        <p class="report-summary">${escapeHtml(summaryText)}</p>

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
          <p class="advice-text">${escapeHtml(adviceText)}</p>
        </div>

        ${
          item.risk_level === "yellow" || item.risk_level === "red"
            ? (() => {
                const resolved = isCheckinResolved(item);
                const resolvedAt = getResolvedAt(item);
                if (resolved) {
                  const timeStr = resolvedAt ? formatDateTime(resolvedAt) : "";
                  const label = timeStr
                    ? t("resolvedAtText").replace("{time}", timeStr)
                    : t("resolvedBadge");
                  return `<div class="resolve-row"><span class="badge-resolved">${escapeHtml(label)}</span></div>`;
                }
                const busy = state.resolvingIds.has(String(item.id));
                return `<div class="resolve-row"><button class="btn-resolve" data-resolve-id="${escapeHtml(item.id)}" type="button" ${busy ? "disabled" : ""}>${escapeHtml(busy ? t("resolvingBtn") : t("resolveBtn"))}</button></div>`;
              })()
            : ""
        }
      </article>
    `;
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
    els.reportsFeed.innerHTML = filtered.map((item) => renderCheckinCardHtml(item, staff)).join("");
  }

  // Вкладки: Басты бет / Медкарта / Тарих
  function switchTab(tabName) {
    const allowed = ["home", "medcard", "history"];
    const next = allowed.includes(tabName) ? tabName : "home";
    state.activeTab = next;

    els.navTabs.forEach((btn) => {
      const active = btn.dataset.tab === next;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (els.tabHome) els.tabHome.classList.toggle("hidden", next !== "home");
    if (els.tabMedcard) els.tabMedcard.classList.toggle("hidden", next !== "medcard");
    if (els.tabHistory) els.tabHistory.classList.toggle("hidden", next !== "history");

    if (next === "medcard") renderMedcard();
    if (next === "history") renderHistory();
  }

  // Медкарта пациента (с резервным локальным хранилищем)
  const STORAGE_MEDCARDS_KEY = "sc_medcards_v1";

  function loadLocalMedcards() {
    try {
      const raw = safeStorageGet(STORAGE_MEDCARDS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveLocalMedcards(map) {
    try {
      safeStorageSet(STORAGE_MEDCARDS_KEY, JSON.stringify(map || {}));
    } catch (_) {}
  }

  function getActivePatientNameForCard() {
    if (isStaff()) {
      if (state.selectedPatient && state.selectedPatient !== "all") {
        return state.selectedPatient;
      }
      const list = collectUniquePatients();
      return list[0] || "";
    }
    const pName = String(state.profile?.patient_name || "").trim();
    if (pName && !WILDCARD_PATIENTS.has(normalizePatientKey(pName))) return pName;
    const scoped = getScopedCheckins();
    return scoped[0]?.senior_name || "";
  }

  function getMedcardForPatient(patientName) {
    const key = normalizePatientKey(patientName);
    if (!key) return null;
    return (state.medicalCards && state.medicalCards[key]) || null;
  }

  function getInitials(name) {
    const clean = String(name || "").trim();
    if (!clean) return "👤";
    return clean
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("");
  }

  function setPhotoAvatar(imgEl, initialsEl, photoUrl, displayName) {
    if (!imgEl || !initialsEl) return;
    if (photoUrl) {
      imgEl.src = photoUrl;
      imgEl.classList.remove("hidden");
      initialsEl.classList.add("hidden");
    } else {
      imgEl.src = "";
      imgEl.classList.add("hidden");
      initialsEl.textContent = getInitials(displayName);
      initialsEl.classList.remove("hidden");
    }
  }

  function renderMedcard() {
    if (!els.medcardFullname) return;
    const staff = isStaff();
    const patientName = getActivePatientNameForCard();
    const archived = isPatientArchived(patientName);

    const card = getMedcardForPatient(patientName) || {};
    const displayName = card.full_name || patientName || t("defaultSenior");
    const fallback = t("medcardNotSpecified");

    setPhotoAvatar(els.medcardPhotoImg, els.medcardPhotoInitials, card.photo_url, displayName);
    els.medcardFullname.textContent = archived ? `📦 ${displayName}` : displayName;
    els.medcardAge.textContent = card.age ? String(card.age) : "—";
    els.medcardBloodType.textContent = card.blood_type || "—";
    els.medcardAllergies.textContent = card.allergies || fallback;
    els.medcardChronic.textContent = card.chronic_diseases || fallback;
    els.medcardMeds.textContent = card.medications || fallback;
    els.medcardAddress.textContent = card.address || fallback;
    if (els.medcardPhone) els.medcardPhone.textContent = card.phone || fallback;
    if (els.medcardTelegram) els.medcardTelegram.textContent = card.telegram_username || fallback;
    if (els.medcardEmergencyContact) {
      els.medcardEmergencyContact.textContent = card.emergency_contact || fallback;
    }

    if (els.medcardStaffActions) {
      els.medcardStaffActions.classList.toggle("hidden", !staff);
    }
    if (els.medcardArchiveBtn) {
      els.medcardArchiveBtn.textContent = archived ? t("restorePatientBtn") : t("archivePatientBtn");
      els.medcardArchiveBtn.disabled = !patientName;
    }
    if (els.medcardDeleteBtn) {
      const canDeletePermanently =
        staff && Boolean(state.showArchivedPatients) && archived && Boolean(patientName);
      els.medcardDeleteBtn.classList.toggle("hidden", !canDeletePermanently);
      els.medcardDeleteBtn.disabled = !canDeletePermanently;
    }
  }

  async function handleToggleArchivePatient() {
    if (!isStaff()) return;
    const patientName = getActivePatientNameForCard();
    if (!patientName) return;
    const key = normalizePatientKey(patientName);
    const nextArchived = !isPatientArchived(patientName);

    // 1. Локальное обновление (работает сразу, даже если колонка is_archived ещё не добавлена в БД)
    const existing = getMedcardForPatient(patientName) || { patient_name: patientName };
    state.medicalCards[key] = { ...existing, patient_name: patientName, is_archived: nextArchived };
    saveLocalMedcards(state.medicalCards);
    if (nextArchived) {
      state.localArchivedPatients[key] = true;
    } else {
      delete state.localArchivedPatients[key];
    }
    saveLocalArchivedPatients();

    // 2. Обновление в Supabase: medical_cards.is_archived + отключение/включение care_plans
    if (state.supabaseClient && state.user) {
      try {
        const { error } = await state.supabaseClient.from("medical_cards").upsert(
          {
            patient_name: patientName,
            full_name: existing.full_name || patientName,
            is_archived: nextArchived,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "patient_name" }
        );
        if (error) console.warn("medical_cards is_archived fallback to local:", error.message);
      } catch (_) {}

      try {
        await state.supabaseClient
          .from("care_plans")
          .update({ is_active: !nextArchived })
          .ilike("patient_name", patientName);
      } catch (_) {}
    }

    state.carePlans = state.carePlans.map((p) =>
      normalizePatientKey(p.patient_name) === key ? { ...p, is_active: !nextArchived } : p
    );

    if (nextArchived && !state.showArchivedPatients) {
      state.selectedPatient = "all";
    } else if (!nextArchived && state.showArchivedPatients) {
      state.showArchivedPatients = false;
      state.selectedPatient = patientName;
    }

    renderAll();
    showToast(nextArchived ? t("toastPatientArchived") : t("toastPatientRestored"));
  }

  async function handleDeletePatient() {
    if (!isStaff()) return;
    const patientName = getActivePatientNameForCard();
    if (!patientName) return;
    const confirmMsg = t("deletePatientConfirm").replace("{name}", patientName);
    if (!window.confirm(confirmMsg)) return;

    const key = normalizePatientKey(patientName);

    if (state.supabaseClient && state.user) {
      const deletions = [
        state.supabaseClient.from("checkins").delete().ilike("senior_name", patientName),
        state.supabaseClient.from("care_plans").delete().ilike("patient_name", patientName),
        state.supabaseClient.from("alert_contacts").delete().ilike("patient_name", patientName),
        state.supabaseClient.from("medical_cards").delete().ilike("patient_name", patientName),
      ];
      await Promise.allSettled(deletions);
    }

    state.checkins = state.checkins.filter((c) => normalizePatientKey(c.senior_name) !== key);
    state.carePlans = state.carePlans.filter((p) => normalizePatientKey(p.patient_name) !== key);
    state.contacts = state.contacts.filter((c) => normalizePatientKey(c.patient_name) !== key);
    state.profilePatients = (state.profilePatients || []).filter(
      (n) => normalizePatientKey(n) !== key
    );
    delete state.medicalCards[key];
    saveLocalMedcards(state.medicalCards);
    delete state.localArchivedPatients[key];
    saveLocalArchivedPatients();

    state.selectedPatient = "all";
    renderAll();
    showToast(t("toastPatientDeleted"));
  }

  function openMedcardEdit() {
    if (!isStaff() || !els.medcardEditForm) return;
    const patientName = getActivePatientNameForCard();
    const card = getMedcardForPatient(patientName) || {};
    state.pendingPhotoDataUrl = card.photo_url || null;

    els.medcardFullnameInput.value = card.full_name || patientName || "";
    els.medcardAgeInput.value = card.age || "";
    els.medcardBloodInput.value = card.blood_type || "";
    if (els.medcardPhoneInput) els.medcardPhoneInput.value = card.phone || "";
    if (els.medcardTelegramInput) els.medcardTelegramInput.value = card.telegram_username || "";
    if (els.medcardEmergencyContactInput) {
      els.medcardEmergencyContactInput.value = card.emergency_contact || "";
    }
    els.medcardAllergiesInput.value = card.allergies || "";
    els.medcardChronicInput.value = card.chronic_diseases || "";
    els.medcardMedsInput.value = card.medications || "";
    els.medcardAddressInput.value = card.address || "";
    if (els.medcardPhotoInput) els.medcardPhotoInput.value = "";

    els.medcardReadonlyGrid.classList.add("hidden");
    els.medcardEditForm.classList.remove("hidden");
  }

  function closeMedcardEdit() {
    if (!els.medcardEditForm) return;
    state.pendingPhotoDataUrl = null;
    els.medcardEditForm.classList.add("hidden");
    els.medcardReadonlyGrid.classList.remove("hidden");
    renderMedcard();
  }

  function compressImageToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("File read failed"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Image decode failed"));
        img.onload = () => {
          const maxDim = 360;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleMedcardPhotoChange(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      state.pendingPhotoDataUrl = dataUrl;
      setPhotoAvatar(
        els.medcardPhotoImg,
        els.medcardPhotoInitials,
        dataUrl,
        els.medcardFullnameInput.value || getActivePatientNameForCard()
      );
    } catch (err) {
      console.error("Photo compression failed:", err);
    }
  }

  async function handleMedcardSubmit(event) {
    event.preventDefault();
    if (!isStaff()) return;

    const activeName = getActivePatientNameForCard() || els.medcardFullnameInput.value.trim();
    if (!activeName) return;
    const key = normalizePatientKey(activeName);
    const existing = getMedcardForPatient(activeName) || {};

    const payload = {
      patient_name: activeName,
      full_name: els.medcardFullnameInput.value.trim() || activeName,
      age: els.medcardAgeInput.value ? String(els.medcardAgeInput.value).trim() : null,
      blood_type: els.medcardBloodInput.value.trim() || null,
      phone: els.medcardPhoneInput ? els.medcardPhoneInput.value.trim() || null : existing.phone || null,
      telegram_username: els.medcardTelegramInput
        ? els.medcardTelegramInput.value.trim() || null
        : existing.telegram_username || null,
      emergency_contact: els.medcardEmergencyContactInput
        ? els.medcardEmergencyContactInput.value.trim() || null
        : existing.emergency_contact || null,
      allergies: els.medcardAllergiesInput.value.trim() || null,
      chronic_diseases: els.medcardChronicInput.value.trim() || null,
      medications: els.medcardMedsInput.value.trim() || null,
      address: els.medcardAddressInput.value.trim() || null,
      photo_url: state.pendingPhotoDataUrl !== null ? state.pendingPhotoDataUrl : existing.photo_url || null,
      updated_at: new Date().toISOString(),
    };

    state.medicalCards[key] = payload;
    saveLocalMedcards(state.medicalCards);

    if (state.supabaseClient && state.user) {
      try {
        let { error } = await state.supabaseClient
          .from("medical_cards")
          .upsert(payload, { onConflict: "patient_name" });
        if (error && /phone|telegram_username|emergency_contact/i.test(error.message || "")) {
          const {
            phone: _p,
            telegram_username: _tg,
            emergency_contact: _ec,
            ...basePayload
          } = payload;
          ({ error } = await state.supabaseClient
            .from("medical_cards")
            .upsert(basePayload, { onConflict: "patient_name" }));
        }
        if (error) console.warn("medical_cards upsert fallback to local:", error.message);
      } catch (_) {}
    }

    showToast(t("medcardSavedToast"));
    closeMedcardEdit();
    renderStaffPatientsBar();
  }

  // Вкладка «Тарих» — история всех отчётов с группировкой по дням и поиском
  function formatDayHeading(isoString) {
    if (!isoString) return "";
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    const now = new Date();
    const startOf = (dt) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime();
    const diffDays = Math.round((startOf(now) - startOf(d)) / 86400000);
    if (diffDays === 0) return t("todayWord");
    if (diffDays === 1) return t("yesterdayWord");
    const locale = state.lang === "ru" ? "ru-RU" : "kk-KZ";
    return d.toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
  }

  function renderHistory() {
    if (!els.historyFeed) return;
    const scoped = getScopedCheckins();
    const q = String(state.historySearch || "").trim().toLowerCase();

    const filtered = q
      ? scoped.filter((item) => {
          const hay = [
            item.senior_name,
            item.transcript,
            pickLocalizedField(item, "summary"),
            pickLocalizedField(item, "clinical_summary"),
            pickLocalizedField(item, "relative_alert_text"),
            pickLocalizedField(item, "emotional_state"),
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        })
      : scoped;

    if (els.historyTotalCount) {
      els.historyTotalCount.textContent = String(filtered.length);
    }

    if (filtered.length === 0) {
      els.historyFeed.innerHTML = `
        <div class="empty-state">
          <h3>${t("historyEmpty")}</h3>
        </div>
      `;
      return;
    }

    const staff = isStaff();
    const groups = new Map();
    for (const item of filtered) {
      const heading = formatDayHeading(item.created_at) || "—";
      if (!groups.has(heading)) groups.set(heading, []);
      groups.get(heading).push(item);
    }

    const htmlParts = [];
    for (const [heading, items] of groups.entries()) {
      htmlParts.push(`<div class="history-day-heading">${escapeHtml(heading)}</div>`);
      for (const item of items) {
        htmlParts.push(renderCheckinCardHtml(item, staff));
      }
    }
    els.historyFeed.innerHTML = htmlParts.join("");
  }

  // Экстренная карточка SOS — 103
  function getSosSnapshot() {
    const patientName = getActivePatientNameForCard();
    const card = getMedcardForPatient(patientName) || {};
    const scoped = getScopedCheckins();
    const latest = scoped[0] || null;
    const fallback = t("medcardNotSpecified");
    const fullName = card.full_name || patientName || latest?.senior_name || t("defaultSenior");
    const aiConclusion = latest
      ? pickLocalizedField(latest, isStaff() ? "clinical_summary" : "summary") ||
        pickLocalizedField(latest, "summary") ||
        t("sosNoAiYet")
      : t("sosNoAiYet");

    return {
      photoUrl: card.photo_url || "",
      fullName,
      age: card.age ? String(card.age) : "—",
      bloodType: card.blood_type || "—",
      address: card.address || fallback,
      phone: String(card.phone || "").trim(),
      emergencyContact: String(card.emergency_contact || "").trim(),
      allergies: card.allergies || fallback,
      medications: card.medications || fallback,
      aiConclusion,
      latestTime: latest ? formatDateTime(latest.created_at) : "",
    };
  }

  function openSosModal() {
    const overlay = els.sosModalOverlay || document.getElementById("sos-modal-overlay");
    if (!overlay) return;
    const snap = getSosSnapshot();
    setPhotoAvatar(els.sosPhotoImg, els.sosPhotoInitials, snap.photoUrl, snap.fullName);
    els.sosFullname.textContent = snap.fullName;
    els.sosAge.textContent = snap.age;
    els.sosBlood.textContent = snap.bloodType;
    els.sosAddress.textContent = snap.address;
    if (els.sosPhoneRow && els.sosPhone) {
      els.sosPhone.textContent = snap.phone || "";
      els.sosPhoneRow.classList.toggle("hidden", !snap.phone);
    }
    if (els.sosEmergencyRow && els.sosEmergencyContact) {
      els.sosEmergencyContact.textContent = snap.emergencyContact || "";
      els.sosEmergencyRow.classList.toggle("hidden", !snap.emergencyContact);
    }
    els.sosAllergies.textContent = snap.allergies;
    els.sosMeds.textContent = snap.medications;
    els.sosLatestAi.textContent = snap.latestTime
      ? `[${snap.latestTime}] ${snap.aiConclusion}`
      : snap.aiConclusion;

    overlay.classList.remove("hidden");
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
  }

  function closeSosModal() {
    const overlay = els.sosModalOverlay || document.getElementById("sos-modal-overlay");
    if (!overlay) return;
    overlay.classList.remove("is-open");
    overlay.classList.add("hidden");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
  }

  async function copySosSummary() {
    const snap = getSosSnapshot();
    const lines =
      state.lang === "ru"
        ? [
            `🚨 ЭКСТРЕННАЯ СВОДКА (103) — Senior Companion`,
            `Пациент: ${snap.fullName}`,
            `Возраст: ${snap.age} | Группа крови: ${snap.bloodType}`,
            `Адрес: ${snap.address}`,
            ...(snap.phone ? [`Телефон пациента: ${snap.phone}`] : []),
            ...(snap.emergencyContact
              ? [`Контакт родственника / сиделки: ${snap.emergencyContact}`]
              : []),
            `Аллергии на лекарства: ${snap.allergies}`,
            `Принимаемые лекарства: ${snap.medications}`,
            `Последнее заключение ИИ: ${snap.latestTime ? `[${snap.latestTime}] ` : ""}${snap.aiConclusion}`,
          ]
        : [
            `🚨 ШҰҒЫЛ ҚОРЫТЫНДЫ (103) — Senior Companion`,
            `Пациент: ${snap.fullName}`,
            `Жасы: ${snap.age} | Қан тобы: ${snap.bloodType}`,
            `Мекенжайы: ${snap.address}`,
            ...(snap.phone ? [`Пациент телефоны: ${snap.phone}`] : []),
            ...(snap.emergencyContact
              ? [`Туысы / күтуші байланысы: ${snap.emergencyContact}`]
              : []),
            `Дәрілерге аллергия: ${snap.allergies}`,
            `Қабылдайтын дәрілер: ${snap.medications}`,
            `ЖИ-дің соңғы қорытындысы: ${snap.latestTime ? `[${snap.latestTime}] ` : ""}${snap.aiConclusion}`,
          ];
    const text = lines.join("\n");
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(t("sosCopiedToast"));
    } catch (_) {
      showToast(t("sosCopiedToast"));
    }
  }

  function renderAll() {
    applyRoleLayout();
    renderStaffPatientsBar();
    renderSummary();
    renderCarePlans();
    renderContacts();
    renderFeed();
    renderMedcard();
    renderHistory();
    updateSoundToggleUi();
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
            const hasAlert = newlyArrived.some(
              (i) => (i.risk_level === "yellow" || i.risk_level === "red") && !isCheckinResolved(i)
            );
            if (hasAlert && isStaff() && state.soundEnabled) {
              playAlertTone("alarm");
            }
            showToast(`${t("toastNewCheckin")} ${newlyArrived[0].senior_name || t("defaultSenior")}`);
          }
          state.checkins = scopedData;
          renderStaffPatientsBar();
          renderSummary();
          renderFeed();
          renderHistory();
          updateSoundToggleUi();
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

      // Загружаем всех пациентов из таблицы profiles (Аяулы, Қамар и остальные)
      try {
        const { data, error } = await state.supabaseClient
          .from("profiles")
          .select("patient_name, full_name, role");
        if (!error && Array.isArray(data)) {
          const names = [];
          for (const row of data) {
            const pName = String(row.patient_name || "").trim();
            if (pName && !WILDCARD_PATIENTS.has(pName.toLowerCase())) {
              names.push(pName);
            }
          }
          state.profilePatients = names;
        }
      } catch (_) {}
    } else {
      state.carePlans = [];
      state.profilePatients = [];
    }

    try {
      const { data, error } = await state.supabaseClient
        .from("alert_contacts")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && Array.isArray(data)) state.contacts = data;
    } catch (_) {}

    // Загружаем медкарты (из Supabase + резервный кеш localStorage)
    const mergedCards = { ...loadLocalMedcards() };
    try {
      const { data, error } = await state.supabaseClient.from("medical_cards").select("*");
      if (!error && Array.isArray(data)) {
        for (const row of data) {
          const key = normalizePatientKey(row.patient_name);
          if (key) mergedCards[key] = row;
        }
      }
    } catch (_) {}
    state.medicalCards = mergedCards;

    renderStaffPatientsBar();
    renderCarePlans();
    renderContacts();
    renderMedcard();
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
                if (
                  isStaff() &&
                  state.soundEnabled &&
                  (incoming.risk_level === "yellow" || incoming.risk_level === "red") &&
                  !isCheckinResolved(incoming)
                ) {
                  playAlertTone("alarm");
                }
                renderStaffPatientsBar();
                renderSummary();
                renderFeed();
                renderHistory();
                updateSoundToggleUi();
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
    const patient_name = role === "staff" ? "*" : els.signupPatient.value.trim();
    const clinic_name = role === "staff" ? String(els.signupClinicName?.value || "").trim() : "";
    const email = els.signupEmail.value.trim();
    const password = els.signupPassword.value;

    if (role === "staff") {
      if (!clinic_name) {
        showAuthMessage(t("clinicNameRequired"), true);
        if (els.signupClinicName) els.signupClinicName.focus();
        return;
      }
      const enteredCode = String(els.signupClinicCode?.value || "").trim();
      if (!isValidClinicInviteCode(clinic_name, enteredCode)) {
        showAuthMessage(t("clinicCodeInvalid"), true);
        if (els.signupClinicCode) els.signupClinicCode.focus();
        return;
      }
    }

    try {
      const metadata = role === "staff"
        ? { full_name, role, patient_name, clinic_name }
        : { full_name, role, patient_name };
      const { data, error } = await client.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
        },
      });
      if (error) throw error;

      if (data.user && role === "staff" && clinic_name) {
        saveLocalClinicName(data.user.id, clinic_name);
      }

      if (data.session && data.user) {
        const profilePayload =
          role === "staff" && clinic_name
            ? { id: data.user.id, full_name, role, patient_name, clinic_name }
            : { id: data.user.id, full_name, role, patient_name };
        const { error: upsertErr } = await client
          .from("profiles")
          .upsert(profilePayload, { onConflict: "id" });
        if (upsertErr && /clinic_name/i.test(upsertErr.message || "")) {
          await client
            .from("profiles")
            .upsert({ id: data.user.id, full_name, role, patient_name }, { onConflict: "id" });
        }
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

  // CRUD: care_plans (поддержка нескольких временных слотов и режима «Күн сайын / Бір реттік»)
  function getSelectedScheduleType() {
    const checked = els.carePlanForm.querySelector('input[name="plan-schedule-type"]:checked');
    return checked && checked.value === "once" ? "once" : "daily";
  }

  function syncPlanScheduleModeUi() {
    if (!els.planDateField || !els.planDateInput) return;
    const isOnce = getSelectedScheduleType() === "once";
    els.planDateField.classList.toggle("hidden", !isOnce);
    els.planDateInput.required = isOnce;
    if (isOnce && !els.planDateInput.value) {
      els.planDateInput.value = new Date().toISOString().slice(0, 10);
    }
  }

  function resetCarePlanForm() {
    els.planEditId.value = "";
    els.carePlanForm.reset();
    els.planLangInput.value = "kk";
    const dailyRadio = els.carePlanForm.querySelector('input[name="plan-schedule-type"][value="daily"]');
    if (dailyRadio) dailyRadio.checked = true;
    if (els.planDateInput) els.planDateInput.value = "";
    syncPlanScheduleModeUi();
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
    const schedule_type = getSelectedScheduleType();
    const scheduled_date =
      schedule_type === "once" && els.planDateInput ? els.planDateInput.value.trim() || null : null;
    const slots = readPlanSlots().filter((s) => s.scheduled_time && s.scenario_prompt);

    if (!staff_name || !patient_name || !patient_chat_id || slots.length === 0) return;

    try {
      if (editId) {
        const slot = slots[0];
        const updatePayload = {
          staff_name,
          patient_name,
          patient_chat_id,
          language,
          schedule_type,
          scheduled_date,
          scheduled_time: slot.scheduled_time,
          medication_list: slot.medication_list,
          scenario_prompt: slot.scenario_prompt,
          is_active: true,
        };
        let { error } = await state.supabaseClient
          .from("care_plans")
          .update(updatePayload)
          .eq("id", editId);
        if (error && /schedule_type|scheduled_date/i.test(error.message || "")) {
          const { schedule_type: _st, scheduled_date: _sd, ...fallbackPayload } = updatePayload;
          ({ error } = await state.supabaseClient
            .from("care_plans")
            .update(fallbackPayload)
            .eq("id", editId));
        }
        if (error) throw error;
        showToast(t("toastPlanUpdated"));
      } else {
        const rows = slots.map((slot) => ({
          owner_id: state.user.id,
          staff_name,
          patient_name,
          patient_chat_id,
          language,
          schedule_type,
          scheduled_date,
          scheduled_time: slot.scheduled_time,
          medication_list: slot.medication_list,
          scenario_prompt: slot.scenario_prompt,
          is_active: true,
        }));
        let { error } = await state.supabaseClient.from("care_plans").insert(rows);
        if (error && /schedule_type|scheduled_date/i.test(error.message || "")) {
          const fallbackRows = rows.map(({ schedule_type: _st, scheduled_date: _sd, ...rest }) => rest);
          ({ error } = await state.supabaseClient.from("care_plans").insert(fallbackRows));
        }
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
      const modeVal = target.schedule_type === "once" ? "once" : "daily";
      const modeRadio = els.carePlanForm.querySelector(
        `input[name="plan-schedule-type"][value="${modeVal}"]`
      );
      if (modeRadio) modeRadio.checked = true;
      if (els.planDateInput) els.planDateInput.value = target.scheduled_date || "";
      syncPlanScheduleModeUi();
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

  // Вкладки (Басты бет / Медкарта / Тарих)
  els.navTabs.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab || "home"));
  });

  // Поиск по списку пациентов и по истории
  if (els.staffPatientSearch) {
    els.staffPatientSearch.addEventListener("input", () => {
      state.patientSearch = els.staffPatientSearch.value || "";
      renderStaffPatientsBar();
    });
  }
  if (els.historySearchInput) {
    els.historySearchInput.addEventListener("input", () => {
      state.historySearch = els.historySearchInput.value || "";
      renderHistory();
    });
  }

  // Переключатель режима расписания (Күн сайын / Бір реттік)
  els.carePlanForm.querySelectorAll('input[name="plan-schedule-type"]').forEach((radio) => {
    radio.addEventListener("change", syncPlanScheduleModeUi);
  });

  // Переключатель «Архив» в верхней панели пациентов медперсонала
  if (els.staffArchiveToggleBtn) {
    els.staffArchiveToggleBtn.addEventListener("click", () => {
      state.showArchivedPatients = !state.showArchivedPatients;
      state.selectedPatient = "all";
      renderAll();
    });
  }

  // Медкарта (редактирование, фото, архивация и удаление пациента для медперсонала)
  if (els.medcardEditBtn) els.medcardEditBtn.addEventListener("click", openMedcardEdit);
  if (els.medcardArchiveBtn) els.medcardArchiveBtn.addEventListener("click", handleToggleArchivePatient);
  if (els.medcardDeleteBtn) els.medcardDeleteBtn.addEventListener("click", handleDeletePatient);
  if (els.medcardCancelBtn) els.medcardCancelBtn.addEventListener("click", closeMedcardEdit);
  if (els.medcardEditForm) els.medcardEditForm.addEventListener("submit", handleMedcardSubmit);
  if (els.medcardPhotoInput) els.medcardPhotoInput.addEventListener("change", handleMedcardPhotoChange);

  // Экстренная кнопка SOS — 103 (прямой обработчик + делегирование на document.body для десктопа и мобильных)
  if (els.sosBtn) {
    els.sosBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openSosModal();
    });
  }
  if (els.sosModalClose) {
    els.sosModalClose.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      closeSosModal();
    });
  }
  if (els.sosModalOverlay) {
    els.sosModalOverlay.addEventListener("click", (event) => {
      if (event.target === els.sosModalOverlay) closeSosModal();
    });
  }
  if (els.sosCopyBtn) els.sosCopyBtn.addEventListener("click", copySosSummary);

  document.body.addEventListener("click", (event) => {
    if (event.target.closest("#sos-btn")) {
      event.preventDefault();
      openSosModal();
      return;
    }
    if (event.target.closest("#sos-modal-close")) {
      event.preventDefault();
      closeSosModal();
    }
  });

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
    renderMedcard();
    renderHistory();
  });

  els.carePlanForm.addEventListener("submit", handleCarePlanSubmit);
  els.planCancelEditBtn.addEventListener("click", resetCarePlanForm);
  if (els.planPatientInput) {
    els.planPatientInput.addEventListener("input", () => syncScheduleChatIdUi(false));
    els.planPatientInput.addEventListener("change", () => syncScheduleChatIdUi(false));
  }
  if (els.planChatidEditBtn) {
    els.planChatidEditBtn.addEventListener("click", () => {
      syncScheduleChatIdUi(true);
      if (els.planPatientChatIdInput) els.planPatientChatIdInput.focus();
    });
  }
  els.carePlansList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-plan-action]");
    if (btn) handleCarePlanAction(btn.dataset.planAction, btn.dataset.id);
  });

  function openSettingsDrawer() {
    if (!els.settingsDrawerOverlay) return;
    if (!isStaff() && els.contactPatientInput) {
      const lockedPatient =
        String(state.profile?.patient_name || "").trim() || getActivePatientNameForCard() || "";
      els.contactPatientInput.value = lockedPatient;
      els.contactPatientInput.readOnly = true;
      els.contactPatientInput.placeholder = "";
      els.contactPatientInput.classList.add("is-readonly");
    }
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
    if (event.key !== "Escape") return;
    if (els.sosModalOverlay && els.sosModalOverlay.classList.contains("is-open")) {
      closeSosModal();
    } else if (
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

  // Колокольчик звуковых уведомлений (Медперсонал)
  if (els.soundToggleBtn) {
    els.soundToggleBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      state.soundEnabled = !state.soundEnabled;
      safeStorageSet(STORAGE_SOUND_KEY, state.soundEnabled ? "on" : "off");
      updateSoundToggleUi();
      if (state.soundEnabled) {
        playAlertTone("test");
        showToast(t("soundOn"));
      } else {
        showToast(t("soundOff"));
      }
    });
  }

  // Ручное закрытие тревоги («Қаралды / Снять тревогу») на Главной и в Истории
  if (els.reportsFeed) {
    els.reportsFeed.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-resolve-id]");
      if (btn) handleResolveCheckin(btn.dataset.resolveId);
    });
  }
  if (els.historyFeed) {
    els.historyFeed.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-resolve-id]");
      if (btn) handleResolveCheckin(btn.dataset.resolveId);
    });
  }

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

  els.signupForm.querySelectorAll('input[name="signup-role"]').forEach((radio) => {
    radio.addEventListener("change", syncSignupRoleFields);
  });

  async function init() {
    applyStaticTranslations();
    syncSignupRoleFields();
    syncPlanScheduleModeUi();
    updateSoundToggleUi();
    switchTab("home");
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
