import { expect, test } from "bun:test";
import { initialPizzas, nextPizza, pizzaName } from "./pizzas";
import { formatters, translations } from "./translations";

test("only preset names change with the language", () => {
  const { en, hu } = translations;
  const pizzas = initialPizzas("HUF");
  expect(pizzaName(pizzas[1], en)).toBe("Veggie");
  expect(pizzaName(pizzas[1], hu)).toBe("Zöldséges");
  const custom = { ...pizzas[1], name: "Négy évszak" };
  expect(pizzaName(custom, en)).toBe("Négy évszak");
  pizzas.push(nextPizza(pizzas, "HUF"));
  const fourth = nextPizza(pizzas, "HUF");
  expect(pizzaName(fourth, en)).toBe("Pizza 4");
  expect(pizzaName(fourth, hu)).toBe("4. pizza");
});

test("numbers, currency placement and small savings follow the selected language", () => {
  const hu = formatters("hu", "HUF");
  const en = formatters("en", "USD");
  expect(hu.savings(0.123)).toBe("12,3%");
  expect(hu.savings(0.0001)).toBe("<0,1%");
  expect(hu.price(1.234).replace(/\s/, " ")).toBe("1,234 Ft");
  expect(hu.area(50)).toBe("50,0");
  expect(en.total(12)).toBe("$12.00");
  expect(en.savings(0.123)).toBe("12.3%");
});
