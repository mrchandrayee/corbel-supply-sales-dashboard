# Corbel Supply Co. — Sales Dashboard

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/corbel-supply-sales-dashboard/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, runnable HTML/CSS/JavaScript reconstruction of the 5.13-second video.

## Run
Open `index.html` in a modern browser. No npm install or build tools required.

Optional local server:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## Screens implemented
- **Dashboard:** active sales, revenue, units sold, conversion rate, sales performance gauge, annual revenue bars, recent orders and top products
- **Orders:** order search, payment filters, order list, create order and CSV export
- **Products:** product catalogue, stock status filters and add product
- **Customers:** customer directory, lifetime value and add customer
- **Messages:** inbox, conversation switching and demo reply
- **Analytics:** period filters (7D/30D/90D/12M), channel filters (All/Online/In store), revenue metrics, revenue-over-time line chart, online vs in-store split and customer insights
- **Automations:** automation cards with active/paused toggles
- **Theme:** light/dark theme toggle with circular reveal using the View Transition API when supported

## Video source extraction
`src/main.ts` contains the readable TypeScript fragment transcribed from the code panel in the supplied video. It implements:
- `themeBtn` click handler
- next theme selection from `root.dataset.theme`
- click position from `getBoundingClientRect()`
- reveal radius with `Math.hypot(...)`
- `document.startViewTransition(...)`
- circular `clipPath` reveal and `duration: 620`

The video only displays a short excerpt of `main.ts`, not the complete original repository. The visible code is preserved in the source file. The runnable dashboard is a fresh vanilla HTML/CSS/JS implementation of the visible screens and interactions.

## Demo data and backend
Values and labels visible in the recording (including $37,163 analytics revenue, 532 orders, $69.87 average order value, 4.53% conversion, 38.7% returning customers, and the 66%/34% online/store split) are reflected in the analytics screen. Some other product/order/customer entries are representative demo data. No real payment processor, inventory service, customer database, authentication, or messaging provider is connected.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
