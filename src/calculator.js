export function calculate({ quantity, diameter, price }) {
  const count = Number(quantity);
  if (
    !Number.isSafeInteger(count) ||
    count < 1 ||
    !(diameter > 0) ||
    price === "" ||
    price < 0
  ) {
    return null;
  }

  const area = Math.PI * (diameter / 2) ** 2;
  const totalArea = count * area;
  const totalPrice = count * price;
  // Quantity changes the order totals, not the value of one pizza.
  const unitPrice = price / area;
  if (![totalArea, totalPrice, unitPrice].every(Number.isFinite)) return null;

  return { totalArea, totalPrice, unitPrice };
}

export function compare(results) {
  if (results.length < 2 || results.includes(null)) return null;

  const [best, next] = [...results].sort((a, b) => a.unitPrice - b.unitPrice);
  const savings =
    next.unitPrice === 0 ? 0 : 1 - best.unitPrice / next.unitPrice;
  if (savings < 1e-12) return { tie: true };

  return { winner: results.indexOf(best), savings };
}

export function convertDiameter(value, toUnit) {
  if (value === "") return "";
  const converted = toUnit === "cm" ? value * 2.54 : value / 2.54;
  return Number(converted.toFixed(5));
}
