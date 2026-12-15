/* Charm Bench Rules, Overcharmed Mechanic & Build Rater Engine (window.HKApp.BenchEngine) */
(function (global) {
  'use strict';

  var HKApp = (global.HKApp = global.HKApp || {});

  function getCharmMap() {
    var list = (global.HK_DATA && global.HK_DATA.charms) || [];
    var map = {};
    for (var i = 0; i < list.length; i++) {
      map[list[i].id] = list[i];
    }
    return map;
  }

  function sumCost(ids, map) {
    var total = 0;
    for (var i = 0; i < ids.length; i++) {
      if (map[ids[i]]) total += map[ids[i]].notchCost;
    }
    return total;
  }

  function applyToggle(charmId, equippedIds, notchCap) {
    var map = getCharmMap();
    var target = map[charmId];
    if (!target) return { ok: false, reason: 'Unknown charm.' };

    var idx = equippedIds.indexOf(charmId);
    if (idx !== -1) {
      var removed = equippedIds.slice();
      removed.splice(idx, 1);
      var postUsed = sumCost(removed, map);
      return {
        ok: true,
        action: 'unequip',
        equippedIds: removed,
        isOvercharmed: postUsed > notchCap,
      };
    }

    // Handle mutual exclusion (e.g. Kingsoul <-> Void Heart, Grimmchild <-> Carefree Melody)
    var workingIds = equippedIds.slice();
    var replacedName = null;
    if (Array.isArray(target.exclusiveWith) && target.exclusiveWith.length) {
      workingIds = workingIds.filter(function (id) {
        if (target.exclusiveWith.indexOf(id) !== -1) {
          replacedName = map[id] ? map[id].name : id;
          return false;
        }
        return true;
      });
    }

    var currentUsed = sumCost(workingIds, map);
    if (currentUsed > notchCap) {
      return {
        ok: false,
        reason: 'Already Overcharmed — unequip a charm before adding another.',
      };
    }

    if (currentUsed === notchCap && target.notchCost > 0) {
      return {
        ok: false,
        reason: 'Zero empty notches left — unequip a charm before Overcharming.',
      };
    }

    var nextIds = workingIds.concat([charmId]);
    var nextUsed = currentUsed + target.notchCost;
    var isOvercharmed = nextUsed > notchCap;
    var note = replacedName
      ? 'Replaced ' + replacedName + ' with ' + target.name + ' (mutually exclusive slot).'
      : null;

    return {
      ok: true,
      action: isOvercharmed ? 'overcharm' : 'equip',
      equippedIds: nextIds,
      isOvercharmed: isOvercharmed,
      note: note,
    };
  }

  function evaluateBuild(equippedIds, notchCap) {
    var map = getCharmMap();
    var synergiesData = (global.APP_DATA && global.APP_DATA.synergies) || [];
    var charms = [];
    for (var i = 0; i < equippedIds.length; i++) {
      if (map[equippedIds[i]]) charms.push(map[equippedIds[i]]);
    }

    var totalUsed = sumCost(equippedIds, map);
    var isOvercharmed = totalUsed > notchCap;
    var overcharmTriggerId = isOvercharmed && charms.length ? charms[charms.length - 1].id : null;

    if (charms.length === 0) {
      return {
        totalUsed: 0,
        isOvercharmed: false,
        overcharmTriggerId: null,
        grade: 'C',
        score: 0,
        archetype: 'Unattuned Vessel',
        activeSynergies: [],
        warnings: [],
        strengths: ['Empty Bench — click any charm below to begin shaping your build.'],
        weaknesses: ['No combat, soul, or survival charms equipped.'],
      };
    }

    var equippedSet = {};
    var typeCounts = { nail: 0, spell: 0, soul: 0, survival: 0, mobility: 0, summon: 0, utility: 0 };
    var typeNotches = { nail: 0, spell: 0, soul: 0, survival: 0, mobility: 0, summon: 0, utility: 0 };

    for (var c = 0; c < charms.length; c++) {
      equippedSet[charms[c].id] = true;
      typeCounts[charms[c].charmType] = (typeCounts[charms[c].charmType] || 0) + 1;
      typeNotches[charms[c].charmType] = (typeNotches[charms[c].charmType] || 0) + charms[c].notchCost;
    }

    var activeSynergies = [];
    var warnings = [];
    for (var s = 0; s < synergiesData.length; s++) {
      var syn = synergiesData[s];
      var allPresent = syn.charms.every(function (cid) { return Boolean(equippedSet[cid]); });
      if (allPresent) {
        if (syn.type === 'warning') warnings.push(syn);
        else activeSynergies.push(syn);
      }
    }

    // Archetype Classification
    var nailPower = typeNotches.nail;
    var spellPower = typeNotches.spell + typeNotches.soul * 0.65;
    var survivalPower = typeNotches.survival;
    var summonPower = typeNotches.summon;
    var utilPower = typeNotches.utility;

    var archetype = 'Balanced Wanderer';
    if (utilPower >= 3 && nailPower + spellPower <= 2) {
      archetype = 'Hallownest Explorer';
    } else if (isOvercharmed && (nailPower >= 5 || spellPower >= 5)) {
      archetype = 'Overcharmed Glass Cannon';
    } else if (summonPower >= 4) {
      archetype = 'Weaver & Brood Summoner';
    } else if (nailPower >= 5 && spellPower >= 4) {
      archetype = 'Spellblade Hybrid';
    } else if (nailPower >= spellPower && nailPower >= survivalPower && nailPower >= 3) {
      archetype = 'Nail Master';
    } else if (spellPower > nailPower && spellPower >= survivalPower && spellPower >= 3) {
      archetype = 'Soul Caster';
    } else if (survivalPower >= 4) {
      archetype = 'Resilient Survivalist';
    }

    // Score calculation (0..100)
    var score = 40;
    var utilization = Math.min(1, totalUsed / Math.max(1, notchCap));
    score += Math.round(utilization * 24);
    score += Math.min(20, activeSynergies.length * 10);

    // Reward proven core combat charms
    if (equippedSet['unbreakable-strength']) score += 7;
    if (equippedSet['quick-slash']) score += 7;
    if (equippedSet['shaman-stone']) score += 7;
    if (equippedSet['mark-of-pride'] || equippedSet['longnail']) score += 4;
    if (equippedSet['spell-twister'] || equippedSet['soul-catcher'] || equippedSet['grubsong']) score += 4;
    if (equippedSet['quick-focus'] || equippedSet['unbreakable-heart']) score += 3;

    // Penalties
    score -= warnings.length * 14;
    if (equippedSet['gathering-swarm'] || equippedSet['unbreakable-greed']) score -= 5;
    if (equippedSet['heavy-blow'] && !equippedSet['quick-slash']) score -= 4;
    if (isOvercharmed) score -= 10; // High risk unless intentional radiant run

    score = Math.max(12, Math.min(99, score));
    var grade = score >= 86 ? 'S' : score >= 72 ? 'A' : score >= 55 ? 'B' : 'C';

    var strengths = [];
    var weaknesses = [];

    if (activeSynergies.length > 0) {
      strengths.push('Triggers ' + activeSynergies.length + ' active Charm Synerg' + (activeSynergies.length === 1 ? 'y' : 'ies') + '.');
    }
    if (nailPower >= 5) strengths.push('High physical Nail output and spacing pressure.');
    if (typeNotches.spell >= 3) strengths.push('Strong Spell burst for fast phase skips and i-frame dodges.');
    if (typeNotches.soul >= 1 || equippedSet['spell-twister']) strengths.push('Healthy Soul economy for sustained healing or casting.');
    if (survivalPower >= 3 && !equippedSet['jonis-blessing']) strengths.push('Strong healing or Mask buffer for forgiving boss attempts.');
    if (strengths.length === 0) strengths.push('Flexible low-commitment setup—room to specialize further.');

    if (isOvercharmed) {
      weaknesses.push('Overcharmed: taking 2× Mask damage from every hit—only recommended for hitless/Radiant runs or massive burst.');
    }
    if (totalUsed < notchCap - 1) {
      weaknesses.push((notchCap - totalUsed) + ' unused Notches remaining—add Grubsong (1), Steady Body (1), or upgrade a core charm.');
    }
    if (nailPower === 0 && typeNotches.spell === 0) {
      weaknesses.push('Lacks direct Nail or Spell damage multipliers—fights will take noticeably longer.');
    }
    if (typeCounts.soul === 0 && !equippedSet['spell-twister'] && typeNotches.spell >= 3) {
      weaknesses.push('Heavy Spell focus without Soul generation—consider Grubsong or Soul Catcher.');
    }
    for (var w = 0; w < warnings.length; w++) {
      weaknesses.push(warnings[w].bonus);
    }
    if (weaknesses.length === 0) {
      weaknesses.push('Minimal structural flaws—well-tuned notch efficiency for Hallownest encounters.');
    }

    return {
      totalUsed: totalUsed,
      isOvercharmed: isOvercharmed,
      overcharmTriggerId: overcharmTriggerId,
      grade: grade,
      score: score,
      archetype: archetype,
      activeSynergies: activeSynergies,
      warnings: warnings,
      strengths: strengths,
      weaknesses: weaknesses,
    };
  }

  HKApp.BenchEngine = {
    getCharmMap: getCharmMap,
    getCharm: function (id) { return getCharmMap()[id] || null; },
    applyToggle: applyToggle,
    evaluateBuild: evaluateBuild,
  };
})(window);
