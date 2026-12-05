() => {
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
    }
  }

  init();
})();
