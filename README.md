# Quantara

Quantara is a browser-based stock market simulator for learning and testing investment ideas in a safe environment. The public demo provides $10,000 in virtual funds and lets users explore US stock markets, place simulated BUY and SELL orders, and review portfolio performance.

The repository contains a static export of the demo. The private application source and local database/archives are not included.

## Features

- Browse a stock watchlist and search for US-listed companies
- View historical and replay-style market data
- Place simulated BUY, SELL, and HOLD decisions
- Track cash, equity, realized profit/loss, and unrealized profit/loss
- Compare a manual strategy with built-in strategy profiles
- Use the virtual Arena to compare portfolio performance
- Learn trading concepts through the in-app help and quiz content
- Run entirely in the browser with no real-money trading

## Demo

Open `quantara-demo/index.html` in a browser or serve the repository with a static file server.

For a local preview:

```bash
npx serve quantara-demo
```

Then open the URL printed by `serve`. If a port is shown as `3000`, for example, the demo is normally available at `http://localhost:3000`.

## Deploy

The included `netlify.toml` publishes `quantara-demo` as the Netlify build directory.

1. Import this repository into Netlify.
2. Keep the published directory set to `quantara-demo`.
3. Deploy the site.

No build command is required because `quantara-demo` is already a static export.

## Repository layout

```text
.
├── quantara-demo/
│   ├── index.html       # Static demo entry point
│   ├── icon.svg         # Quantara app icon
│   ├── _next/           # Exported JavaScript, CSS, and media
│   └── sim/             # Browser-side simulation/runtime assets
├── netlify.toml         # Netlify publish configuration
└── .gitignore           # Public demo and private-file restrictions
```

## Educational use

Quantara is an educational simulator. Prices, portfolio values, strategies, and AI-style outputs are simulated and must not be interpreted as investment advice or as predictions of future returns.

No real funds or trades are used in the public demo. Account and persistence behavior may differ between the public browser demo and the private application.
