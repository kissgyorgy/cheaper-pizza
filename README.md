# Cheaper Pizza

Which is better value: two small pizzas or one large one? Enter the quantity,
diameter and price **per pizza** for each option. The calculator compares the
price per square inch or square centimeter and shows how much you save over
the next best deal.

The browser locale sets the initial language, diameter unit and currency.
For example, `hu-HU` selects Hungarian, centimeters and forints. Your choices
are saved in local storage. Reset restores the example pizzas without
changing your preferences. Changing currency does not convert prices.

Run `just up` with [devenv](https://devenv.sh/) to install the dependencies
and start Vite at <http://localhost:5173/>. With Bun installed, you can also
run `bun install --frozen-lockfile` and `bun run dev` directly.

- `bun test` runs the calculator tests.
- `bun run build` creates the static site in `build/`.
- `bun run preview` serves the production build locally.
- `just deploy` builds and copies the static site to `nixstinger` for `cheaper-pizza.kissgyorgy.me`.

![Comparing two 10-inch pepperoni pizzas with one 16-inch veggie pizza](screenshot.webp)
