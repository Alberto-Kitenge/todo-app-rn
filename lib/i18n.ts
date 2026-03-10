import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";

import en from "@/locales/en.json";
import fr from "@/locales/fr.json";

const i18n = new I18n({ en, fr });

const deviceLanguage = getLocales()[0]?.languageCode ?? "en";
i18n.locale = deviceLanguage.startsWith("fr") ? "fr" : "en";
i18n.enableFallback = true;

export default i18n;
export const t = i18n.t.bind(i18n);
