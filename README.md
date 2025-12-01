React + Vite
This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

@vitejs/plugin-react uses Babel (or oxc when used in rolldown-vite) for Fast Refresh
@vitejs/plugin-react-swc uses SWC for Fast Refresh
React Compiler
The React Compiler is enabled on this template. See this documentation for more information.

Note: This will impact Vite dev & build performances.

Expanding the ESLint configuration
If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the TS template for information on how to integrate TypeScript and typescript-eslint in your project.

# Fake Store

## Description
This is a small React application that uses the Fake Store API to display products and implement cart functionality. It includes:

- Product listing fetched from https://fakestoreapi.com/
- Product details (image, title, price, description)
- Add / Remove from cart
- Cart page with quantity increase/decrease
- Subtotal, 10% discount, and final total calculation
- Routing using React Router
- Simple responsive layout with CSS

## Tech Stack
- ReactJS
- React Router
- HTML / CSS
- JavaScript (Fetch API)



