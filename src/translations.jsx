export const translations = {
  en: {
    title: "Cheaper Pizza — Pizza Calculator",
    description:
      "Compare pizza sizes, quantities and prices to find the best value per square inch or centimeter.",
    question: "Which pizza is",
    cheaper: "cheaper?",
    language: "Language",
    unit: "Diameter unit",
    currency: "Currency",
    reset: "Reset",
    add: "Add pizza",
    pizzas: {
      pepperoni: "Pepperoni",
      veggie: "Veggie",
      margherita: "Margherita",
    },
    numbered: (n) => `Pizza ${n}`,
    pizzaName: "Pizza name",
    rename: (name) => `Rename ${name}`,
    remove: (name) => `Remove ${name}`,
    best: "Best value",
    quantity: "Quantity",
    decrease: (name) => `Decrease ${name} quantity`,
    increase: (name) => `Increase ${name} quantity`,
    diameter: "Diameter",
    each: "Price each",
    totalArea: "Total area",
    totalPrice: "Total price",
    price: "Price",
    single: "Add another pizza to compare prices.",
    invalid:
      "Enter a whole number of pizzas, a positive diameter and a price of zero or more.",
    tie: (unit) => `It’s a tie for the lowest price per ${squareUnit(unit)}!`,
    verdict: (name, percent, unit, many) => (
      <>
        {name} is <em>{percent} cheaper</em> per {squareUnit(unit)}
        {many && " than the next best pizza"}!
      </>
    ),
    how: "How it works",
    explanation: (unit) =>
      `A pizza’s area is π × (diameter ÷ 2)². Multiply the area and price by the quantity to get your order totals. Divide total price by total area to compare value. The lowest price per ${unit}² wins, and the percentage shows the savings over the next best deal.`,
  },
  hu: {
    title: "Melyik pizza olcsóbb? — Pizzakalkulátor",
    description:
      "Hasonlítsd össze a pizzák méretét, darabszámát és árát, és nézd meg, melyik éri meg a legjobban!",
    question: "Melyik pizza",
    cheaper: "olcsóbb?",
    language: "Nyelv",
    unit: "Az átmérő mértékegysége",
    currency: "Pénznem",
    reset: "Alaphelyzet",
    add: "Új pizza",
    pizzas: {
      pepperoni: "Szalámis",
      veggie: "Zöldséges",
      margherita: "Margherita",
    },
    numbered: (n) => `${n}. pizza`,
    pizzaName: "Pizza neve",
    rename: (name) => `${name} átnevezése`,
    remove: (name) => `${name} eltávolítása`,
    best: "Legjobb vétel",
    quantity: "Darabszám",
    decrease: (name) => `${name}: darabszám csökkentése`,
    increase: (name) => `${name}: darabszám növelése`,
    diameter: "Átmérő",
    each: "Darabár",
    totalArea: "Összterület",
    totalPrice: "Végösszeg",
    price: "Ár",
    single: "Az összehasonlításhoz adj hozzá még egy pizzát!",
    invalid:
      "A darabszám pozitív egész szám legyen, az átmérő legyen nagyobb nullánál, az ár pedig ne legyen negatív!",
    tie: (unit) =>
      `Döntetlen! Több pizzának is ugyanannyi az ára ${unit}²-enként.`,
    verdict: (name, percent, unit, many) => (
      <>
        {name}: <em>{percent}-kal olcsóbb</em> {unit}²-enként
        {many && " a második legjobb ajánlatnál"}!
      </>
    ),
    how: "Hogyan számolunk?",
    explanation: (unit) =>
      `Egy pizza területe: π × (átmérő ÷ 2)². A területet és a darabárat is megszorozzuk a darabszámmal. A végösszeget elosztjuk az összterülettel, így megkapjuk 1 ${unit}² árát. A legalacsonyabb egységár nyer. A százalék azt mutatja, mennyit spórolsz a második legjobb ajánlathoz képest.`,
  },
};

function squareUnit(unit) {
  return unit === "in" ? "square inch" : "square centimeter";
}

export function formatters(language, currency) {
  const money = {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  };
  const format = (options) => new Intl.NumberFormat(language, options).format;
  const percent = format({ style: "percent", maximumFractionDigits: 1 });
  const decimal = format({ useGrouping: false, maximumFractionDigits: 2 });
  return {
    // Keep trailing separators and zeros while typing. Only converted diameters
    // arrive as numbers and need rounding for display.
    input(value) {
      if (typeof value === "number") return decimal(value);
      return language === "hu" ? value.replace(".", ",") : value;
    },
    area: format({ minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    total: format({
      ...money,
      minimumFractionDigits: currency === "HUF" ? 0 : 2,
      maximumFractionDigits: 2,
    }),
    price: format({
      ...money,
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    }),
    savings: (value) => (value < 0.001 ? `<${percent(0.001)}` : percent(value)),
  };
}
