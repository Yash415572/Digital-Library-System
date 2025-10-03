module.exports = {
  extends: [
    "stylelint-config-standard",
    // Highly recommended for Tailwind:
    "stylelint-config-tailwindcss"
  ],
  rules: {
    "at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: [
          "tailwind",
          "apply",
          "layer",
          "variants",
          "responsive",
          "screen"
        ]
      }
    ],
    // Optional: kabhi-kabhi nesting plugin use karte ho to:
    "scss/at-rule-no-unknown": null
  }
};
