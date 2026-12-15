/* Godhome Tactician Boss Battle Advisor View (window.HKApp.Views.Tactician) */
(function (global) {
  'use strict';

  var HKApp = (global.HKApp = global.HKApp || {});
  HKApp.Views = HKApp.Views || {};

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  HKApp.Views.Tactician = {
    mount: function (root) {
      root.innerHTML =
        '<section style="display:flex;flex-direction:column;gap:18px;">' +
        '<div class="hk-surface">' +
        '<h1 class="control-title">Godhome Tactician — Battle Advisor</h1>' +
        '<p class="control-sub">Select any Hallownest boss and playthrough stage for combat tempo, safe healing windows, Nail vs. Spell ratios, and a ready-to-equip Charm loadout.</p>' +
        '</div>' +
        '<div class="split-tactician">' +
        '<aside class="boss-picker-panel" aria-label="Boss selector">' +
        '<div class="search-box">' +
        '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
        '<input id="tactician-search" class="search-input" type="search" placeholder="Filter bosses..." aria-label="Search bosses">' +
        '</div>' +
        '<div id="tactician-boss-list" class="boss-list" role="listbox" aria-label="Hallownest bosses"></div>' +
        '</aside>' +
        '<section id="tactician-sheet" class="tactician-sheet" aria-live="polite"></section>' +
        '</div>' +
        '</section>';

      var searchEl = root.querySelector('#tactician-search');
      var listEl = root.querySelector('#tactician-boss-list');
      var sheetEl = root.querySelector('#tactician-sheet');

      searchEl.addEventListener('input', function (e) {
        HKApp.State.setTacticianSearch(e.target.value);
      });

      listEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-boss-id]');
        if (!btn) return;
        HKApp.State.setTacticianBoss(btn.getAttribute('data-boss-id'));
      });

      sheetEl.addEventListener('click', function (e) {
        var stageBtn = e.target.closest('[data-stage]');
        if (stageBtn) {
          HKApp.State.setTacticianStage(stageBtn.getAttribute('data-stage'));
          return;
        }
        var actBtn = e.target.closest('[data-action]');
        if (!actBtn) return;
        var action = actBtn.getAttribute('data-action');
        if (action === 'locate-boss') {
          HKApp.State.locateOnMap(actBtn.getAttribute('data-id'));
        } else if (action === 'view-lore') {
          HKApp.State.viewLore(actBtn.getAttribute('data-id'), 'boss');
        } else if (action === 'load-bench') {
          var st = HKApp.State.get();
          var bosses = global.HK_DATA.bosses;
          var boss = bosses.find(function (b) { return b.id === st.tactician.bossId; });
          var strategy = HKApp.TacticsEngine.resolveStrategy(boss, st.tactician.stage);
          var stageInfo = global.APP_DATA.stages[st.tactician.stage];
          HKApp.State.loadBuildOnBench(
            strategy.recommendedCharmIds,
            stageInfo.notchBudget,
            boss.name,
            stageInfo.label
          );
        }
      });
    },

    render: function (root, state) {
      var tac = state.tactician;
      var bosses = (global.HK_DATA && global.HK_DATA.bosses) || [];
      var guides = (global.APP_DATA && global.APP_DATA.bossGuides) || {};
      var stages = (global.APP_DATA && global.APP_DATA.stages) || {};
      var charmMap = HKApp.BenchEngine.getCharmMap();

      var searchEl = root.querySelector('#tactician-search');
      if (global.document.activeElement !== searchEl && searchEl.value !== tac.searchQuery) {
        searchEl.value = tac.searchQuery;
      }

      var q = tac.searchQuery.trim().toLowerCase();
      var filtered = bosses.filter(function (b) {
        if (!q) return true;
        return b.name.toLowerCase().indexOf(q) !== -1 || b.areaName.toLowerCase().indexOf(q) !== -1;
      });

      var listEl = root.querySelector('#tactician-boss-list');
      if (filtered.length === 0) {
        listEl.innerHTML = '<p style="color:var(--text-dim);font-size:0.84rem;padding:12px;">No matching bosses.</p>';
      } else {
        listEl.innerHTML = filtered.map(function (b) {
          var active = b.id === tac.bossId ? ' is-active' : '';
          var hasGuide = Boolean(guides[b.id]);
          return (
            '<button type="button" class="boss-option' + active + '" data-boss-id="' + esc(b.id) + '" role="option" aria-selected="' + (b.id === tac.bossId ? 'true' : 'false') + '">' +
            '<span style="min-width:0;flex:1;"><span class="boss-option-name">' + esc(b.name) + '</span>' +
            '<span class="boss-option-area">' + esc(b.subArea || b.areaName) + '</span></span>' +
            '<span class="badge ' + (hasGuide ? 'badge-soul' : '') + '">' + (hasGuide ? 'Guide' : 'Tag AI') + '</span>' +
            '</button>'
          );
        }).join('');
      }

      var boss = bosses.find(function (b) { return b.id === tac.bossId; }) || bosses[0];
      if (!boss) return;

      var strategy = HKApp.TacticsEngine.resolveStrategy(boss, tac.stage);
      var stageInfo = stages[tac.stage] || stages.mid;

      var diffBadgeCls =
        strategy.difficulty === 'Extreme' || strategy.difficulty === 'High'
          ? 'badge-amber'
          : strategy.difficulty === 'Moderate'
            ? 'badge-soul'
            : '';

      var stageButtonsHtml = ['early', 'mid', 'late'].map(function (sk) {
        var stObj = stages[sk];
        var cls = tac.stage === sk ? ' is-active' : '';
        return '<button type="button" class="stage-btn' + cls + '" data-stage="' + sk + '">' + esc(stObj.label) + '</button>';
      }).join('');

      var usedNotches = 0;
      var charmChipsHtml = strategy.recommendedCharmIds.map(function (cid) {
        var c = charmMap[cid];
        if (!c) return '';
        usedNotches += c.notchCost;
        var imgTag = c.image
          ? '<img src="' + esc(c.image) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">'
          : '';
        return (
          '<span class="charm-chip">' +
          imgTag +
          '<span>' + esc(c.name) + '</span>' +
          '<span class="charm-chip-cost">' + c.notchCost + '</span>' +
          '</span>'
        );
      }).join('');

      var attacksHtml = (strategy.keyAttacks || []).map(function (atk) {
        return (
          '<li class="attack-item">' +
          '<span class="attack-name">' + esc(atk.name) + '</span>' +
          '<span class="attack-counter">' + esc(atk.counter) + '</span>' +
          '</li>'
        );
      }).join('');

      root.querySelector('#tactician-sheet').innerHTML =
        '<div class="tactician-hero">' +
        '<div class="tactician-boss-ident">' +
        HKApp.renderArt(boss, 'md') +
        '<div style="min-width:0;">' +
        '<h2 style="font-size:1.38rem;">' + esc(boss.name) + '</h2>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:6px;font-size:0.8rem;color:var(--text-muted);">' +
        '<span class="font-mono-num" style="color:var(--text-bone);">HP ' + esc(boss.hp) + '</span>' +
        '<span>·</span>' +
        '<span>' + esc(boss.subArea || boss.areaName) + '</span>' +
        '<span class="badge ' + diffBadgeCls + '">' + esc(strategy.difficulty) + ' Threat</span>' +
        '<span class="badge">' + (strategy.source === 'curated' ? 'Curated Guide' : 'Tag-Driven Tactics') + '</span>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-ghost" data-action="locate-boss" data-id="' + esc(boss.id) + '">Locate on Map</button>' +
        '<button type="button" class="btn btn-ghost" data-action="view-lore" data-id="' + esc(boss.id) + '">View Lore</button>' +
        '</div>' +
        '</div>' +
        '<div class="stage-toggle" role="group" aria-label="Playthrough stage">' + stageButtonsHtml + '</div>' +
        '<div class="stage-gear-line font-mono-num">' + esc(stageInfo.gearSummary) + '</div>' +
        '<div class="tactic-section">' +
        '<div class="tactic-label">Combat Tempo</div>' +
        '<p class="tactic-text">' + esc(strategy.tempo) + '</p>' +
        '</div>' +
        '<div class="tactic-section">' +
        '<div class="tactic-label">Safe Healing Windows</div>' +
        '<p class="tactic-text">' + esc(strategy.healingWindows) + '</p>' +
        '</div>' +
        '<div class="tactic-section">' +
        '<div class="tactic-label">Nail vs. Spell Strategy</div>' +
        '<p class="tactic-text">' + esc(strategy.nailVsSpell) + '</p>' +
        '</div>' +
        '<div class="tactic-section">' +
        '<div class="tactic-label">Key Attacks &amp; Counters</div>' +
        '<ul class="attack-list">' + attacksHtml + '</ul>' +
        '</div>' +
        '<div class="tactic-section">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
        '<div class="tactic-label" style="margin-bottom:0;">Recommended Loadout (<span class="font-mono-num">' + usedNotches + ' / ' + stageInfo.notchBudget + ' Notches</span>)</div>' +
        '<button type="button" class="btn btn-primary" data-action="load-bench">Load on Bench</button>' +
        '</div>' +
        '<div class="loadout-row">' + charmChipsHtml + '</div>' +
        (strategy.stageNote ? '<p style="font-size:0.83rem;color:var(--text-muted);">' + esc(strategy.stageNote) + '</p>' : '') +
        '</div>';
    },
  };
})(window);
