# Currency Rates Project – Next.js 15

This project is a sample **currency rates application** built with **Next.js 15 (App Router)**.  
It fetches currency price data from the external API `https://test.zimapay.com` and displays it using a combination of **Server Components** and **Client Components**.

Access tokens (`httpOnly cookies`) are read securely on the server side, ensuring that the client never directly sees the token.

---

## Project Structure

- `app/page.tsx` → Main page (Server Component)
- `components/ClientCurrencyPrice.tsx` → Client Component displaying the table and currency filters
- `components/CurrencyPricesTable.tsx` → Table showing currency prices with a modal for price history
- `app/api/proxy/[...path]/route.ts` → Route Handler Proxy for API requests (injects token from cookie)
- `shared` folder → Contains reusable components, icons, assets, and utilities used across multiple parts of the app.
  - `components/` → Shared UI components like Modals.
  - `icons/` → SVG icons used throughout the project.

---

## Prerequisites

- Node.js 20+
- npm or yarn

---

## Installation

```bash
# Install dependencies
npm install
# or
yarn install
```
