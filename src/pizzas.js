const menu = [
  {
    name: "Pepperoni",
    topping: "pepperoni",
    diameter: 10,
    unit: "in",
    price: "12.00",
    quantity: 2,
  },
  {
    name: "Veggie",
    topping: "veggie",
    diameter: 16,
    unit: "in",
    price: "22.00",
    quantity: 1,
  },
  {
    name: "Margherita",
    topping: "margherita",
    diameter: 12,
    unit: "in",
    price: "16.00",
    quantity: 1,
  },
];

export const initialPizzas = menu
  .slice(0, 2)
  .map((pizza, id) => ({ ...pizza, id }));

export function nextPizza(pizzas) {
  const id = pizzas.at(-1).id + 1;
  const pizza = menu.find(
    (item) => !pizzas.some((p) => p.topping === item.topping),
  ) ?? {
    ...menu[id % menu.length],
    name: `Pizza ${id + 1}`,
  };
  return { ...pizza, id };
}
