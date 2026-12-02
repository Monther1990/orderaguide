// Pure text helpers (no bundler features) — shared by the panel and scripts/voice.mjs.
/** Text of a topic field in the help language: EN/AR from the registry, others from the locale file. */
export function topicText(topic, field, helpLang, locale, appLang) {
  const own = topic[field];
  if (helpLang === 'en' || helpLang === 'ar') return own?.[helpLang] ?? own?.en ?? '';
  return locale?.topics?.[topic.id]?.[field] ?? own?.[appLang] ?? own?.en ?? '';
}
/**
 * Step sentence in the help language. Sentences name on-screen buttons with {tokens};
 * each token becomes the label EXACTLY as the screen shows it (screen = app language, EN or AR),
 * in quotes — so a Bengali sentence says “Save” on an English screen and «حفظ» on an Arabic one.
 */
export function stepText(topic, i, helpLang, locale, screenLang) {
  const st = topic.steps[i];
  if (!st) return '';
  let raw;
  if (helpLang === 'en' || helpLang === 'ar') raw = st[helpLang] ?? st.en;
  else raw = locale?.topics?.[topic.id]?.steps?.[i] ?? st.en;
  return fillLabels(raw, topic.labels, screenLang, helpLang);
}

export function fillLabels(raw, labels, screenLang, helpLang) {
  const [o, c] = helpLang === 'ar' || helpLang === 'fa' ? ['«', '»'] : ['“', '”'];
  return String(raw).replace(/\{(\w+)\}/g, (m, key) => {
    const l = labels?.[key];
    if (!l) return m;
    return `${o}${l[screenLang] ?? l.en}${c}`;
  });
}

/** The screen language the narration was recorded for: Arabic screens for ar/fa, English otherwise. */
export const voiceScreenLang = (helpLang) => (helpLang === 'ar' || helpLang === 'fa' ? 'ar' : 'en');
/** key = "<app>.<area>" (the AREAS key). */
export function areaText(area, field, helpLang, locale, appLang, key) {
  if (!area) return '';
  if (helpLang === 'en' || helpLang === 'ar') return area[field]?.[helpLang] ?? area[field]?.en ?? '';
  return locale?.areas?.[key]?.[field] ?? area[field]?.[appLang] ?? area[field]?.en ?? '';
}
