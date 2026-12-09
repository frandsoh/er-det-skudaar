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

assert.match(getLeapYearExplanation(2000), /dividerbart med 400/);
assert.match(getLeapYearExplanation(2024), /dividerbart med 4, men ikke med 100/);
assert.match(getLeapYearExplanation(1900), /dividerbart med 100, men ikke med 400/);
assert.match(getLeapYearExplanation(2026), /det ikke er dividerbart med 4/);
