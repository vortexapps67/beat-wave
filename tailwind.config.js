/** @type {import('tailwindcss').Config} */
// Builds the static stylesheet for web.html and sync.html so the pages no
// longer depend on the Tailwind Play CDN at runtime.
// Rebuild with:  npx tailwindcss@3.4.17 -c tailwind.config.js -i ./tailwind.input.css -o ./tw.css --minify
module.exports = {
  content: ['./web.html', './sync.html', './web.js'],
  theme: {
    extend: {
      colors: {
        cyan: {
          50: '#f3f1ff', 100: '#e9e5ff', 200: '#d5ccff', 300: '#b7a6ff',
          400: '#a78bfa', 500: '#7c5cff', 600: '#6d4dfb', 700: '#5b3ff0',
          800: '#4b32c4', 900: '#3a2798', 950: '#221656'
        },
        emerald: {
          50: '#ecfeff', 100: '#cffafe', 200: '#a5f3fc', 300: '#67e8f9',
          400: '#22d3ee', 500: '#0ea5c9', 600: '#0891b2', 700: '#0e7490',
          800: '#155e75', 900: '#164e63', 950: '#083344'
        }
      },
      fontFamily: {
        sans: ['Instrument Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      }
    }
  },
  plugins: []
};
