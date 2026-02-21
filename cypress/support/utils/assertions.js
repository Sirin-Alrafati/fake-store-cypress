// cypress/support/utils/assertions.js

function expectStatus(response, status) {
  expect(response.status).to.eq(status);
}

function expectStatusOneOf(response, statuses) {
  expect(statuses).to.include(response.status);
}

function expectNonEmptyArray(value) {
  expect(value).to.be.an("array");
  expect(value.length).to.be.greaterThan(0);
}

function expectDescendingByNumericKey(items, key) {
  for (let i = 0; i < items.length - 1; i += 1) {
    expect(items[i][key]).to.be.at.least(items[i + 1][key]);
  }
}

module.exports = {
  expectStatus,
  expectStatusOneOf,
  expectNonEmptyArray,
  expectDescendingByNumericKey
};