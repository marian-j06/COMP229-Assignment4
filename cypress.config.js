import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    // A4: run the tests against the live Render site (same idea as baseUrl in the E2E slides)
    baseUrl: "https://comp229-assignment4-srkw.onrender.com",
  },
});