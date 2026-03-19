export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        neon: { blue: '#00d4ff', purple: '#a855f7' },
        dark: { 950: '#020408', 900: '#060d14', 800: '#0a1628', 700: '#0f1f3d' },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        body: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}