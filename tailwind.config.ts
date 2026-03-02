import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        holi: {
          pink: '#FF6B9D',
          purple: '#C154C1',
          orange: '#FF8000',
          yellow: '#FFD700',
          green: '#00FF7F',
          blue: '#00BFFF',
        },
      },
    },
  },
  plugins: [],
}
export default config
