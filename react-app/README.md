# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Fake Store Cart React App

This React application fetches products from the [Fake Store API](https://fakestoreapi.com/) and allows users to add products to a shopping cart.

## Features

- Fetches and displays a list of products with images, titles, and prices.
- Add products to a cart with a button.
- Prevents adding the same product twice and shows alert.
- Shows cart item count in the navbar.
- Clicking "Cart" button opens a modal displaying cart items.
- Remove items from the cart inside the modal.
- Responsive design suitable for desktop and mobile.

## Technologies Used

- React
- JavaScript (ES6+)
- Fetch API
- CSS for styling

