
// /*@type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     extend: {
//       fontFamily: {
//         serif: ['"Playfair Display"', "Georgia", "serif"],
//         sans: ["Lato", "sans-serif"],
//       },
//       keyframes: {
//         fadeUp: {
//           "0%": { opacity: "0", transform: "translateY(20px)" },
//           "100%": { opacity: "1", transform: "translateY(0)" },
//         },
//         fadeRight: {
//           "0%": { opacity: "0", transform: "translateX(20px)" },
//           "100%": { opacity: "1", transform: "translateX(0)" },
//         },
//       },
//       animation: {
//         fadeUp: "fadeUp 0.7s ease both",
//         fadeRight: "fadeRight 0.9s ease 0.2s both",
//       },
//     },
//     extend: {
//   backgroundImage: {
//     'green-gradient': 'linear-gradient(180deg, #216F25 0%, #0D5B11 100%)',
//   },
// }
//   },
//   plugins: [],
// };
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'btn-green': 'linear-gradient(180deg, #216F25 0%, #0D5B11 100%)',
      },
      colors: {
        'green-primary': '#216F25',
        'green-dark':    '#0D5B11',
        'green-mid':     '#3a7d54',
        'green-light':   '#3aaa72',
        'green-pale':    '#EEF7F4',
        'green-border':  '#A8CFC4',
        'text-dark':     '#1A2E22',
        'text-mid':      '#5c5c5c',
        'text-soft':     '#6B7B6E',
      },
      fontFamily: {
      poppins: ['Poppins', 'sans-serif'],
      roboto: ['Roboto', 'sans-serif'],
    },
    },
  },
  plugins: [],
}