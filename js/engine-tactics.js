/* Hybrid Battle Advisor Engine (window.HKApp.TacticsEngine) */
(function (global) {
  'use strict';

  var HKApp = (global.HKApp = global.HKApp || {});

  function buildDynamicLoadout(tags, stageKey) {
    var stages = global.APP_DATA.stages;
    var tagRules = global.APP_DATA.tagTactics;
    var charms = global.HK_DATA.charms;
    var charmById = {};
    for (var i = 0; i < charms.length; i++) charmById[charms[i].id] = charms[i];

    var budget = (stages[stageKey] && stages[stageKey].notchBudget) || 8;

    // Stage-unlocked realism: exclude late-only charms in Early Game unless unavoidable
    var earlyBlocked = {
      'quick-slash': true,
      'sharp-shadow': true,
      'unbreakable-strength': true,
      'mark-of-pride': true,
      'hiveblood': true,
      'kingsoul': true,
      'void-heart': true,
      'carefree-melody': true,
    };
    var midBlocked = {
      'kingsoul': true,
      'void-heart': true,
    };

    var pool = [];
    for (var t = 0; t < tags.length; t++) {
      var rule = tagRules[tags[t]];
      if (rule && Array.isArray(rule.preferredCharms)) {
        for (var p = 0; p < rule.preferredCharms.length; p++) {
          pool.push(rule.preferredCharms[p]);
        }
      }
    }

    // Add dependable stage staples as fallback fillers
    if (stageKey === 'early') {
      pool.push('soul-catcher', 'longnail', 'grubsong', 'steady-body', 'stalwart-shell', 'dashmaster');
    } else if (stageKey === 'mid') {
      pool.push('unbreakable-strength', 'shaman-stone', 'longnail', 'spell-twister', 'quick-focus', 'grubsong', 'steady-body');
    } else {
      pool.push('unbreakable-strength', 'quick-slash', 'shaman-stone', 'spell-twister', 'mark-of-pride', 'longnail', 'steady-body', 'grubsong');
    }

    var chosen = [];
    var seen = {};
    var used = 0;

    for (var k = 0; k < pool.length; k++) {
      var id = pool[k];
      if (seen[id]) continue;
      if (stageKey === 'early' && earlyBlocked[id]) continue;
      if (stageKey === 'mid' && midBlocked[id]) continue;
      var charm = charmById[id];
      if (!charm || charm.notchCost === 0) continue;
      if (used + charm.notchCost <= budget) {
        chosen.push(id);
        seen[id] = true;
        used += charm.notchCost;
      }
      if (used === budget) break;
    }

    return chosen;
  }

  function resolveGeneratedStrategy(boss, stageKey) {
    var tagRules = global.APP_DATA.tagTactics;
    var tags = Array.isArray(boss.tags) && boss.tags.length ? boss.tags : ['ground-control'];
    var primary = tagRules[tags[0]] || tagRules['ground-control'];
    var secondary = tags[1] ? tagRules[tags[1]] : null;

    var difficulty = 'Low';
    if (boss.id === 'zote-the-mighty') {
      difficulty = 'Low';
    } else if (boss.hp >= 900 || tags.indexOf('heavy-hitter') !== -1 || tags.indexOf('dream-boss') !== -1) {
      difficulty = boss.hp >= 1100 ? 'High' : 'Moderate';
    } else if (boss.hp >= 350) {
      difficulty = 'Moderate';
    }

    var tempoParts = [primary.tempoTip];
    if (secondary) tempoParts.push(secondary.tempoTip);

    var healParts = [primary.healTip];
    if (secondary && secondary.healTip !== primary.healTip) healParts.push(secondary.healTip);

    var spellParts = [primary.spellTip];
    if (secondary && secondary.spellTip !== primary.spellTip) spellParts.push(secondary.spellTip);

    var attacks = [];
    if (Array.isArray(boss.attacks) && boss.attacks.length) {
      for (var i = 0; i < Math.min(3, boss.attacks.length); i++) {
        var matchingRule = tagRules[tags[i % tags.length]] || primary;
        attacks.push({
          name: boss.attacks[i],
          counter: matchingRule.attacks[0].counter,
        });
      }
    } else {
      for (var j = 0; j < Math.min(3, tags.length); j++) {
        var tr = tagRules[tags[j]];
        if (tr && tr.attacks && tr.attacks[0]) {
          attacks.push(tr.attacks[0]);
        }
      }
    }

    var stageNotes = {
      early: 'Early Game (' + boss.areaName + '): Focus on reading telegraphs cleanly, keeping Soul for single-Mask Focus heals, and chipping with Vengeful Spirit.',
      mid: 'Mid Game: Channelled/Coiled Nail + Desolate Dive i-frames give reliable breathing room against ' + boss.name + '.',
      late: 'Late Game / Godhome: Pair Pure Nail DPS with Shaman Stone Dark Spells (Abyss Shriek / Descending Dark) to end phases swiftly.',
    };

    return {
      source: 'generated',
      difficulty: difficulty,
      tempo: tempoParts.join(' '),
      healingWindows: healParts.join(' '),
      nailVsSpell: spellParts.join(' '),
      keyAttacks: attacks,
      recommendedCharmIds: buildDynamicLoadout(tags, stageKey),
      stageNote: stageNotes[stageKey],
    };
  }

  HKApp.TacticsEngine = {
    resolveStrategy: function (boss, stageKey) {
      if (!boss) return null;
      var guides = (global.APP_DATA && global.APP_DATA.bossGuides) || {};
      var curated = guides[boss.id];
      if (curated) {
        return {
          source: 'curated',
          difficulty: curated.difficulty,
          tempo: curated.tempo,
          healingWindows: curated.healingWindows,
          nailVsSpell: curated.nailVsSpell,
          keyAttacks: curated.keyAttacks || [],
          recommendedCharmIds: (curated.stageLoadouts && curated.stageLoadouts[stageKey]) || [],
          stageNote: (curated.stageNotes && curated.stageNotes[stageKey]) || '',
        };
      }
      return resolveGeneratedStrategy(boss, stageKey);
    },
  };
})(window);
