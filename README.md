# X-Next.Greenlights.

A modern pizza ordering web application built with React 19 and Vite.

Explore the pizza catalog, customize your shopping cart, place orders, track deliveries, and manage your order history — all through a responsive and user-friendly interface.

<p align="center">
<a href="https://react-pizza-seven-omega.vercel.app/">
<strong>🚀 Live Demo</strong>
</a>
&nbsp;·&nbsp;
<a href="https://github.com/DaddySammyLabs/x-next">
<strong>📂 GitHub Repository</strong>
</a>
</p>

## 📸 Preview

![X-Next  - Home](src/assets/images/reactPizza.png)

### ✨ Features

- 🍕 Browse pizzas with images, descriptions, and prices.
- 🔎 Filter products by category.
- 🔥 Discover popular pizzas.
- 🎯 Handle loading and error states.
- 🛒 Add and remove products from the shopping cart.
- ➕ Increase product quantity.
- ➖ Decrease product quantity.
- 🧹 Clear the shopping cart.
- 💰 Calculate the total cart price.
- 📦 Create and manage orders.
- 🚚 Track active deliveries.
- 🔄 Automatically process completed deliveries.
- 📋 View order history.
- 🌙 Switch between light and dark themes.
- 🌐 Multilingual interface.
- ⏳ Loading and error states.
- 📱 Responsive layout for different screen sizes.
- 🧩 Reusable React components.

### 🍕 Pizza Catalog — каталог пиццы.

- Displaying pizzas with images, descriptions, and prices.
- Filtering pizzas by categories.
- Highlighting popular pizzas.
- Loading and error states.

### 🛒 Shopping Cart — корзина покупок.

- Adding pizzas to the cart.
- Increasing and decreasing product quantities.
- Removing individual products.
- Calculating the total number of items.
- Automatically calculate the total price.
- Clearing the shopping cart.
- Synchronizing cart data with the server.

### 📦 Order Management — управление заказами.

- Creating new orders.
- Saving orders on the server.
- Managing order information.
- Viewing order history.
- Preventing duplicate order processing.

### 🚚 Delivery System — система доставки.

- View active delivery orders.
- Check delivery status automatically.
- Display simulated delivery time.
- Automatically transferring completed orders to order history.
- Updating delivery information.

### 🎨 User Experience

- Responsive design for different screen sizes.
- Light and dark themes.
- Multilingual interface.
- Smooth UI animations.
- Reusable React components.
- Loading and error handling.
- Updating delivery information.

## 🛠️ Tech Stack

### ⚛️ Core

- **React**
- **JavaScript (ES6+)**
- **Vite**
- **React Router**

### 🎨 Styling

- **CSS Modules**
- **Global CSS**
- **@formkit/auto-animate**

### 🧠 State & Logic

**React Hooks**
**Context API**
**Custom Hooks**
**useState**
**useEffect**
**useCallback**
**useRef**

### 🌐 API & Data Fetching

**Axios**
**REST API**
**AbortController**

### 📦 Backend

**Mokky.dev — backend service for storing and managing application data.**

---

## 🧠 Architecture

The application follows a component-based architecture with a clear separation between UI components, application state, business logic, and API communication.

The main goal is to keep components focused on presentation while moving reusable logic into custom hooks.

### Application Flow

```
User Interaction
        │
        ▼
    React Components
        │
        ▼
     AppContext
        │
        ▼
    useAppState
        │
        ├── useLanguage
        ├── useTheme
        ├── useCategories
        ├── useCart
        └── useOrders
        │
        ▼
    Axios API Layer
        │
        ▼
      Mokky.dev

```

## Application State

useAppState.js acts as a central layer that combines different pieces of application logic.

Instead of keeping all logic inside App.jsx, functionality is divided between specialized hooks.

For example:

```
useAppState
├── useLanguage — manages application language.
├── useTheme - manages light and dark themes.
├── useCategories — handles pizza categories.
├── useCart — manages shopping cart operations.
└── useOrders — handles order management and delivery logic.

```

## 📁 Project Structure

```
src/
├── app/
│   ├── (public)/
│   │   └── (home)/
│   │       └── page.tsx
│   │
│   ├── profile/
│   │   ├── [username]/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   │
│   └── components/
│
└── components/
    └── Header.tsx


=========

react-pizza/
│
├── public/
│
├── src/
│   ├── api/
│   │
│   ├── assets/
│   │   └── styles/
│   │       └── App.module.css
│   │
│   ├── components/
│   │   ├── screens/
│   │   │   ├── header/
│   │   │   └── hero/
│   │   │
│   │   └── ui/
│   │       ├── categories/
│   │       └── pizza-card/
│   │
│   ├── context/
│   │   └── AppContext.jsx
│   │
│   ├── hooks/
│   │   ├── api/
│   │   │   ├── useCart.js
│   │   │   └── useFetch.js
│   │   │
│   │   ├── providers/
│   │   │   ├── useLanguage.js
│   │   │   └── useTheme.js
│   │   │
│   │   ├── useAppState.js
│   │   ├── useCategories.js
│   │   └── useOrders.js
│   │
│   ├── pages/
│   │   ├── home/
│   │   │   └── Home.jsx
│   │   │
│   │   ├── cart/
│   │   │   └── CartPage.jsx
│   │   │
│   │   ├── delivery/
│   │   │   └── DeliveryPage.jsx
│   │   │
│   │   └── orders/
│   │       └── OrdersPage.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
├── package-lock.json
└── vite.config.js


```

## 🚀 Getting Started

### 💻 Installation

Clone the repository:

`git clone https://github.com/DaddySammyLabs/x-next.git`

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
