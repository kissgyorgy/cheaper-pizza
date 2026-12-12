# Cheaper Pizza

[Try the calculator · Pizzakalkulátor](https://cheaper-pizza.kissgyorgy.me/)

Two 10-inch pizzas at $12 each or one 16-inch pizza for $22? The large pizza
costs $2 less and gives you 28% more pizza. That makes it **28.4% cheaper per
square inch**.

[![Cheaper Pizza comparing two 10-inch pepperoni pizzas with one 16-inch veggie pizza](screenshot.webp)](https://cheaper-pizza.kissgyorgy.me/)

Enter the quantity, diameter and **price per pizza** for each offer. Use
**Add pizza** to compare more offers. The calculator shows each order’s total
area and cost, then compares the two lowest prices per unit of area.

The calculator runs entirely in your browser. It supports English and Hungarian,
inches and centimeters, and both decimal commas and decimal points. Your browser
locale sets the initial language, unit and currency. For example, `hu-HU` selects
Hungarian, centimeters and forints. Your choices are saved in `localStorage`.
Reset restores the example pizzas without changing those preferences.

Switching units converts diameters. Switching currency only changes the label,
so enter all prices in the same currency.

To run the React app locally, use `just up` with [devenv](https://devenv.sh/).
It installs dependencies and starts Vite at <http://localhost:5173/>. With
[Bun](https://bun.com/) installed, you can also run:

```sh
bun install --frozen-lockfile
bun run dev
```

| Command           | Purpose                                                         |
| ----------------- | --------------------------------------------------------------- |
| `bun test`        | Run the calculator, locale and translation tests.               |
| `bun run build`   | Create the static site in `build/`.                             |
| `bun run preview` | Serve the production build locally.                             |
| `just deploy`     | Build and upload the site to `nixstinger` over SSH using rsync. |

You can host the contents of `build/` on any static web server. If you deploy
under a different domain, update the canonical and Open Graph URLs in
[`index.html`](index.html). Facebook uses the [Hungarian preview image](public/pizzakalkulator.jpg)
regardless of the visitor’s language settings.
