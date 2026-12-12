export const currencies = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CAD: "$",
  AUD: "$",
  HUF: "Ft",
  INR: "₹",
};

const euroRegions = new Set([
  "AD",
  "AT",
  "BE",
  "BG",
  "CY",
  "DE",
  "EE",
  "ES",
  "FI",
  "FR",
  "GR",
  "HR",
  "IE",
  "IT",
  "LT",
  "LU",
  "LV",
  "MC",
  "ME",
  "MT",
  "NL",
  "PT",
  "SI",
  "SK",
  "SM",
  "VA",
  "XK",
]);
const regionalCurrencies = {
  AU: "AUD",
  CA: "CAD",
  GB: "GBP",
  HU: "HUF",
  IN: "INR",
};

const storageKey = "cheaper-pizza.settings";

export function settingsFor(tag, saved) {
  let locale;
  try {
    // Infer a region for language-only browser tags such as "hu".
    locale = new Intl.Locale(tag).maximize();
  } catch {
    locale = new Intl.Locale("en-US");
  }
  const { language, region } = locale;
  const currency = euroRegions.has(region) ? "EUR" : regionalCurrencies[region];
  const settings = {
    language: language === "hu" ? "hu" : "en",
    unit: ["US", "LR", "MM"].includes(region) ? "in" : "cm",
    currency: currency ?? "USD",
  };
  if (["en", "hu"].includes(saved?.language))
    settings.language = saved.language;
  if (["in", "cm"].includes(saved?.unit)) settings.unit = saved.unit;
  if (Object.keys(currencies).includes(saved?.currency)) {
    settings.currency = saved.currency;
  }
  return settings;
}

export function loadSettings() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    // Private browsing can block storage, and old data may be malformed.
  }
  return settingsFor(navigator.language, saved);
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(settings));
  } catch {
    // The active session still works without persistent storage.
  }
}
