const assert = require("node:assert/strict");
const {
  isLeapYear,
  getLeapYearExplanation,
} = require("./script.js");

assert.equal(isLeapYear(1900), false);
assert.equal(isLeapYear(2000), true);
assert.equal(isLeapYear(2024), true);
assert.equal(isLeapYear(2100), false);
assert.equal(isLeapYear(2026), false);

assert.equal(getLeapYearExplanation(2000), "2000 er et skudår og har 29 dage i februar. Årstallet kan deles med 400.");
assert.equal(getLeapYearExplanation(2024), "2024 er et skudår og har 29 dage i februar. Årstallet kan deles med 4, men ikke med 100.");
assert.equal(getLeapYearExplanation(1900), "1900 er ikke et skudår. Årstallet kan deles med 100, men ikke med 400.");
assert.equal(getLeapYearExplanation(2026), "2026 er ikke et skudår. Årstallet kan ikke deles med 4.");
