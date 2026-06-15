const Entity = require("../core/entity");

class Country extends Entity {
  constructor(name, characteristics) {
    const vitality = Country.calculateVitality(characteristics);
    super(name, vitality, characteristics);
    this.vitality = vitality;
  }

  static calculateVitality(characteristics) {
    return characteristics["population"] + characteristics["population"] * (
      characteristics["human_capital_index"] * 0.2 +
      characteristics["health_expenditure"] * 0.1 +
      characteristics["life_expectancy"] * 0.5
    );
  }

  _vitalityModifier() {
    const vitalityRatio = this.vitality / this.initialVitality;
    const damageTaken = 1 - vitalityRatio;
    const decaySteps = Math.floor(damageTaken / 0.1);
    return Math.max(1 - decaySteps * 0.05, 0.5);
  }

  offensivePower() {
    const basePower =
      this.characteristics["military_expenditure"] * 0.5 +
      this.characteristics["gdp_growth"] * 0.1 +
      this.characteristics["science_investment"] * 0.1 +
      this.characteristics["gdp_per_capita"] * 0.3;
    return basePower * this._vitalityModifier();
  }

  defensivePower() {
    const baseDefense =
      this.characteristics["human_capital_index"] * 0.2 +
      this.characteristics["health_expenditure"] * 0.2 +
      this.characteristics["life_expectancy"] * 0.3;
    return baseDefense * this._vitalityModifier();
  }

  initiative() {
    const baseInitiative =
      this.characteristics["military_expenditure"] * 0.4 +
      this.characteristics["gdp_per_capita"] * 0.3 +
      this.characteristics["human_capital_index"] * 0.2 +
      this.characteristics["health_expenditure"] * 0.1;
    return baseInitiative * this._vitalityModifier();
  }

  static fromDict(data) {
    const country = new Country(data.name, data.characteristics);
    country.setVitality(data.vitality);
    return country;
  }
}

module.exports = Country;
