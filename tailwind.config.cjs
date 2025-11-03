/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        bounceSlow: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-20px)' } },
        bounceSlower: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-40px)' } },
        bounceSlowest: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-60px)' } },
        pulseScale: { '0%,100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.2)' } },
        floatDiagonal: { '0%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(30px,-50px)' }, '100%': { transform: 'translate(0,0)' } },
      },
      animation: {
        'bounce-slow': 'bounceSlow 6s ease-in-out infinite',
        'bounce-slower': 'bounceSlower 8s ease-in-out infinite',
        'bounce-slowest': 'bounceSlowest 10s ease-in-out infinite',
        'pulse-scale': 'pulseScale 4s ease-in-out infinite',
        'float-diagonal': 'floatDiagonal 10s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
    },
  },
  plugins: [],
}
