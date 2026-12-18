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
