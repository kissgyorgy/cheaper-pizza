import { useState } from "react";
import { calculate, compare, diameterIn } from "./calculator";
import { initialPizzas, nextPizza } from "./pizzas";
import pizzaArt from "./images/pizza.svg";
import trophy from "./images/trophy.svg";
import "./main.css";

const currencies = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CAD: "$",
  AUD: "$",
  HUF: "Ft",
  INR: "₹",
};
const icons = {
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  close: "M6 6l12 12M18 6L6 18",
  edit: "M15 5l4 4M4 16L17 3Q18 2 19 3L21 5Q22 6 21 7L8 20L3 21Z",
  reset: "M3 11a9 9 0 1 1 2.7 7.5M3 4v7h7",
  down: "M6 9l6 6 6-6",
  star: "M12 2l3 6.5 7 .9-5.2 5 1.4 7-6.2-3.5-6.2 3.5 1.4-7-5.2-5 7-.9Z",
};

function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={name === "star" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

function PizzaName({ name, onChange }) {
  const [editing, setEditing] = useState(false);
  if (!editing) {
    return (
      <button
        className="pizza-name"
        onClick={() => setEditing(true)}
        aria-label={`Rename ${name}`}
      >
        <span>{name}</span>
        <Icon name="edit" />
      </button>
    );
  }
  return (
    <input
      className="name-input"
      aria-label="Pizza name"
      autoFocus
      defaultValue={name}
      maxLength={32}
      onFocus={(event) => event.target.select()}
      onBlur={(event) => {
        onChange(event.target.value.trim() || name);
        setEditing(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.target.blur();
        if (event.key === "Escape") setEditing(false);
      }}
    />
  );
}

function PizzaCard({ pizza, result, winner, unit, symbol, update, remove }) {
  const { name, quantity, price, topping } = pizza;
  const count = Number(quantity);
  const diameter = diameterIn(pizza, unit);
  return (
    <article aria-label={name} className="pizza-card">
      {remove && (
        <button
          className="remove"
          onClick={remove}
          aria-label={`Remove ${name}`}
        >
          <Icon name="close" />
        </button>
      )}
      {winner && (
        <span className="badge">
          <Icon name="star" />
          Best value
        </span>
      )}
      <div className="identity">
        <svg className="pizza" viewBox="0 0 240 240" aria-hidden="true">
          <use href={`${pizzaArt}#base`} />
          <use href={`${pizzaArt}#${topping}-pizza`} />
        </svg>
        <PizzaName name={name} onChange={(name) => update({ name })} />
      </div>
      <div className="fields">
        <div>
          <label htmlFor={`quantity-${pizza.id}`}>Quantity</label>
          <div className="control quantity">
            <button
              aria-label={`Decrease ${name} quantity`}
              disabled={count <= 1}
              onClick={() => update({ quantity: count - 1 })}
            >
              <Icon name="minus" />
            </button>
            <input
              id={`quantity-${pizza.id}`}
              type="number"
              inputMode="numeric"
              min="1"
              required
              value={quantity}
              onChange={(event) => update({ quantity: event.target.value })}
            />
            <button
              aria-label={`Increase ${name} quantity`}
              onClick={() => update({ quantity: count + 1 })}
            >
              <Icon name="plus" />
            </button>
          </div>
        </div>
        <label>
          Diameter
          <span className="control">
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              required
              aria-invalid={!(diameter > 0)}
              value={
                typeof diameter === "number"
                  ? Number(diameter.toFixed(2))
                  : diameter
              }
              onChange={(event) =>
                update({ diameter: event.target.value, unit })
              }
            />
            {unit}
          </span>
        </label>
        <label>
          Price each
          <span className="control">
            {symbol}
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              required
              value={price}
              onChange={(event) => update({ price: event.target.value })}
            />
          </span>
        </label>
      </div>
      <dl className="totals">
        <div>
          <dt>Total area</dt>
          <dd>{result ? `${result.totalArea.toFixed(1)} ${unit}²` : "—"}</dd>
        </div>
        <div>
          <dt>Total price</dt>
          <dd>{result ? `${symbol}${result.totalPrice.toFixed(2)}` : "—"}</dd>
        </div>
        <div className={winner ? "best-price" : ""}>
          <dt>Price / {unit}²</dt>
          <dd>{result ? `${symbol}${result.unitPrice.toFixed(3)}` : "—"}</dd>
        </div>
      </dl>
    </article>
  );
}

function Verdict({ pizzas, comparison, unit }) {
  const area = unit === "in" ? "square inch" : "square centimeter";
  if (!comparison) {
    return (
      <p className="notice" role="status">
        {pizzas.length === 1
          ? "Add another pizza to compare prices."
          : "Enter a whole number of pizzas, a positive diameter and a price of zero or more."}
      </p>
    );
  }
  if (comparison.tie) {
    return (
      <p className="notice" role="status">
        It’s a tie for the lowest price per {area}!
      </p>
    );
  }
  const { winner, savings } = comparison;
  const percent = savings < 0.001 ? "<0.1" : Number((savings * 100).toFixed(1));
  return (
    <div className="verdict">
      <img src={trophy} alt="" />
      <p role="status">
        {pizzas[winner].name} is <em>{percent}% cheaper</em> per {area}
        {pizzas.length > 2 && " than the next best pizza"}!
      </p>
    </div>
  );
}

export default function App() {
  const [pizzas, setPizzas] = useState(initialPizzas);
  const [unit, setUnit] = useState("in");
  const [currency, setCurrency] = useState("USD");
  const results = pizzas.map((pizza) => calculate(pizza, unit));
  const comparison = compare(results);

  function reset() {
    setPizzas(initialPizzas);
    setUnit("in");
    setCurrency("USD");
  }

  return (
    <main className={pizzas.length > 2 ? "many" : ""}>
      <h1>
        Which pizza is{" "}
        <em>
          cheaper?
          <svg aria-hidden="true" viewBox="0 0 300 18" fill="currentColor">
            <path d="M1 14Q76-2 205 2Q274 3 299 13Q302 16 293 15Q169 2 7 18Q0 18 1 14Z" />
          </svg>
        </em>
      </h1>
      <div className="toolbar">
        <div className="units" role="group" aria-label="Diameter unit">
          {["in", "cm"].map((value) => (
            <button
              key={value}
              aria-pressed={unit === value}
              onClick={() => setUnit(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <div className="currency">
          <select
            aria-label="Currency"
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
          >
            {Object.entries(currencies).map(([code, symbol]) => (
              <option key={code} value={code}>
                {symbol} {code}
              </option>
            ))}
          </select>
          <Icon name="down" />
        </div>
        <button className="reset" aria-label="Reset" onClick={reset}>
          <Icon name="reset" />
          <span>Reset</span>
        </button>
        <button
          className="add"
          onClick={() => setPizzas([...pizzas, nextPizza(pizzas)])}
        >
          <Icon name="plus" />
          Add pizza
        </button>
      </div>
      <div className="pizzas">
        {pizzas.map((pizza, index) => (
          <PizzaCard
            key={pizza.id}
            pizza={pizza}
            unit={unit}
            symbol={currencies[currency]}
            winner={index === comparison?.winner}
            result={results[index]}
            update={(changes) =>
              setPizzas(
                pizzas.map((p) => (p === pizza ? { ...p, ...changes } : p)),
              )
            }
            remove={
              pizzas.length > 1
                ? () => setPizzas(pizzas.filter((p) => p !== pizza))
                : null
            }
          />
        ))}
        {pizzas.length === 2 && (
          <span className="vs" aria-hidden="true">
            VS
          </span>
        )}
      </div>
      <Verdict pizzas={pizzas} comparison={comparison} unit={unit} />
      <details>
        <summary>
          How it works <Icon name="down" />
        </summary>
        <p>
          A pizza’s area is π × (diameter ÷ 2)². Multiply the area and price by
          the quantity to get your order totals. Divide total price by total
          area to compare value. The lowest price per {unit}² wins, and the
          percentage shows the savings over the next best deal.
        </p>
      </details>
    </main>
  );
}
