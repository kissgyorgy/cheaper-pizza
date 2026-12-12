import { expect, test } from "bun:test";
import { calculate, compare, diameterIn } from "./calculator";

const small = { quantity: "2", diameter: "10", unit: "in", price: "12.00" };
const large = { quantity: "1", diameter: "16", unit: "in", price: "22.00" };

test("quantity scales the order totals but not the price per unit area", () => {
  const result = calculate(small);
  expect(result.totalArea).toBeCloseTo(157.08);
  expect(result.totalPrice).toBe(24);
  expect(result.unitPrice).toBe(calculate({ ...small, quantity: 1 }).unitPrice);
});

test("the savings compare the best deal with the next best, before rounding", () => {
  const result = compare([
    calculate({ ...small, price: 30 }),
    calculate(large),
    calculate(small),
  ]);
  expect(result.winner).toBe(1);
  expect(result.savings).toBeCloseTo(0.28385, 5);
});

test("equivalent prices and free pizzas can tie", () => {
  const scaled = calculate({ quantity: 3, diameter: 20, price: 48 });
  expect(compare([calculate(small), scaled]).tie).toBe(true);
  const free = calculate({ ...small, price: "0" });
  expect(compare([free, free]).tie).toBe(true);
  expect(compare([free, scaled]).savings).toBe(1);
});

test("an incomplete comparison has no winner", () => {
  for (const edit of [
    { quantity: 0 },
    { quantity: 1.5 },
    { diameter: "" },
    { price: "" },
    { price: -1 },
  ]) {
    expect(calculate({ ...small, ...edit })).toBeNull();
  }
  expect(compare([calculate(small), null])).toBeNull();
  expect(compare([calculate(small)])).toBeNull();
});

test("diameters convert in both directions without filling empty fields", () => {
  expect(diameterIn(small, "cm")).toBe(25.4);
  expect(diameterIn({ diameter: 25.4, unit: "cm" }, "in")).toBe(10);
  expect(diameterIn({ ...small, diameter: "" }, "cm")).toBe("");
});

test("changing units preserves a tie even when the displayed diameter rounds", () => {
  const a = { ...small, unit: "cm", diameter: 30, price: 9 };
  const b = { ...small, unit: "cm", diameter: 40, price: 16 };
  expect(compare([calculate(a, "in"), calculate(b, "in")]).tie).toBe(true);
});
