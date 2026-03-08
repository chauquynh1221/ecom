import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        product: resolve(__dirname, 'product.html'),
        category: resolve(__dirname, 'category.html'),
        cart: resolve(__dirname, 'cart.html'),
      },
    },
  },
});
