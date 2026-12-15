/* Central Reactive Store, Shared Artwork & CustomSelect Helpers (window.HKApp.State) */
(function (global) {
  'use strict';

  var HKApp = (global.HKApp = global.HKApp || {});
  var STORAGE_KEY = 'shellbound_state_v1';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fallbackSvg(kind) {
    if (kind === 'boss') {
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e88b3a" stroke-width="1.6"><path d="M12 3c-4 0-7 3-7 7v4l2 2v3h10v-3l2-2v-4c0-4-3-7-7-7z"/><circle cx="9.5" cy="11" r="1.2" fill="#e88b3a"/><circle cx="14.5" cy="11" r="1.2" fill="#e88b3a"/></svg>';
    }
    if (kind === 'charm') {
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#88d4f7" stroke-width="1.6"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/></svg>';
    }
    return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e8e6e1" stroke-width="1.6"><polygon points="12 3 19 10 12 21 5 10"/></svg>';
  }

  // Render ONLY the local <img>; show fallback SVG strictly if image fails to load
  HKApp.renderArt = function (item, size) {
    if (!item) return '';
    var kind = item.category || item.kind || 'charm';
    var isBoss = kind === 'boss';
    var sizeCls = 'entity-art-' + (size || 'sm') + (isBoss && size === 'sm' ? ' is-boss' : '');
    var imgHtml = item.image
      ? '<img src="' + esc(item.image) + '" alt="' + esc(item.name) + '" loading="lazy" onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.hidden=false;">' +
        '<span class="art-fallback" hidden>' + fallbackSvg(kind) + '</span>'
      : '<span class="art-fallback">' + fallbackSvg(kind) + '</span>';

    return (
      '<div class="entity-art ' + sizeCls + '">' +
      '<div class="entity-art-halo" aria-hidden="true"></div>' +
      imgHtml +
      '</div>'
    );
  };

  // Reusable Accessible Custom Dark Select (replaces native OS <select> popup)
  HKApp.CustomSelect = {
    mount: function (host, cfg) {
      host.innerHTML =
        '<div class="hk-select-wrap">' +
        '<button type="button" class="hk-select-btn" id="' + esc(cfg.id) + '" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-label="' + esc(cfg.ariaLabel) + '">' +
        '<span class="hk-select-value"></span>' +
        '<svg class="hk-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>' +
        '</button>' +
        '<div class="hk-select-menu" role="listbox" hidden></div>' +
        '</div>';

      var wrap = host.querySelector('.hk-select-wrap');
      var btn = host.querySelector('.hk-select-btn');
      var menu = host.querySelector('.hk-select-menu');

      function close() {
        menu.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
      }

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var next = menu.hidden;
        // Close any other open custom selects
        var others = global.document.querySelectorAll('.hk-select-menu');
        for (var i = 0; i < others.length; i++) {
          if (others[i] !== menu) {
            others[i].hidden = true;
            var ob = others[i].previousElementSibling;
            if (ob) ob.setAttribute('aria-expanded', 'false');
          }
        }
        menu.hidden = !next;
        btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      });

      menu.addEventListener('click', function (e) {
        var opt = e.target.closest('[data-value]');
        if (!opt) return;
        close();
        cfg.onChange(opt.getAttribute('data-value'));
      });

      global.document.addEventListener('click', function (e) {
        if (!menu.hidden && !wrap.contains(e.target)) close();
      });

      global.document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !menu.hidden) {
          close();
          btn.focus();
        }
      });
    },

    render: function (host, options, currentValue) {
      var valSpan = host.querySelector('.hk-select-value');
      var menu = host.querySelector('.hk-select-menu');
      if (!valSpan || !menu) return;

      var activeOpt = options.find(function (o) { return o.value === currentValue; }) || options[0];
      valSpan.textContent = activeOpt ? activeOpt.label : '';

      menu.innerHTML = options.map(function (o) {
        var sel = o.value === currentValue;
        return (
          '<button type="button" class="hk-select-option' + (sel ? ' is-selected' : '') + '" role="option" aria-selected="' + (sel ? 'true' : 'false') + '" data-value="' + esc(o.value) + '">' +
          '<span>' + esc(o.label) + '</span>' +
          (sel ? '<span style="font-size:0.7rem;color:var(--accent-soul);">✓</span>' : '') +
          '</button>'
        );
      }).join('');
    },
  };

  function safeReadStorage() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function safeWriteStorage(payload) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      }
    } catch (e) {
      // Ignore storage errors under restricted file:// contexts
    }
  }

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function scrollTopSmooth() {
    if (typeof global.scrollTo === 'function') {
      try {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        global.scrollTo(0, 0);
      }
    }
  }

  var saved = safeReadStorage() || {};
  var initialBoss = 'hornet-protector';
  if (global.HK_DATA && global.HK_DATA.bosses) {
    var hasHornet = global.HK_DATA.bosses.some(function (b) { return b.id === initialBoss; });
    if (!hasHornet && global.HK_DATA.bosses[0]) initialBoss = global.HK_DATA.bosses[0].id;
  }

  var state = {
    activeMode: 'archive',
    toast: null,
    archive: {
      query: '',
      category: 'all',
      area: 'all',
      showAll: false,
      selectedId: initialBoss,
      pendingFocus: false,
    },
    tactician: {
      bossId: initialBoss,
      stage: saved.stage && (saved.stage === 'early' || saved.stage === 'mid' || saved.stage === 'late') ? saved.stage : 'mid',
      searchQuery: '',
    },
    bench: {
      notchCap: typeof saved.notchCap === 'number' ? clamp(Math.round(saved.notchCap), 3, 11) : 8,
      equippedIds: Array.isArray(saved.equippedIds) ? saved.equippedIds.slice() : ['unbreakable-strength', 'shaman-stone', 'spell-twister'],
      searchQuery: '',
      filterType: 'all',
      statusNote: null,
    },
    map: {
      layers: { boss: true, charm: true, skill: true },
      activeRegionId: 'greenpath',
      activePinId: initialBoss,
      zoom: 1,
      pendingCenter: false,
    },
  };

  var listeners = [];
  var toastTimer = null;

  function persist() {
    safeWriteStorage({
      stage: state.tactician.stage,
      notchCap: state.bench.notchCap,
      equippedIds: state.bench.equippedIds,
    });
  }

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      listeners[i](state);
    }
  }

  function showToast(message, isAmber) {
    state.toast = { message: message, isAmber: Boolean(isAmber) };
    if (toastTimer) global.clearTimeout(toastTimer);
    toastTimer = global.setTimeout(function () {
      state.toast = null;
      notify();
    }, 3400);
    notify();
  }

  function syncMapToEntity(entityId, openLayer) {
    var pins = (global.APP_DATA && global.APP_DATA.mapPins) || [];
    for (var i = 0; i < pins.length; i++) {
      if (pins[i].id === entityId) {
        if (openLayer) {
          state.map.layers[pins[i].kind] = true;
        }
        state.map.activePinId = pins[i].id;
        state.map.activeRegionId = pins[i].regionId;
        return pins[i];
      }
    }
    return null;
  }

  HKApp.State = {
    get: function () {
      return state;
    },
    subscribe: function (fn) {
      listeners.push(fn);
    },
    showToast: showToast,

    setMode: function (mode, opts) {
      if (mode !== 'archive' && mode !== 'tactician' && mode !== 'bench' && mode !== 'map') return;
      state.activeMode = mode;
      if (!opts || opts.scroll !== false) scrollTopSmooth();
      notify();
    },

    setArchiveFilter: function (patch) {
      if (typeof patch.query === 'string') state.archive.query = patch.query;
      if (typeof patch.category === 'string') state.archive.category = patch.category;
      if (typeof patch.area === 'string') state.archive.area = patch.area;
      if (typeof patch.showAll === 'boolean') state.archive.showAll = patch.showAll;
      if ('selectedId' in patch) state.archive.selectedId = patch.selectedId;
      notify();
    },

    selectArchiveItem: function (itemId) {
      state.archive.selectedId = itemId;
      state.archive.pendingFocus = true;
      notify();
    },

    clearArchivePendingFocus: function () {
      state.archive.pendingFocus = false;
    },

    setTacticianBoss: function (bossId) {
      state.tactician.bossId = bossId;
      syncMapToEntity(bossId, false);
      notify();
    },

    setTacticianSearch: function (query) {
      state.tactician.searchQuery = query;
      notify();
    },

    setTacticianStage: function (stage) {
      if (stage !== 'early' && stage !== 'mid' && stage !== 'late') return;
      state.tactician.stage = stage;
      persist();
      notify();
    },

    setBenchNotchCap: function (nextCap) {
      var clamped = clamp(Math.round(Number(nextCap) || 3), 3, 11);
      state.bench.notchCap = clamped;
      state.bench.statusNote = null;
      persist();
      notify();
    },

    setBenchFilter: function (patch) {
      if (typeof patch.searchQuery === 'string') state.bench.searchQuery = patch.searchQuery;
      if (typeof patch.filterType === 'string') state.bench.filterType = patch.filterType;
      notify();
    },

    toggleBenchCharm: function (charmId) {
      if (!HKApp.BenchEngine) return;
      var res = HKApp.BenchEngine.applyToggle(charmId, state.bench.equippedIds, state.bench.notchCap);
      if (!res.ok) {
        showToast(res.reason, true);
        return;
      }
      state.bench.equippedIds = res.equippedIds;
      state.bench.statusNote = res.note || null;
      persist();
      if (res.isOvercharmed && res.action === 'overcharm') {
        showToast('OVERCHARMED! You will take 2× damage from all hits.', true);
      } else if (res.note) {
        showToast(res.note, false);
      }
      notify();
    },

    clearBench: function () {
      state.bench.equippedIds = [];
      state.bench.statusNote = null;
      persist();
      notify();
    },

    planFight: function (bossId) {
      state.tactician.bossId = bossId;
      state.tactician.searchQuery = '';
      state.activeMode = 'tactician';
      syncMapToEntity(bossId, false);
      scrollTopSmooth();
      notify();
    },

    equipOnBench: function (charmId) {
      if (!HKApp.BenchEngine) return;
      var already = state.bench.equippedIds.indexOf(charmId) !== -1;
      if (!already) {
        var res = HKApp.BenchEngine.applyToggle(charmId, state.bench.equippedIds, state.bench.notchCap);
        if (!res.ok) {
          state.activeMode = 'bench';
          scrollTopSmooth();
          showToast(res.reason, true);
          notify();
          return;
        }
        state.bench.equippedIds = res.equippedIds;
        state.bench.statusNote = res.note || null;
        persist();
        state.activeMode = 'bench';
        scrollTopSmooth();
        if (res.isOvercharmed && res.action === 'overcharm') {
          showToast('Equipped — OVERCHARMED (2× Damage Taken)!', true);
        } else {
          var c = HKApp.BenchEngine.getCharm(charmId);
          showToast('Equipped ' + (c ? c.name : charmId) + ' on the Charm Bench.', false);
        }
        notify();
        return;
      }
      state.activeMode = 'bench';
      scrollTopSmooth();
      showToast('Already equipped on your Charm Bench.', false);
      notify();
    },

    loadBuildOnBench: function (charmIds, stageBudget, bossName, stageLabel) {
      var validMap = HKApp.BenchEngine ? HKApp.BenchEngine.getCharmMap() : {};
      var cleanIds = (charmIds || []).filter(function (id) { return Boolean(validMap[id]); });
      var prevCap = state.bench.notchCap;
      var targetCap = clamp(stageBudget, 3, 11);

      state.bench.notchCap = targetCap;
      state.bench.equippedIds = cleanIds;
      state.bench.statusNote =
        'Loaded ' +
        stageLabel +
        ' loadout for ' +
        bossName +
        (prevCap !== targetCap
          ? ' (Notch cap adjusted from ' + prevCap + ' to ' + targetCap + ').'
          : ' (' + targetCap + ' Notch budget).');
      state.activeMode = 'bench';
      persist();
      scrollTopSmooth();
      showToast('Loadout equipped for ' + bossName + '.', false);
      notify();
    },

    locateOnMap: function (entityId) {
      var pin = syncMapToEntity(entityId, true);
      state.activeMode = 'map';
      state.map.pendingCenter = true;
      scrollTopSmooth();
      if (!pin) {
        showToast('Pin coordinates unavailable for this entry.', true);
      }
      notify();
    },

    viewLore: function (entityId, kind) {
      var cat = kind === 'boss' || kind === 'charm' || kind === 'skill' ? kind : 'all';
      state.archive.category = cat;
      state.archive.area = 'all';
      state.archive.query = '';
      state.archive.showAll = true;
      state.archive.selectedId = entityId;
      state.archive.pendingFocus = true;
      state.activeMode = 'archive';
      notify();
    },

    toggleMapLayer: function (kind) {
      if (kind !== 'boss' && kind !== 'charm' && kind !== 'skill') return;
      state.map.layers[kind] = !state.map.layers[kind];
      notify();
    },

    selectMapPin: function (pinId, center) {
      if (!pinId) {
        state.map.activePinId = null;
        notify();
        return;
      }
      syncMapToEntity(pinId, true);
      if (center) state.map.pendingCenter = true;
      notify();
    },

    selectMapRegion: function (regionId) {
      state.map.activeRegionId = regionId;
      notify();
    },

    setMapZoom: function (nextZoom) {
      var clamped = Math.round(clamp(nextZoom, 1, 2.2) * 10) / 10;
      state.map.zoom = clamped;
      notify();
    },

    clearMapPendingCenter: function () {
      state.map.pendingCenter = false;
    },
  };
})(window);
