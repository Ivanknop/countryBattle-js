const Fight = require("../core/fight");
const CountryCombatRules = require("./countryCombatRules");

class CountryFight extends Fight {
  constructor(fighterOne, fighterTwo, rng = null) {
    super(fighterOne, fighterTwo, new CountryCombatRules(), rng);
  }

  turnText(attacker, defender, damage, attackerLuck, defenderLuck, defenderInitialVitality) {
    const attackerName = attacker.getName();
    const defenderName = defender.getName();
    const rules = this.getCombatRules();

    if (rules.isAutomaticFailure(attackerLuck)) {
      const frases = [
        `${attackerName} intentó una ofensiva pero fue neutralizada antes de comenzar.`,
        `La operación de ${attackerName} fracasó estrepitosamente.`,
        `${attackerName} sufrió un revés diplomático y perdió la iniciativa.`,
      ];
      return frases[Math.floor(Math.random() * frases.length)];
    }

    if (rules.isBlocked(attacker, defender, attackerLuck, defenderLuck)) {
      const frases = [
        `${defenderName} interceptó la ofensiva de ${attackerName} causando solo ${damage.toFixed(2)} de impacto.`,
        `Las defensas de ${defenderName} absorbieron el ataque de ${attackerName}. Daño mínimo: ${damage.toFixed(2)}.`,
        `${attackerName} fue contenido por ${defenderName} con pérdidas mínimas de ${damage.toFixed(2)}.`,
      ];
      return frases[Math.floor(Math.random() * frases.length)];
    }

    if (rules.criticalMultiplier(attacker, defender, attackerLuck, defenderLuck) > 1) {
      const frases = [
        `¡${attackerName} lanza un bombardeo masivo devastando a ${defenderName} por ${damage.toFixed(2)}!`,
        `¡Ataque relámpago de ${attackerName}! ${defenderName} es saqueado por ${damage.toFixed(2)}.`,
        `¡${attackerName} desencadena una ofensiva total aplastando a ${defenderName} con ${damage.toFixed(2)} de daño!`,
      ];
      return frases[Math.floor(Math.random() * frases.length)];
    }

    if (defenderInitialVitality <= 0) {
      return `${attackerName} remata a ${defenderName} con un golpe final de ${damage.toFixed(2)}.`;
    }

    const damageRatio = damage / defenderInitialVitality;

    if (damageRatio > 0.5) {
      const frases = [
        `${attackerName} bombardea ${defenderName} causando ${damage.toFixed(2)} de daño devastador.`,
        `Ofensiva brutal de ${attackerName} — ${defenderName} pierde ${damage.toFixed(2)} de resistencia.`,
        `${attackerName} saquea las reservas de ${defenderName} infligiendo ${damage.toFixed(2)}.`,
      ];
      return frases[Math.floor(Math.random() * frases.length)];
    }

    if (damageRatio < 0.1) {
      const frases = [
        `${attackerName} lanza una escaramuza menor contra ${defenderName}. Impacto: ${damage.toFixed(2)}.`,
        `Presión diplomática de ${attackerName} sobre ${defenderName}. Daño simbólico: ${damage.toFixed(2)}.`,
        `${attackerName} impone sanciones leves a ${defenderName} con efecto de ${damage.toFixed(2)}.`,
      ];
      return frases[Math.floor(Math.random() * frases.length)];
    }

    const frases = [
      `${attackerName} intercepta rutas comerciales de ${defenderName} causando ${damage.toFixed(2)} de daño.`,
      `Operación encubierta de ${attackerName} debilita a ${defenderName} en ${damage.toFixed(2)}.`,
      `${attackerName} presiona económicamente a ${defenderName} con un impacto de ${damage.toFixed(2)}.`,
    ];
    return frases[Math.floor(Math.random() * frases.length)];
  }
}

module.exports = CountryFight;
