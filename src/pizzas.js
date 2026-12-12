const menu = [
  {
    topping: "pepperoni",
    diameter: 10,
    price: "12.00",
    forints: "2500",
    quantity: 2,
  },
  {
    topping: "veggie",
    diameter: 16,
    price: "22.00",
    forints: "4500",
    quantity: 1,
  },
  {
    topping: "margherita",
    diameter: 12,
    price: "16.00",
    forints: "3000",
    quantity: 1,
  },
];

// Only use local example prices for new pizzas, never convert a user's input.
function sample({ forints, ...pizza }, id, currency) {
  const price = currency === "HUF" ? forints : pizza.price;
  return { ...pizza, id, price, unit: "in" };
}

export function initialPizzas(currency) {
  return menu.slice(0, 2).map((pizza, id) => sample(pizza, id, currency));
}

export function nextPizza(pizzas, currency) {
  const id = pizzas.at(-1).id + 1;
  const pizza = menu.find(
    (item) => !pizzas.some((p) => p.topping === item.topping),
  );
  if (pizza) return sample(pizza, id, currency);
  return { ...sample(menu[id % menu.length], id, currency), number: id + 1 };
}

export function pizzaName(pizza, text) {
  if (pizza.name) return pizza.name;
  if (pizza.number) return text.numbered(pizza.number);
  return text.pizzas[pizza.topping];
}
