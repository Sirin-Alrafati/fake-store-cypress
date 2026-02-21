function getEnv(key, fallback) {
  const cfg = Cypress.config && Cypress.config();
  const fromConfigEnv = cfg && cfg.env ? cfg.env[key] : undefined;

  let fromCypressEnv;
  try {
    fromCypressEnv = typeof Cypress.env === "function" ? Cypress.env(key) : undefined;
  } catch (e) {
    fromCypressEnv = undefined;
  }

  return fromConfigEnv ?? fromCypressEnv ?? fallback;
}

// No cy.log here, only Cypress.log (safe anytime in a running test chain)
function logLine(message) {
  Cypress.log({ name: "API", message });
  // cy.task is OK ONLY when called during a test chain (which request() does)
  return cy.task("logToFile", message, { log: false });
}

function request({ method, url, qs, body, headers }) {
  const baseUrl = getEnv("API_BASE_URL", "https://fakestoreapi.com");
  const timeout = Number(getEnv("REQUEST_TIMEOUT_MS", 15000));

  const upperMethod = String(method || "GET").toUpperCase();
  const fullUrl = `${baseUrl}${url}`;

  return logLine(`REQUEST ${upperMethod} ${fullUrl}`)
    .then(() => {
      return cy.request({
        method: upperMethod,
        url: fullUrl,
        qs,
        body,
        headers,
        failOnStatusCode: false,
        timeout
      });
    })
    .then((response) => {
      return logLine(`RESPONSE ${response.status} ${upperMethod} ${fullUrl}`)
        .then(() => response);
    });
}

module.exports = { request };