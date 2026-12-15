/* The Charm Bench Interactive Build Rater View (window.HKApp.Views.Bench) */
(function (global) {
  'use strict';

  var HKApp = (global.HKApp = global.HKApp || {});
  HKApp.Views = HKApp.Views || {};

  var CHARM_TYPE_OPTIONS = [
    { value: 'all', label: 'All Charm Types' },
    { value: 'nail', label: 'Nail' },
    { value: 'spell', label: 'Spell' },
    { value: 'soul', label: 'Soul' },
    { value: 'survival', label: 'Survival' },
    { value: 'mobility', label: 'Mobility' },
    { value: 'summon', label: 'Summon' },
    { value: 'utility', label: 'Utility' },
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function charmFallbackSvg(type) {
    if (type === 'nail') {
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 5L5 19M15 5h4v4M6 15l3 3"/></svg>';
    }
    return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>';
  }

  HKApp.Views.Bench = {
    mount: function (root) {
      root.innerHTML =
        '<section style="display:flex;flex-direction:column;gap:18px;">' +
        '<div class="hk-surface">' +
        '<h1 class="control-title">The Charm Bench — Interactive Build Rater</h1>' +
        '<p class="control-sub">Tune your Notch capacity (3–11), test Overcharmed risk, and uncover live Hallownest Charm synergies and build ratings.</p>' +
        '</div>' +
        '<div class="split-bench">' +
        '<section class="bench-panel" aria-label="Notch bar and charm selection">' +
        '<div class="notch-header">' +
        '<div>' +
        '<span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-dim);display:block;">Charm Notches</span>' +
        '<strong id="bench-notch-readout" class="font-mono-num" style="font-size:1.08rem;"></strong>' +
        '</div>' +
        '<div class="notch-controls">' +
        '<button type="button" id="notch-dec" class="notch-step-btn" aria-label="Decrease Notch cap">−</button>' +
        '<input id="notch-input" class="notch-input" type="number" min="3" max="11" aria-label="Notch cap">' +
        '<button type="button" id="notch-inc" class="notch-step-btn" aria-label="Increase Notch cap">+</button>' +
        '<button type="button" id="bench-clear" class="btn btn-ghost" style="margin-left:6px;min-height:32px;padding:4px 10px;">Clear</button>' +
        '</div>' +
        '</div>' +
        '<div id="bench-sockets" class="notch-sockets" aria-label="Notch sockets"></div>' +
        '<div id="bench-overcharm-banner" class="overcharmed-banner" hidden>' +
        '<span>OVERCHARMED — You take 2× Mask damage from all attacks.</span>' +
        '<span class="badge badge-amber">2× Damage</span>' +
        '</div>' +
        '<div id="bench-status-note" class="bench-note-banner" hidden></div>' +
        '<div id="bench-equipped-strip" class="equipped-strip"></div>' +
        '<div class="control-bar" style="margin-bottom:12px;">' +
        '<div class="search-box">' +
        '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
        '<input id="bench-search" class="search-input" type="search" placeholder="Filter charms..." aria-label="Filter charms">' +
        '</div>' +
        '<div class="filter-select-wrap" id="bench-type-host"></div>' +
        '</div>' +
        '<div id="bench-grid" class="charm-grid"></div>' +
        '</section>' +
        '<aside id="bench-rater" class="rater-panel" aria-live="polite" aria-label="Live build rating"></aside>' +
        '</div>' +
        '</section>';

      var typeHost = root.querySelector('#bench-type-host');
      HKApp.CustomSelect.mount(typeHost, {
        id: 'bench-type-btn',
        ariaLabel: 'Filter charm category',
        onChange: function (val) {
          HKApp.State.setBenchFilter({ filterType: val });
        },
      });

      var decBtn = root.querySelector('#notch-dec');
      var incBtn = root.querySelector('#notch-inc');
      var numInput = root.querySelector('#notch-input');
      var clearBtn = root.querySelector('#bench-clear');
      var searchEl = root.querySelector('#bench-search');
      var equippedStrip = root.querySelector('#bench-equipped-strip');
      var gridEl = root.querySelector('#bench-grid');

      decBtn.addEventListener('click', function () {
        HKApp.State.setBenchNotchCap(HKApp.State.get().bench.notchCap - 1);
      });
      incBtn.addEventListener('click', function () {
        HKApp.State.setBenchNotchCap(HKApp.State.get().bench.notchCap + 1);
      });
      numInput.addEventListener('change', function (e) {
        HKApp.State.setBenchNotchCap(e.target.value);
      });
      clearBtn.addEventListener('click', function () {
        HKApp.State.clearBench();
      });
      searchEl.addEventListener('input', function (e) {
        HKApp.State.setBenchFilter({ searchQuery: e.target.value });
      });

      equippedStrip.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-charm-id]');
        if (btn) HKApp.State.toggleBenchCharm(btn.getAttribute('data-charm-id'));
      });

      gridEl.addEventListener('click', function (e) {
        var tile = e.target.closest('[data-charm-id]');
        if (tile) HKApp.State.toggleBenchCharm(tile.getAttribute('data-charm-id'));
      });
    },

    render: function (root, state) {
      var bench = state.bench;
      var charms = (global.HK_DATA && global.HK_DATA.charms) || [];
      var charmMap = HKApp.BenchEngine.getCharmMap();
      var evaluation = HKApp.BenchEngine.evaluateBuild(bench.equippedIds, bench.notchCap);

      var numInput = root.querySelector('#notch-input');
      var searchEl = root.querySelector('#bench-search');
      var typeHost = root.querySelector('#bench-type-host');

      if (global.document.activeElement !== numInput) numInput.value = bench.notchCap;
      if (global.document.activeElement !== searchEl && searchEl.value !== bench.searchQuery) {
        searchEl.value = bench.searchQuery;
      }
      HKApp.CustomSelect.render(typeHost, CHARM_TYPE_OPTIONS, bench.filterType);

      root.querySelector('#notch-dec').disabled = bench.notchCap <= 3;
      root.querySelector('#notch-inc').disabled = bench.notchCap >= 11;

      root.querySelector('#bench-notch-readout').innerHTML =
        '<span style="color:' + (evaluation.isOvercharmed ? 'var(--accent-amber)' : 'var(--accent-soul-bright)') + '">' +
        evaluation.totalUsed + '</span> / ' + bench.notchCap + ' Notches';

      var socketTotal = Math.max(bench.notchCap, evaluation.totalUsed);
      var socketsHtml = '';
      for (var i = 0; i < socketTotal; i++) {
        var cls = 'notch-socket';
        if (i < evaluation.totalUsed) {
          cls += i >= bench.notchCap ? ' is-overcharmed' : ' is-filled';
        }
        socketsHtml += '<span class="' + cls + '" title="' + (i >= bench.notchCap ? 'Overcharmed Notch' : 'Notch ' + (i + 1)) + '"></span>';
      }
      root.querySelector('#bench-sockets').innerHTML = socketsHtml;

      root.querySelector('#bench-overcharm-banner').hidden = !evaluation.isOvercharmed;
      var noteEl = root.querySelector('#bench-status-note');
      if (bench.statusNote) {
        noteEl.textContent = bench.statusNote;
        noteEl.hidden = false;
      } else {
        noteEl.hidden = true;
      }

      var stripEl = root.querySelector('#bench-equipped-strip');
      if (bench.equippedIds.length === 0) {
        stripEl.innerHTML = '<span style="font-size:0.8rem;color:var(--text-dim);">No charms equipped. Click any charm below to equip.</span>';
      } else {
        stripEl.innerHTML = bench.equippedIds.map(function (cid) {
          var c = charmMap[cid];
          if (!c) return '';
          var imgTag = c.image
            ? '<img src="' + esc(c.image) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">'
            : '';
          return (
            '<button type="button" class="equipped-pill" data-charm-id="' + esc(c.id) + '" title="Click to unequip">' +
            imgTag +
            '<span>' + esc(c.name) + '</span>' +
            '<span class="font-mono-num" style="color:var(--accent-soul);font-weight:700;">' + c.notchCost + '</span>' +
            '<span aria-hidden="true" style="opacity:0.7;">×</span>' +
            '</button>'
          );
        }).join('');
      }

      var q = bench.searchQuery.trim().toLowerCase();
      var visibleCharms = charms.filter(function (c) {
        if (bench.filterType !== 'all' && c.charmType !== bench.filterType) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().indexOf(q) !== -1 ||
          (c.fragileSubtitle && c.fragileSubtitle.toLowerCase().indexOf(q) !== -1) ||
          c.effect.toLowerCase().indexOf(q) !== -1
        );
      });

      var equippedSet = {};
      for (var e = 0; e < bench.equippedIds.length; e++) equippedSet[bench.equippedIds[e]] = true;

      root.querySelector('#bench-grid').innerHTML = visibleCharms.map(function (c) {
        var isEq = Boolean(equippedSet[c.id]);
        var isTrigger = evaluation.overcharmTriggerId === c.id;
        var blocked = !isEq && (evaluation.isOvercharmed || (evaluation.totalUsed === bench.notchCap && c.notchCost > 0));
        if (blocked && c.exclusiveWith && c.exclusiveWith.some(function (exId) { return equippedSet[exId]; })) {
          var check = HKApp.BenchEngine.applyToggle(c.id, bench.equippedIds, bench.notchCap);
          if (check.ok) blocked = false;
        }

        var pips = '';
        if (c.notchCost === 0) {
          pips = '<span class="font-mono-num" style="font-size:0.7rem;color:var(--text-dim);">0 Notches</span>';
        } else {
          for (var p = 0; p < c.notchCost; p++) pips += '<span class="notch-pip"></span>';
        }

        var cls = 'charm-tile' +
          (isEq ? ' is-equipped' : '') +
          (isTrigger ? ' is-overcharm-trigger' : '') +
          (blocked ? ' is-blocked' : '');

        var artHtml = c.image
          ? '<div class="charm-tile-art"><img src="' + esc(c.image) + '" alt="' + esc(c.name) + '" loading="lazy" onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.hidden=false;"><span class="art-fallback" hidden style="color:var(--accent-soul);">' + charmFallbackSvg(c.charmType) + '</span></div>'
          : '<div class="charm-tile-art" style="color:var(--accent-soul);"><span class="art-fallback">' + charmFallbackSvg(c.charmType) + '</span></div>';

        return (
          '<button type="button" class="' + cls + '" data-charm-id="' + esc(c.id) + '" title="' + esc(c.effect) + '">' +
          artHtml +
          '<div style="width:100%;">' +
          '<div class="charm-tile-name">' + esc(c.name) + '</div>' +
          (c.fragileSubtitle ? '<div class="charm-tile-sub">Fragile variant</div>' : '') +
          '</div>' +
          '<span class="notch-pips" aria-label="' + c.notchCost + ' notches">' + pips + '</span>' +
          '</button>'
        );
      }).join('');

      var synergiesHtml = evaluation.activeSynergies.length
        ? evaluation.activeSynergies.map(function (s) {
            return '<li class="synergy-item"><strong>' + esc(s.name) + ':</strong> ' + esc(s.bonus) + '</li>';
          }).join('')
        : '<li style="font-size:0.82rem;color:var(--text-dim);">No active pair synergies detected yet. Try Quick Slash + Strength, Shaman Stone + Spell Twister, or Grubsong + Weaversong.</li>';

      var strengthsHtml = evaluation.strengths.map(function (st) {
        return '<li style="font-size:0.83rem;color:var(--text-bone);">• ' + esc(st) + '</li>';
      }).join('');

      var weaknessesHtml = evaluation.weaknesses.map(function (wk) {
        var isWarn = wk.indexOf('Overcharmed') === 0 || wk.indexOf('Anti-Synergy') !== -1 || wk.indexOf('Wayward') !== -1;
        return '<li style="font-size:0.83rem;color:' + (isWarn ? '#f6b67d' : 'var(--text-muted)') + ';">• ' + esc(wk) + '</li>';
      }).join('');

      root.querySelector('#bench-rater').innerHTML =
        '<div class="grade-hero">' +
        '<div class="grade-badge grade-' + esc(evaluation.grade) + ' num-tabular">' + esc(evaluation.grade) + '</div>' +
        '<div>' +
        '<div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--text-dim);">Build Archetype</div>' +
        '<h2 style="font-size:1.12rem;">' + esc(evaluation.archetype) + '</h2>' +
        '<div class="font-mono-num" style="font-size:0.8rem;color:var(--accent-soul);">Score: ' + evaluation.score + ' / 100</div>' +
        '</div>' +
        '</div>' +
        '<div class="rater-section">' +
        '<div class="tactic-label">Detected Synergies</div>' +
        '<ul class="synergy-list">' + synergiesHtml + '</ul>' +
        '</div>' +
        '<div class="rater-section">' +
        '<div class="tactic-label">Strengths</div>' +
        '<ul class="diag-list">' + strengthsHtml + '</ul>' +
        '</div>' +
        '<div class="rater-section">' +
        '<div class="tactic-label" style="' + (evaluation.isOvercharmed || evaluation.warnings.length ? 'color:var(--accent-amber);' : '') + '">Weaknesses &amp; Risk</div>' +
        '<ul class="diag-list">' + weaknessesHtml + '</ul>' +
        '</div>';
    },
  };
})(window);
