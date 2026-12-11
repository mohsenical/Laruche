/** رنگ‌ها از متغیرهای CSS در app/globals.css خوانده می‌شوند */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "var(--base)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        honey: "var(--honey)",
        coffee: "var(--coffee)",
        line: "var(--line)",
      },
    },
  },
  plugins: [],
};
