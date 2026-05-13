import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        hub: {
          primary: 'var(--hub-primary)',
          'primary-content': 'var(--hub-primary-content)',
          base: 'var(--hub-base)',
          'base-content': 'var(--hub-base-content)',
          border: 'var(--hub-border)',
          card: 'var(--hub-card-bg)',
          'card-secondary': 'var(--hub-card-bg-secondary)',
          'text-primary': 'var(--hub-text-primary)',
          'text-secondary': 'var(--hub-text-secondary)',
          'text-tertiary': 'var(--hub-text-tertiary)',
          'text-disabled': 'var(--hub-text-disabled)',
          'nav-bg': 'var(--hub-nav-bg)',
          'nav-border': 'var(--hub-nav-border)',
          'section-title': 'var(--hub-section-title)',
          'badge-bg': 'var(--hub-badge-bg)',
          'badge-text': 'var(--hub-badge-text)',
          'point': 'var(--hub-point-text)',
        },
      },
    },
  },
  plugins: [],
};
export default config;
