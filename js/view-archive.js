/* The Hunter's Archive Master-Detail View (Gracebound Featured Initial State & Instant Lore Focus) */
(function (global) {
  'use strict';

  var HKApp = (global.HKApp = global.HKApp || {});
  HKApp.Views = HKApp.Views || {};

  var FEATURED_IDS = [
    'hornet-protector',
    'mantis-lords',
    'soul-master',
    'troupe-master-grimm',
    'nightmare-king-grimm',
    'pure-vessel',
    'shaman-stone',
    'unbreakable-strength',
    'quick-slash',
    'mark-of-pride',
    'spell-twister',
    'grubsong',
    'abyss-shriek',
    'descending-dark',
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getAllItems() {
    var d = global.HK_DATA || {};
    return [].concat(d.bosses || [], d.charms || [], d.skills || []);
  }

  function getFeaturedItems(all) {
    var byId = {};
    for (var i = 0; i < all.length; i++) byId[all[i].id] = all[i];
    var out = [];
    for (var j = 0; j < FEATURED_IDS.length; j++) {
      if (byId[FEATURED_IDS[j]]) out.push(byId[FEATURED_IDS[j]]);
    }
    return out;
  }

  function matchesSearch(item, q) {
    if (!q) return true;
    var hay = [
      item.name,
      item.areaName,
      item.subArea || '',
      item.fragileSubtitle || '',
      item.loreQuote || '',
      item.summary || '',
      item.effect || '',
      item.skillType || '',
      item.tier || '',
      (item.tags || []).join(' '),
    ]
      .join(' ')
      .toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function renderRowCard(item, selectedId) {
    var isSelected = item.id === selectedId;
    var kicker =
      item.category === 'boss'
        ? item.tier + ' Boss'
        : item.category === 'charm'
          ? 'Charm · ' + item.notchCost + ' Notches'
          : item.skillType || 'Ability';

    var rightStat =
      item.category === 'boss'
        ? 'HP ' + item.hp
        : item.category === 'charm'
          ? item.charmType
          : item.soulCost > 0
            ? item.soulCost + ' Soul'
            : '';

    var subLine =
      item.category === 'boss'
        ? item.subArea || item.areaName
        : item.effect || item.summary || '';

    return (
      '<button type="button" class="archive-row-card' + (isSelected ? ' is-selected' : '') + '" data-select-id="' + esc(item.id) + '">' +
      HKApp.renderArt(item, 'sm') +
      '<div class="archive-row-body">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
      '<span class="archive-row-kicker">' + esc(kicker) + '</span>' +
      (rightStat ? '<span class="font-mono-num" style="font-size:0.66rem;color:var(--text-dim);flex-shrink:0;">' + esc(rightStat) + '</span>' : '') +
      '</div>' +
      '<div class="archive-row-title">' + esc(item.name) + '</div>' +
      '<p class="archive-row-desc">' + esc(subLine) + '</p>' +
      '</div>' +
      '</button>'
    );
  }

  function renderDetailCard(item) {
    if (!item) {
      return (
        '<div class="hk-surface" style="text-align:center;padding:36px 20px;">' +
        '<h3 style="font-size:1rem;">Select an Entry to Inspect</h3>' +
        '<p style="margin-top:6px;font-size:0.8rem;color:var(--text-muted);">Choose any boss, charm, spell, or Nail Art from the archive index to view its artwork, lore, stats, and quick actions.</p>' +
        '</div>'
      );
    }

    var isBoss = item.category === 'boss';
    var badgeCls = item.category === 'boss' && (item.tier === 'Godhome' || item.tier === 'Dream') ? 'badge-amber' : 'badge-soul';
    var badgeLabel =
      item.category === 'boss'
        ? item.tier + ' Boss'
        : item.category === 'charm'
          ? 'Charm'
          : item.skillType || 'Ability';

    var showcaseHeader = '';
    if (isBoss) {
      showcaseHeader =
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
        HKApp.renderArt(item, 'banner') +
        '<div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
        '<span class="badge ' + badgeCls + '">' + esc(badgeLabel) + '</span>' +
        '<span style="font-size:0.74rem;color:var(--text-muted);">' + esc(item.subArea || item.areaName) + '</span>' +
        '</div>' +
        '<button type="button" class="btn btn-ghost mobile-only-inline" data-action="back-to-index" style="min-height:28px;padding:3px 9px;font-size:0.72rem;">Browse Index ↓</button>' +
        '</div>' +
        '<h2 style="font-size:1.3rem;margin-top:6px;">' + esc(item.name) + '</h2>' +
        '<div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:6px;font-size:0.8rem;color:var(--text-muted);">' +
        '<span class="font-mono-num" style="color:var(--accent-amber);">HP ' + esc(item.hp) + '</span>' +
        '<span>' + esc(item.optional ? 'Optional Encounter' : 'Core Progression') + '</span>' +
        '</div>' +
        '</div>' +
        '</div>';
    } else {
      var statLine =
        item.category === 'charm'
          ? 'Notch Cost: <strong class="font-mono-num" style="color:var(--accent-soul-bright);">' + esc(item.notchCost) + '</strong> · ' + esc(item.subArea || item.areaName)
          : (item.soulCost > 0 ? 'Soul: <strong class="font-mono-num" style="color:var(--accent-soul-bright);">' + esc(item.soulCost) + '</strong> · ' : '') + esc(item.damage) + ' · ' + esc(item.subArea || item.areaName);

      showcaseHeader =
        '<div style="display:flex;align-items:center;gap:14px;">' +
        HKApp.renderArt(item, 'lg') +
        '<div style="min-width:0;flex:1;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
        '<span class="badge ' + badgeCls + '">' + esc(badgeLabel) + '</span>' +
        (item.charmType ? '<span style="font-size:0.74rem;color:var(--text-muted);text-transform:capitalize;">' + esc(item.charmType) + '</span>' : '') +
        '</div>' +
        '<button type="button" class="btn btn-ghost mobile-only-inline" data-action="back-to-index" style="min-height:28px;padding:3px 9px;font-size:0.72rem;">Browse Index ↓</button>' +
        '</div>' +
        '<h2 style="font-size:1.25rem;margin-top:5px;">' + esc(item.name) + '</h2>' +
        (item.fragileSubtitle ? '<div style="font-size:0.74rem;color:var(--text-dim);margin-top:2px;">' + esc(item.fragileSubtitle) + '</div>' : '') +
        '<div style="font-size:0.8rem;color:var(--text-muted);margin-top:6px;">' + statLine + '</div>' +
        '</div>' +
        '</div>';
    }

    var primaryAction =
      item.category === 'boss'
        ? '<button type="button" class="btn btn-primary" data-action="plan-fight" data-id="' + esc(item.id) + '">Plan Fight</button>'
        : item.category === 'charm'
          ? '<button type="button" class="btn btn-primary" data-action="equip-bench" data-id="' + esc(item.id) + '">Equip on Bench</button>'
          : '<button type="button" class="btn btn-primary" data-action="locate-map" data-id="' + esc(item.id) + '">Locate on Map</button>';

    var secondaryAction =
      item.category === 'skill'
        ? '<button type="button" class="btn btn-ghost" data-action="open-bench">Open Charm Bench</button>'
        : '<button type="button" class="btn btn-ghost" data-action="locate-map" data-id="' + esc(item.id) + '">Locate on Map</button>';

    var extraSection = '';
    if (isBoss && item.attacks && item.attacks.length) {
      extraSection =
        '<div class="detail-section">' +
        '<div class="section-micro-label">Notable Attacks</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
        item.attacks.map(function (atk) {
          return '<span class="badge">' + esc(atk) + '</span>';
        }).join('') +
        '</div>' +
        '</div>';
    } else if (item.category === 'charm' && item.location) {
      extraSection =
        '<div class="detail-section">' +
        '<div class="section-micro-label">Acquisition</div>' +
        '<p style="font-size:0.84rem;color:var(--text-muted);">' + esc(item.location) + '</p>' +
        '</div>';
    } else if (item.category === 'skill' && item.acquisition) {
      extraSection =
        '<div class="detail-section">' +
        '<div class="section-micro-label">Acquisition</div>' +
        '<p style="font-size:0.84rem;color:var(--text-muted);">' + esc(item.acquisition) + '</p>' +
        '</div>';
    }

    return (
      '<article class="detail-card">' +
      '<div class="detail-showcase">' +
      showcaseHeader +
      '<div class="detail-actions-grid">' + primaryAction + secondaryAction + '</div>' +
      '</div>' +
      '<div class="detail-sections">' +
      '<div class="detail-section">' +
      '<div class="section-micro-label">Lore &amp; Journal Record</div>' +
      '<blockquote class="lore-quote">“' + esc(item.loreQuote) + '”' +
      '<cite class="lore-cite">— ' + esc(item.loreSource) + '</cite></blockquote>' +
      '</div>' +
      '<div class="detail-section">' +
      '<div class="section-micro-label">Summary &amp; Effect</div>' +
      '<p style="font-size:0.86rem;color:var(--text-bone);line-height:1.55;">' + esc(item.summary || item.effect) + '</p>' +
      '</div>' +
      extraSection +
      '</div>' +
      '</article>'
    );
  }

  HKApp.Views.Archive = {
    mount: function (root) {
      var areas = (global.HK_DATA && global.HK_DATA.areas) || [];
      var areaOptions = [{ value: 'all', label: 'All Hallownest Areas' }].concat(
        areas.map(function (a) { return { value: a.id, label: a.name }; })
      );

      var quickTerms = ['Hornet', 'Shaman Stone', 'Pure Vessel', 'Quick Slash', 'Grimm', 'Abyss Shriek'];

      root.innerHTML =
        '<section style="display:flex;flex-direction:column;gap:18px;">' +
        '<div class="hk-surface">' +
        '<div class="control-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px;">' +
        '<div>' +
        '<h1 class="control-title">Hallownest Codex &amp; Hunter\'s Archive</h1>' +
        '<p class="control-sub">Explore featured entries or search all bosses, charms, spells, and Nail Arts across Hallownest.</p>' +
        '</div>' +
        '<div id="archive-result-count" class="font-mono-num" style="font-size:0.78rem;color:var(--text-dim);"></div>' +
        '</div>' +
        '<div class="control-bar">' +
        '<div class="search-box">' +
        '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
        '<input id="archive-search" class="search-input" type="search" placeholder="Search bosses, charms, spells, or lore (e.g., Shaman Stone, Pure Vessel)..." aria-label="Search Hunter\'s Archive">' +
        '</div>' +
        '<div class="filter-select-wrap" id="archive-area-host"></div>' +
        '<button type="button" id="archive-reset" class="btn btn-ghost" hidden>Reset</button>' +
        '</div>' +
        '<div class="filter-footer">' +
        '<div id="archive-pills" class="pill-row" role="tablist" aria-label="Archive categories"></div>' +
        '<div id="archive-quick-try" class="quick-try-row">' +
        '<span>Quick try:</span>' +
        quickTerms.map(function (t) {
          return '<button type="button" class="quick-chip" data-quick="' + esc(t) + '">' + esc(t) + '</button>';
        }).join('') +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="split-archive">' +
        '<div id="archive-list-col" class="archive-list-col"></div>' +
        '<div id="archive-detail-col" class="archive-detail-sticky"></div>' +
        '</div>' +
        '</section>';

      var areaHost = root.querySelector('#archive-area-host');
      HKApp.CustomSelect.mount(areaHost, {
        id: 'archive-area-btn',
        ariaLabel: 'Filter by Hallownest area',
        onChange: function (val) {
          HKApp.State.setArchiveFilter({ area: val });
        },
      });
      root._areaOptions = areaOptions;

      var searchEl = root.querySelector('#archive-search');
      var resetEl = root.querySelector('#archive-reset');
      var pillsEl = root.querySelector('#archive-pills');
      var quickEl = root.querySelector('#archive-quick-try');
      var listCol = root.querySelector('#archive-list-col');
      var detailCol = root.querySelector('#archive-detail-col');

      searchEl.addEventListener('input', function (e) {
        HKApp.State.setArchiveFilter({ query: e.target.value });
      });

      resetEl.addEventListener('click', function () {
        HKApp.State.setArchiveFilter({ query: '', area: 'all', category: 'all', showAll: false });
      });

      pillsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cat]');
        if (!btn) return;
        HKApp.State.setArchiveFilter({ category: btn.getAttribute('data-cat') });
      });

      quickEl.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-quick]');
        if (!chip) return;
        HKApp.State.setArchiveFilter({ query: chip.getAttribute('data-quick'), category: 'all', area: 'all' });
      });

      listCol.addEventListener('click', function (e) {
        var browseBtn = e.target.closest('[data-action="browse-all"]');
        if (browseBtn) {
          HKApp.State.setArchiveFilter({ showAll: true });
          return;
        }
        var card = e.target.closest('[data-select-id]');
        if (!card) return;
        HKApp.State.selectArchiveItem(card.getAttribute('data-select-id'));
      });

      detailCol.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-action]');
        if (!btn) return;
        var action = btn.getAttribute('data-action');
        var id = btn.getAttribute('data-id');
        if (action === 'plan-fight') HKApp.State.planFight(id);
        else if (action === 'equip-bench') HKApp.State.equipOnBench(id);
        else if (action === 'locate-map') HKApp.State.locateOnMap(id);
        else if (action === 'open-bench') HKApp.State.setMode('bench');
        else if (action === 'back-to-index') {
          if (listCol && typeof listCol.scrollIntoView === 'function') {
            listCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    },

    render: function (root, state) {
      var arc = state.archive;
      var q = arc.query.trim().toLowerCase();
      var searchEl = root.querySelector('#archive-search');
      var resetEl = root.querySelector('#archive-reset');
      var areaHost = root.querySelector('#archive-area-host');

      if (global.document.activeElement !== searchEl && searchEl.value !== arc.query) {
        searchEl.value = arc.query;
      }
      HKApp.CustomSelect.render(areaHost, root._areaOptions || [], arc.area);

      var isDefaultBrowse = !q && arc.area === 'all' && arc.category === 'all' && !arc.showAll;
      resetEl.hidden = isDefaultBrowse;

      var all = getAllItems();
      var baseFiltered = all.filter(function (item) {
        if (arc.area !== 'all' && item.areaId !== arc.area) return false;
        return matchesSearch(item, q);
      });

      var counts = { all: baseFiltered.length, boss: 0, charm: 0, skill: 0 };
      for (var i = 0; i < baseFiltered.length; i++) {
        counts[baseFiltered[i].category] = (counts[baseFiltered[i].category] || 0) + 1;
      }

      var cats = [
        { id: 'all', label: 'All' },
        { id: 'boss', label: 'Bosses' },
        { id: 'charm', label: 'Charms' },
        { id: 'skill', label: 'Spells & Nail Arts' },
      ];
      root.querySelector('#archive-pills').innerHTML = cats.map(function (c) {
        var active = arc.category === c.id ? ' is-active' : '';
        return (
          '<button type="button" class="filter-pill' + active + '" data-cat="' + c.id + '">' +
          esc(c.label) + ' <span class="pill-count">' + counts[c.id] + '</span></button>'
        );
      }).join('');

      var visible = isDefaultBrowse
        ? getFeaturedItems(all)
        : baseFiltered.filter(function (item) {
            return arc.category === 'all' || item.category === arc.category;
          });

      root.querySelector('#archive-result-count').textContent = isDefaultBrowse
        ? 'Featured ' + visible.length + ' of ' + all.length + ' entries'
        : visible.length + ' entries';

      var selectedItem =
        all.find(function (item) { return item.id === arc.selectedId; }) ||
        visible[0] ||
        null;

      // Ensure selectedItem is visible in current filtered set when filtering
      if (!isDefaultBrowse && visible.length > 0 && !visible.some(function (it) { return it.id === (selectedItem && selectedItem.id); })) {
        selectedItem = visible[0];
      }

      var activeId = selectedItem ? selectedItem.id : null;

      var listCol = root.querySelector('#archive-list-col');
      if (visible.length === 0) {
        listCol.innerHTML =
          '<div class="hk-surface" style="text-align:center;padding:36px 20px;">' +
          '<h3 style="font-size:1rem;">No Matching Entries Found</h3>' +
          '<p style="margin-top:6px;font-size:0.82rem;color:var(--text-muted);">Try a shorter keyword or reset your filters.</p>' +
          '</div>';
      } else {
        var browseMoreHtml = isDefaultBrowse
          ? '<div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-top:12px;border-top:1px solid var(--border-hairline);">' +
            '<span style="font-size:0.78rem;color:var(--text-muted);">Showing curated Hallownest highlights. Search, filter, or expand the full codex.</span>' +
            '<button type="button" class="btn btn-primary" data-action="browse-all">Browse All ' + all.length + ' Entries</button>' +
            '</div>'
          : '';

        listCol.innerHTML =
          '<div class="archive-list-grid">' +
          visible.map(function (item) { return renderRowCard(item, activeId); }).join('') +
          '</div>' +
          browseMoreHtml;
      }

      var detailCol = root.querySelector('#archive-detail-col');
      detailCol.innerHTML = renderDetailCard(selectedItem);

      if (arc.pendingFocus) {
        HKApp.State.clearArchivePendingFocus();
        if (global.innerWidth < 1024 && !(global.innerHeight <= 500 && global.innerWidth > global.innerHeight)) {
          global.setTimeout(function () {
            if (detailCol && typeof detailCol.scrollIntoView === 'function') {
              detailCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 40);
        } else if (typeof global.scrollTo === 'function') {
          try { global.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { global.scrollTo(0, 0); }
        }
      }
    },
  };
})(window);
