/**
 * A wizard can cast a spell if they have the spell prepared.
 * They can also cast it from a scroll even if it is not prepared.
 * @param {boolean} isSpellPrepared - whether the spell is prepared
 * @param {boolean} hasScroll - whether the wizard has a scroll of the spell
 * @returns {boolean} whether the wizard can cast the spell
 */
function canCastSpell(isSpellPrepared, hasScroll) {
  // TODO
  // OR (||)
  return isSpellPrepared || hasScroll;
}
console.log(canCastSpell(true, false));
console.log(canCastSpell(false, true));
console.log(canCastSpell(true, true));
console.log(canCastSpell(false, false)); //when both is false it returns false b/c not prepared also have no scroll

/**
 * A creature is hidden from an observer if it is actively hiding
 * or if the observer is not aware of it.
 * @param {boolean} hiding - whether the creature is actively hiding
 * @param {boolean} aware - whether the observer is aware of the creature
 * @returns {boolean} whether the creature is hidden from the observer
 */
function isHidden(hiding, aware) {
  // TODO
  return hiding !== aware;
}
console.log(isHidden(true, false));
console.log(isHidden(false, true));
console.log(isHidden(true, true));
console.log(isHidden(false, false));

/**
 * A strike hits if the attack value is greater than or equal
 * to the target's armor class (AC).
 * @param {number} attack - the attack value
 * @param {number} ac - the armor class to beat
 * @returns {boolean} whether the strike hits
 */
function doesStrikeHit(attack, ac) {
  // TODO
  return attack >= ac;
}

console.log(doesStrikeHit(15, 10));
console.log(doesStrikeHit(10, 15));
console.log(doesStrikeHit(15, 15));
console.log(doesStrikeHit(10, 10));

/**
 * A strike is a critical hit if the attack value is at least
 * 10 greater than the target's armor class (AC).
 * @param {number} attack - the attack value
 * @param {number} ac - the armor class to beat
 * @returns {boolean} whether the strike is a critical hit
 */
function doesStrikeCrit(attack, ac) {
  // TODO
  return attack >= ac + 10;
}

console.log(doesStrikeCrit(15, 5));
console.log(doesStrikeCrit(5, 15));
console.log(doesStrikeCrit(15, 15));
console.log(doesStrikeCrit(5, 5));

/**
 * A creature can restore hit points (HP) by healing,
 * but its total HP cannot exceed its maximum HP.
 * @param {number} maxHp - maximum hit points
 * @param {number} currentHp - current hit points
 * @param {number} healAmount - amount to heal
 * @returns {number} total hit points after healing
 */
function heal(maxHp, currentHp, healAmount) {
  // TODO
  return maxHp >= currentHp + healAmount;
}

console.log(heal(25, 10, 15));
console.log(heal(25, 15, 10));
console.log(heal(25, 15, 15));
console.log(heal(25, 10, 10));

/**
 * When a character uses a skill they have proficiency in,
 * they get to add a bonus to their attempt.
 *
 * | Rank       | Bonus     |
 * | ---        | ---       |
 * | untrained  | 0         |
 * | trained    | level + 2 |
 * | expert     | level + 4 |
 * | master     | level + 6 |
 * | legendary  | level + 8 |
 *
 * @param {number} level - level of the character
 * @param {string} rank - character's proficiency rank
 * @returns {number} the character's proficiency bonus
 */
function getProficiencyBonus(level, rank) {
  // TODO
  return level + rank;
}

console.log(getProficiencyBonus("untrained ", 0));
console.log(getProficiencyBonus("trained ", 2));
console.log(getProficiencyBonus("expert ", 4));
console.log(getProficiencyBonus("master ", 6));
console.log(getProficiencyBonus("legendary ", 8));

/**
 * A creature can get a bonus to its armor class (AC) by taking cover.
 * If the creature is behind an obstacle, it gets a +2 bonus to its AC,
 * unless the creature is actively taking cover, in which case it gets
 * a +4 bonus to its AC.
 * A creature that is not behind an obstacle gets no bonus to its AC.
 * @param {boolean} behindObstacle - whether the creature is behind an obstacle
 * @param {boolean} takingCover - whether the creature is actively taking cover
 * @returns {number} the cover bonus to AC
 */
function getCoverBonus(behindObstacle, takingCover) {
  // TODO
  if (!behindObstacle) {
    return 0;
  } 
  if (takingCover) {
    return 4;
  }

  return 2;
}

console.log(getCoverBonus(false, true));
console.log(getCoverBonus(true, false));
console.log(getCoverBonus(true, true));
console.log(getCoverBonus(false, false));

/**
 * A creature's current hit points (HP) is reduced by taking damage.
 * If the damage taken is greater than or equal to double its maximum
 * HP, the creature dies instantly.
 * A creature's HP cannot go below 0 unless it is dead.
 * @param {number} maxHp - maximum hit points
 * @param {number} currentHp - current hit points
 * @param {number} damage - damage taken
 * @returns {number} -1 if the creature dies instantly
 * @returns {number} 0 if the creature's HP drops to 0 or below
 * @returns {number} the creature's remaining HP after taking damage
 */
function getRemainingHp(maxHp, currentHp, damage) {
  // TODO
  if (damage >= (maxHp * 2)){
    return -1;
  }
const remainingHP= currentHp - damage;

if (remainingHP <=0) {
  return 0
}
return remainingHP

}

console.log(getRemainingHp(40, 15, 80));
console.log(getRemainingHp(20, 15, 18));
console.log(getRemainingHp(20, 15, 5));

/**
 * All creatures can see in bright light.
 * Creatures with low-light vision can also see in dim light.
 * Creatures with darkvision can see in all light conditions.
 * @param {string} light - light condition: "bright", "dim", or "dark"
 * @param {string} vision - vision type: "average", "low-light", or "dark"
 * @returns {boolean} whether the creature can see
 */
function canSee(light, vision) {
  // TODO
if (light === "bright") {
  return true;
}

if (light === "dark") {
  return vision=== "low-light" || vision === "dark";
}

if (light === "dark") {
  return vision === "dark";
}
  return false;
}

console.log(doesStrikeCrit("bright", "average"));
console.log(doesStrikeCrit("dim", "average"));
console.log(doesStrikeCrit("dim", "low-light"));
console.log(doesStrikeCrit("dark", "low-light"));
console.log(doesStrikeCrit("dark", "dark"));


/**
 * A strike deals damage if it hits, unless the strike is a critical hit,
 * in which case it deals double damage.
 * If the strike does not hit, it deals 0 damage.
 * Hint: you can use the functions you wrote above :)
 * @param {number} attack - the attack value
 * @param {number} ac - the armor class to beat
 * @param {number} damage - damage on a normal hit
 * @returns {number} damage dealt by the strike
 */
function getStrikeDamage(attack, ac, damage) {
  // TODO
if (attack >= ac + 10){
return damage *2;
}

if (attack >= ac) {
  return damage;
}
return 0;
}

console.log(getStrikeDamage(20, 25, 10));
console.log(getStrikeDamage(25, 25, 10));
console.log(getStrikeDamage(30, 25, 10));
console.log(getStrikeDamage(35, 25, 10));


