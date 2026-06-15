const fs = require("fs");
const path = require("path");
const Country = require("./country");

const csvPath = path.join(__dirname, "..", "..", "scripts", "normalized_countries.csv");
let _countriesCache = null;

function loadAll() {
  if (_countriesCache === null) {
    _countriesCache = [];
    const content = fs.readFileSync(csvPath, "utf-8");
    const lines = content.trim().split("\n");
    const headers = lines[0].trim().split(",");

    const nameIdx = headers.indexOf("name");
    const populationIdx = headers.indexOf("population");
    const gdpPerCapitaIdx = headers.indexOf("gdp_per_capita");
    const gdpGrowthIdx = headers.indexOf("gdp_growth");
    const militaryExpenditureIdx = headers.indexOf("military_expenditure");
    const literacyRateIdx = headers.indexOf("literacy_rate");
    const humanCapitalIndexIdx = headers.indexOf("human_capital_index");
    const healthExpenditureIdx = headers.indexOf("health_expenditure");
    const tertiaryEnrollmentIdx = headers.indexOf("tertiary_enrollment");
    const scienceInvestmentIdx = headers.indexOf("science_investment");
    const lifeExpectancyIdx = headers.indexOf("life_expectancy");

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].trim().split(",");
      const characteristics = {
        gdp_per_capita: parseFloat(cols[gdpPerCapitaIdx]),
        gdp_growth: parseFloat(cols[gdpGrowthIdx]),
        military_expenditure: parseFloat(cols[militaryExpenditureIdx]),
        literacy_rate: parseFloat(cols[literacyRateIdx]),
        human_capital_index: parseFloat(cols[humanCapitalIndexIdx]),
        health_expenditure: parseFloat(cols[healthExpenditureIdx]),
        tertiary_enrollment: parseFloat(cols[tertiaryEnrollmentIdx]),
        science_investment: parseFloat(cols[scienceInvestmentIdx]),
        life_expectancy: parseFloat(cols[lifeExpectancyIdx]),
        population: parseFloat(cols[populationIdx]),
      };
      const country = new Country(cols[nameIdx], characteristics);
      _countriesCache.push(country);
    }
  }
  return _countriesCache;
}

function showEntities() {
  return loadAll();
}

function findEntity(name) {
  return loadAll().find(c => c.getName() === name) || null;
}

function randomEntityExcluding(name) {
  const options = loadAll().filter(c => c.getName() !== name);
  if (options.length === 0) return null;
  return options[Math.floor(Math.random() * options.length)];
}

module.exports = {
  showEntities,
  findEntity,
  randomEntityExcluding,
};
