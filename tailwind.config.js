export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        '3d': '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05), inset 0 -2px 0px 0px rgba(0, 0, 0, 0.02)',
      },
      colors: {
        app: {
          card: '#FFFFFF',
          border: 'rgba(0, 0, 0, 0.05)',
        },
        resident: {
          main: '#052659',
          content: '#C1E8FF',
        },

        manager: {
          main: '#0D1F23',
          content: '#F0F4F5',
        },

        worker: {
          main: '#0B2B26',
          content: '#B1E0C1',
        },
      },
    },
  },
  plugins: [],
}