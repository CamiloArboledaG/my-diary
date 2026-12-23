// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

const googleFont = {
  provider: fontProviders.google(),
  weights: [400],
  subsets: ['latin'],
  display: 'block',
};

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      ...googleFont,
      name: 'Great Vibes',
      cssVariable: '--font-great-vibes',
      styles: ['normal'],
      fallbacks: ['cursive'],
    },
    {
      ...googleFont,
      name: 'Dancing Script',
      cssVariable: '--font-dancing-script',
      styles: ['normal'],
      fallbacks: ['cursive'],
    },
    {
      ...googleFont,
      name: 'Cormorant Garamond',
      cssVariable: '--font-cormorant-garamond',
      styles: ['normal', 'italic'],
      fallbacks: ['serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
