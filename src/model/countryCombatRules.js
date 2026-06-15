const CombatRules = require("../core/combatRules");

class CountryCombatRules extends CombatRules {
  calculateBaseDamage(attacker, defender) {
    const offense = attacker.offensivePower();
    const defenseReduction = Math.min(defender.defensivePower() * 0.5, 0.7);
    const rawDamage = offense * (1 - defenseReduction);
    return Math.max(1, rawDamage * defender.initialVitality * 0.5);
  }
}

module.exports = CountryCombatRules;
