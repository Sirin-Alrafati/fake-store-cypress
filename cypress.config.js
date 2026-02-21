const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
}

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/e2e/api/**/*.cy.js",

    env: {
      // ✅ defaults so it's NEVER undefined
      API_BASE_URL: process.env.API_BASE_URL || "https://fakestoreapi.com",
      REQUEST_TIMEOUT_MS: Number(process.env.REQUEST_TIMEOUT_MS || 15000)
    },

    setupNodeEvents(on, config) {
      ensureDir(path.join(process.cwd(), "logs"));
      ensureDir(path.join(process.cwd(), "reports"));

      require("cypress-mochawesome-reporter/plugin")(on);

      on("task", {
        logToFile(message) {
          const filePath = path.join(process.cwd(), "logs", "automation.log");
          fs.appendFileSync(filePath, message + "\n", "utf8");
          return null;
        }
      });

      // ✅ IMPORTANT: return config so env is applied
      return config;
    }
  },

  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "reports/html",
    overwrite: false,
    html: true,
    json: true,
    charts: true
  }
});