/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0B0E11',
          850: '#0d1117',
          800: '#161B22',
          700: '#1C2128',
          600: '#21262D',
          500: '#30363D',
        },
        accent: {
          green: '#0ECB81',
          red: '#F6465D',
          blue: '#1677FF',
          yellow: '#F8D12F',
          purple: '#bf5af2',
          cyan: '#00e5ff',
          gold: '#F0B90B',
        }
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '8px',
      },
    }
  },
  plugins: [],
}
