import { defineConfig } from 'astro/config';

export default defineConfig({
  // Desactiva el menú negro flotante (Dev Toolbar)
  devToolbar: {
    enabled: false
  },

  // Otras configuraciones útiles
  trailingSlash: 'never',
});