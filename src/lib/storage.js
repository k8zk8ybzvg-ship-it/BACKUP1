// This utility file provides a centralized way to manage localStorage keys,
// ensuring data separation between development and production environments.

// Use 'alpha_orders_dev' for development/preview to keep test data separate.
const DEV_STORAGE_KEY = 'alpha_orders_dev';

// Use 'alpha_orders_prod' for the live, published website.
const PROD_STORAGE_KEY = 'alpha_orders_prod';

// Vite's `import.meta.env.DEV` is true in development and false in production.
// We export the appropriate key based on the current environment.
export const STORAGE_KEY = import.meta.env.DEV ? DEV_STORAGE_KEY : PROD_STORAGE_KEY;