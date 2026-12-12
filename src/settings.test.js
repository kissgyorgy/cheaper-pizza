import { expect, test } from "bun:test";
import { settingsFor } from "./settings";

test("the language and region control different defaults", () => {
  for (const [tag, language, unit, currency] of [
    ["hu", "hu", "cm", "HUF"],
    ["hu-HU", "hu", "cm", "HUF"],
    ["en-HU", "en", "cm", "HUF"],
    ["hu-US", "hu", "in", "USD"],
    ["en-US", "en", "in", "USD"],
    ["en-GB", "en", "cm", "GBP"],
    ["fr-CA", "en", "cm", "CAD"],
    ["en-AU", "en", "cm", "AUD"],
    ["de-DE", "en", "cm", "EUR"],
    ["hi-IN", "en", "cm", "INR"],
    ["not a locale", "en", "in", "USD"],
  ]) {
    expect(settingsFor(tag)).toEqual({ language, unit, currency });
  }
});

test("saved preferences override the browser only when supported", () => {
  const saved = { language: "en", unit: "in", currency: "EUR" };
  expect(settingsFor("hu-HU", saved)).toEqual(saved);
  expect(settingsFor("hu-HU", { unit: "in" })).toEqual({
    language: "hu",
    unit: "in",
    currency: "HUF",
  });
  expect(
    settingsFor("hu-HU", { language: "fr", currency: "JPY", unit: "m" }),
  ).toEqual(settingsFor("hu-HU"));
});
