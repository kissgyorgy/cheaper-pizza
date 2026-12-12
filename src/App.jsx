import { useEffect, useMemo, useState } from "react";
import { calculate, compare, diameterIn } from "./calculator";
import { initialPizzas, nextPizza, pizzaName } from "./pizzas";
import { currencies, loadSettings, saveSettings } from "./settings";
import { formatters, translations } from "./translations";
import pizzaArt from "./images/pizza.svg";
import trophy from "./images/trophy.svg";
import "./main.css";

const icons = {
  globe:
    "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3c5 4 5 14 0 18-5-4-5-14 0-18Z",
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

function PizzaName({ name, text, onChange }) {
  const [editing, setEditing] = useState(false);
  if (!editing) {
    return (
      <button
        className="pizza-name"
        onClick={() => setEditing(true)}
        aria-label={text.rename(name)}
      >
        <span>{name}</span>
        <Icon name="edit" />
      </button>
    );
  }
  return (
    <input
      className="name-input"
      aria-label={text.pizzaName}
      autoFocus
      defaultValue={name}
      maxLength={32}
      onFocus={(event) => event.target.select()}
      onBlur={(event) => {
        const value = event.target.value.trim();
        if (value && value !== name) onChange(value);
        setEditing(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.target.blur();
        if (event.key === "Escape") setEditing(false);
      }}
    />
  );
}

function DecimalInput({ value, format, allowZero, onChange }) {
  // Some browsers silently discard commas in number inputs, turning 25,4 into 254.
  const valid = value !== "" && (allowZero ? value >= 0 : value > 0);
  return (
    <input
      inputMode="decimal"
      required
      aria-invalid={!valid}
      value={format(value)}
      onChange={(event) => {
        const next = event.target.value.replace(",", ".");
        if (/^-?\d*\.?\d*$/.test(next)) onChange(next);
      }}
    />
  );
}

function PizzaCard({
  pizza,
  result,
  winner,
  unit,
  symbol,
  text,
  format,
  update,
  remove,
}) {
  const { quantity, price, topping } = pizza;
  const name = pizzaName(pizza, text);
  const count = Number(quantity);
  const diameter = diameterIn(pizza, unit);
  return (
    <article aria-label={name} className="pizza-card">
      {remove && (
        <button
          className="remove"
          onClick={remove}
          aria-label={text.remove(name)}
        >
          <Icon name="close" />
        </button>
      )}
      {winner && (
        <span className="badge">
          <Icon name="star" />
          {text.best}
        </span>
      )}
      <div className="identity">
        <svg className="pizza" viewBox="0 0 240 240" aria-hidden="true">
          <use href={`${pizzaArt}#base`} />
          <use href={`${pizzaArt}#${topping}-pizza`} />
        </svg>
        <PizzaName
          name={name}
          text={text}
          onChange={(name) => update({ name })}
        />
      </div>
      <div className="fields">
        <div>
          <label htmlFor={`quantity-${pizza.id}`}>{text.quantity}</label>
          <div className="control quantity">
            <button
              aria-label={text.decrease(name)}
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
              aria-label={text.increase(name)}
              onClick={() => update({ quantity: count + 1 })}
            >
              <Icon name="plus" />
            </button>
          </div>
        </div>
        <label>
          {text.diameter}
          <span className="control">
            <DecimalInput
              value={diameter}
              format={format.input}
              onChange={(diameter) => update({ diameter, unit })}
            />
            {unit}
          </span>
        </label>
        <label>
          {text.each}
          <span className="control price">
            {symbol}
            <DecimalInput
              value={price}
              format={format.input}
              allowZero
              onChange={(price) => update({ price })}
            />
          </span>
        </label>
      </div>
      <dl className="totals">
        <div>
          <dt>{text.totalArea}</dt>
          <dd>{result ? `${format.area(result.totalArea)} ${unit}²` : "—"}</dd>
        </div>
        <div>
          <dt>{text.totalPrice}</dt>
          <dd>{result ? format.total(result.totalPrice) : "—"}</dd>
        </div>
        <div className={winner ? "best-price" : ""}>
          <dt>
            {text.price} / {unit}²
          </dt>
          <dd>{result ? format.price(result.unitPrice) : "—"}</dd>
        </div>
      </dl>
    </article>
  );
}

function Verdict({ pizzas, comparison, unit, text, format }) {
  if (!comparison) {
    return (
      <p className="notice" role="status">
        {pizzas.length === 1 ? text.single : text.invalid}
      </p>
    );
  }
  if (comparison.tie) {
    return (
      <p className="notice" role="status">
        {text.tie(unit)}
      </p>
    );
  }
  const { winner, savings } = comparison;
  const name = pizzaName(pizzas[winner], text);
  return (
    <div className="verdict">
      <img src={trophy} alt="" />
      <p role="status">
        {text.verdict(name, format.savings(savings), unit, pizzas.length > 2)}
      </p>
    </div>
  );
}

export default function App() {
  const [settings, setSettings] = useState(loadSettings);
  const { language, unit, currency } = settings;
  const [pizzas, setPizzas] = useState(() => initialPizzas(currency));
  const text = translations[language];
  const format = useMemo(
    () => formatters(language, currency),
    [language, currency],
  );
  const results = pizzas.map((pizza) => calculate(pizza, unit));
  const comparison = compare(results);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = text.title;
    document.querySelector('meta[name="description"]').content =
      text.description;
  }, [language, text]);

  function updateSettings(changes) {
    const next = { ...settings, ...changes };
    setSettings(next);
    saveSettings(next);
  }

  return (
    <main className={pizzas.length > 2 ? "many" : ""}>
      <h1>
        {text.question}{" "}
        <em>
          {text.cheaper}
          <svg aria-hidden="true" viewBox="0 0 300 18" fill="currentColor">
            <path d="M1 14Q76-2 205 2Q274 3 299 13Q302 16 293 15Q169 2 7 18Q0 18 1 14Z" />
          </svg>
        </em>
      </h1>
      <div className="toolbar">
        <div className="units" role="group" aria-label={text.unit}>
          {["in", "cm"].map((value) => (
            <button
              key={value}
              aria-pressed={unit === value}
              onClick={() => updateSettings({ unit: value })}
            >
              {value}
            </button>
          ))}
        </div>
        <div className="picker">
          <select
            aria-label={text.currency}
            value={currency}
            onChange={(event) =>
              updateSettings({ currency: event.target.value })
            }
          >
            {Object.entries(currencies).map(([code, symbol]) => (
              <option key={code} value={code}>
                {symbol} {code}
              </option>
            ))}
          </select>
          <Icon name="down" />
        </div>
        <div className="picker language">
          <Icon name="globe" />
          <select
            aria-label={text.language}
            value={language}
            onChange={(event) =>
              updateSettings({ language: event.target.value })
            }
          >
            <option lang="en" value="en">
              English
            </option>
            <option lang="hu" value="hu">
              Magyar
            </option>
          </select>
          <span aria-hidden="true">{language.toUpperCase()}</span>
          <Icon name="down" />
        </div>
        <button
          className="reset"
          aria-label={text.reset}
          onClick={() => setPizzas(initialPizzas(currency))}
        >
          <Icon name="reset" />
          <span>{text.reset}</span>
        </button>
        <button
          className="add"
          aria-label={text.add}
          onClick={() => setPizzas([...pizzas, nextPizza(pizzas, currency)])}
        >
          <Icon name="plus" />
          <span>{text.add}</span>
          <span className="short" aria-hidden="true">
            Pizza
          </span>
        </button>
      </div>
      <div className="pizzas">
        {pizzas.map((pizza, index) => (
          <PizzaCard
            key={pizza.id}
            pizza={pizza}
            unit={unit}
            symbol={currencies[currency]}
            text={text}
            format={format}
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
      <Verdict
        pizzas={pizzas}
        comparison={comparison}
        unit={unit}
        text={text}
        format={format}
      />
      <details>
        <summary>
          {text.how} <Icon name="down" />
        </summary>
        <p>{text.explanation(unit)}</p>
      </details>
    </main>
  );
}
