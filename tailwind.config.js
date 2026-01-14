


import flowbite from "flowbite/plugin";


module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", "./node_modules/flowbite-react/lib/**/*.{js,ts}"
  ],
  theme: {
    extend: {},
  },
  plugins: [flowbite ,  require('@tailwindcss/forms')],
}

