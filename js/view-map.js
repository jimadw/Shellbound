/* Real Image Hallownest Percentage Map View (Zoom, Touch Pan & Custom Region Dropdown) */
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

  HKApp.Views.Map = {
    mount: function (root) {
      var regions = (global.APP_DATA && global.APP_DATA.mapRegions) || [];
      var regionOptions = regions.map(function (r) {
        return { value: r.id, label: r.name };
      });
      root._regionOptions = regionOptions;

      root.innerHTML =
        '<section style="display:flex;flex-direction:column;gap:18px;">' +
        '<div class="hk-surface">' +
        '<h1 class="control-title">Hallownest Tactical Cartography</h1>' +
        '<p class="control-sub">Percentage-positioned Boss, Charm, and Spell markers overlaid on the official map of Hallownest. Zoom or pan on mobile, hover for names, and click any pin for actions.</p>' +
        '</div>' +
        '<div class="split-map">' +
        '<div class="map-card" id="map-card">' +
        '<div class="map-card-header">' +
        '<div style="min-width:0;">' +
        '<h2 style="font-size:1rem;">Map of Hallownest</h2>' +
        '<p style="font-size:0.74rem;color:var(--text-muted);margin-top:2px;">Pinch/scroll or use zoom controls to inspect dense regions.</p>' +
        '</div>' +
        '<div class="map-legend">' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-boss"></span>Boss</span>' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-charm"></span>Charm</span>' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-skill"></span>Spell / Art</span>' +
        '</div>' +
        '</div>' +
        '<div class="map-toolbar">' +
        '<span style="font-size:0.74rem;color:var(--text-dim);">Drag or swipe inside map to pan</span>' +
        '<div class="map-zoom-controls" aria-label="Map zoom controls">' +
        '<button type="button" class="map-zoom-btn" id="map-zoom-out" aria-label="Zoom out">−</button>' +
        '<span class="map-zoom-readout" id="map-zoom-readout">1.0×</span>' +
        '<button type="button" class="map-zoom-btn" id="map-zoom-in" aria-label="Zoom in">+</button>' +
        '<button type="button" class="map-zoom-btn" id="map-zoom-reset">Reset</button>' +
        '</div>' +
        '</div>' +
        '<div class="map-scroll-frame" id="map-scroll-frame">' +
        '<div class="map-viewport" id="map-viewport">' +
        '<img class="map-img" id="map-img" src="./assets/hallownest-map.jpg" alt="Map of Hallownest" draggable="false">' +
        '<span class="map-godhome-tag">Godhome &amp; Dream Realm</span>' +
        '<div id="map-pins-host"></div>' +
        '</div>' +
        '</div>' +
        '<div id="map-detail-footer" class="map-detail-footer" hidden></div>' +
        '</div>' +
        '<aside class="map-sidebar" id="map-sidebar" aria-label="Map layers and region index">' +
        '<div class="tactic-label">Pin Layers</div>' +
        '<div id="map-layers-host" class="layer-toggles"></div>' +
        '<div class="rater-section" style="border-bottom:none;">' +
        '<div class="tactic-label">Region Directory</div>' +
        '<div id="map-region-select-host" style="margin-bottom:10px;"></div>' +
        '<div id="map-region-pins" class="boss-list" style="max-height:310px;margin-top:0;"></div>' +
        '</div>' +
        '</aside>' +
        '</div>' +
        '</section>';

      HKApp.CustomSelect.mount(root.querySelector('#map-region-select-host'), {
        id: 'map-region-btn',
        ariaLabel: 'Select Hallownest region',
        onChange: function (val) {
          HKApp.State.selectMapRegion(val);
        },
      });

      var cardEl = root.querySelector('#map-card');
      var layersHost = root.querySelector('#map-layers-host');
      var regionPinsHost = root.querySelector('#map-region-pins');

      root.querySelector('#map-zoom-in').addEventListener('click', function () {
        HKApp.State.setMapZoom(HKApp.State.get().map.zoom + 0.3);
      });
      root.querySelector('#map-zoom-out').addEventListener('click', function () {
        HKApp.State.setMapZoom(HKApp.State.get().map.zoom - 0.3);
      });
      root.querySelector('#map-zoom-reset').addEventListener('click', function () {
        HKApp.State.setMapZoom(1);
      });

      cardEl.addEventListener('click', function (e) {
        var pinBtn = e.target.closest('[data-pin-id]');
        if (pinBtn) {
          HKApp.State.selectMapPin(pinBtn.getAttribute('data-pin-id'), false);
          return;
        }
        var actBtn = e.target.closest('[data-action]');
        if (!actBtn) return;
        var action = actBtn.getAttribute('data-action');
        var id = actBtn.getAttribute('data-id');
        var kind = actBtn.getAttribute('data-kind');
        if (action === 'close-tip') HKApp.State.selectMapPin(null);
        else if (action === 'plan-fight') HKApp.State.planFight(id);
        else if (action === 'equip-bench') HKApp.State.equipOnBench(id);
        else if (action === 'view-lore') HKApp.State.viewLore(id, kind);
      });

      layersHost.addEventListener('click', function (e) {
        var layerBtn = e.target.closest('[data-layer]');
        if (layerBtn) {
          HKApp.State.toggleMapLayer(layerBtn.getAttribute('data-layer'));
        }
      });

      regionPinsHost.addEventListener('click', function (e) {
        var itemBtn = e.target.closest('[data-select-pin]');
        if (itemBtn) {
          HKApp.State.selectMapPin(itemBtn.getAttribute('data-select-pin'), true);
        }
      });
    },

    render: function (root, state) {
      var mapState = state.map;
      var regions = (global.APP_DATA && global.APP_DATA.mapRegions) || [];
      var allPins = (global.APP_DATA && global.APP_DATA.mapPins) || [];

      var visiblePins = allPins.filter(function (p) {
        return Boolean(mapState.layers[p.kind]);
      });

      // Zoom state
      var viewportEl = root.querySelector('#map-viewport');
      viewportEl.style.setProperty('--map-zoom', String(mapState.zoom));
      root.querySelector('#map-zoom-readout').textContent = mapState.zoom.toFixed(1) + '×';
      root.querySelector('#map-zoom-out').disabled = mapState.zoom <= 1;
      root.querySelector('#map-zoom-in').disabled = mapState.zoom >= 2.2;

      var pinsHost = root.querySelector('#map-pins-host');
      pinsHost.innerHTML = visiblePins.map(function (p) {
        var isSel = p.id === mapState.activePinId;
        var labelCls = 'map-pin-label' +
          (p.y < 14 ? ' is-top-edge' : '') +
          (p.x < 18 ? ' is-left-edge' : p.x > 82 ? ' is-right-edge' : '');

        return (
          '<div class="map-pin-wrap' + (isSel ? ' is-selected' : '') + '" style="left:' + p.x + '%;top:' + p.y + '%;">' +
          (isSel ? '<span class="pin-pulse" aria-hidden="true"></span>' : '') +
          '<button type="button" class="map-pin-btn kind-' + esc(p.kind) + '" data-pin-id="' + esc(p.id) + '" aria-label="' + esc(p.name) + ' (' + esc(p.kind) + ')"></button>' +
          '<span class="' + labelCls + '">' + esc(p.name) + '</span>' +
          '</div>'
        );
      }).join('');

      var activePin = visiblePins.find(function (p) { return p.id === mapState.activePinId; });

      // Pan scroll container smoothly to active pin if requested
      if (mapState.pendingCenter && activePin) {
        HKApp.State.clearMapPendingCenter();
        var frame = root.querySelector('#map-scroll-frame');
        global.setTimeout(function () {
          if (!frame || !viewportEl) return;
          var targetX = (activePin.x / 100) * viewportEl.offsetWidth - frame.clientWidth / 2;
          var targetY = (activePin.y / 100) * viewportEl.offsetHeight - frame.clientHeight / 2;
          if (typeof frame.scrollTo === 'function') {
            frame.scrollTo({ left: Math.max(0, targetX), top: Math.max(0, targetY), behavior: 'smooth' });
          } else {
            frame.scrollLeft = Math.max(0, targetX);
            frame.scrollTop = Math.max(0, targetY);
          }
        }, 40);
      }

      // Editorial Pin Detail Footer
      var footerEl = root.querySelector('#map-detail-footer');
      if (!activePin) {
        footerEl.hidden = true;
        footerEl.innerHTML = '';
      } else {
        var regionObj = regions.find(function (r) { return r.id === activePin.regionId; });
        var statLine = activePin.kind === 'boss'
          ? 'HP ' + activePin.hp + ' · ' + activePin.tier + ' Boss'
          : activePin.kind === 'charm'
            ? activePin.notchCost + ' Notches · Charm'
            : (activePin.soulCost > 0 ? activePin.soulCost + ' Soul · ' : '') + activePin.tier;

        var quickBtn = activePin.kind === 'boss'
          ? '<button type="button" class="btn btn-primary" data-action="plan-fight" data-id="' + esc(activePin.id) + '">Plan Fight</button>'
          : activePin.kind === 'charm'
            ? '<button type="button" class="btn btn-primary" data-action="equip-bench" data-id="' + esc(activePin.id) + '">Equip on Bench</button>'
            : '';

        footerEl.innerHTML =
          '<div class="map-detail-row">' +
          '<div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1 1 240px;">' +
          HKApp.renderArt(activePin, 'sm') +
          '<div style="min-width:0;">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
          '<h3 style="font-size:1.05rem;">' + esc(activePin.name) + '</h3>' +
          '<span class="badge ' + (activePin.kind === 'boss' ? 'badge-amber' : 'badge-soul') + '">' + esc(activePin.kind) + '</span>' +
          '</div>' +
          '<div style="font-size:0.78rem;color:var(--accent-soul);margin-top:2px;">' + esc(activePin.subArea || (regionObj && regionObj.name) || '') + '</div>' +
          '<div class="font-mono-num" style="font-size:0.75rem;color:var(--text-muted);margin-top:2px;">' + esc(statLine) + ' · (' + activePin.x + '%, ' + activePin.y + '%)</div>' +
          '</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">' +
          quickBtn +
          '<button type="button" class="btn btn-ghost" data-action="view-lore" data-id="' + esc(activePin.id) + '" data-kind="' + esc(activePin.kind) + '">View Lore</button>' +
          '<button type="button" class="btn btn-ghost" data-action="close-tip" aria-label="Dismiss pin" style="padding:7px 10px;">×</button>' +
          '</div>' +
          '</div>';
        footerEl.hidden = false;
      }

      // Sidebar
      var counts = { boss: 0, charm: 0, skill: 0 };
      for (var i = 0; i < allPins.length; i++) counts[allPins[i].kind]++;

      root.querySelector('#map-layers-host').innerHTML =
        '<button type="button" class="layer-toggle-btn' + (mapState.layers.boss ? ' is-on' : '') + '" data-layer="boss">' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-boss"></span>Bosses</span>' +
        '<span class="font-mono-num">' + counts.boss + '</span></button>' +
        '<button type="button" class="layer-toggle-btn' + (mapState.layers.charm ? ' is-on' : '') + '" data-layer="charm">' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-charm"></span>Charms</span>' +
        '<span class="font-mono-num">' + counts.charm + '</span></button>' +
        '<button type="button" class="layer-toggle-btn' + (mapState.layers.skill ? ' is-on' : '') + '" data-layer="skill">' +
        '<span style="display:inline-flex;align-items:center;"><span class="legend-dot legend-skill"></span>Spells &amp; Upgrades</span>' +
        '<span class="font-mono-num">' + counts.skill + '</span></button>';

      var activeRegion = regions.find(function (r) { return r.id === mapState.activeRegionId; }) || regions[4];
      HKApp.CustomSelect.render(root.querySelector('#map-region-select-host'), root._regionOptions || [], activeRegion.id);

      var regionPins = visiblePins.filter(function (p) { return p.regionId === activeRegion.id; });
      root.querySelector('#map-region-pins').innerHTML = regionPins.length
        ? regionPins.map(function (p) {
            var isSel = p.id === mapState.activePinId;
            return (
              '<button type="button" class="boss-option' + (isSel ? ' is-active' : '') + '" data-select-pin="' + esc(p.id) + '">' +
              '<span style="min-width:0;flex:1;"><span class="boss-option-name">' + esc(p.name) + '</span>' +
              '<span class="boss-option-area">' + esc(p.kind === 'skill' ? p.tier : p.kind) + '</span></span>' +
              '<span class="legend-dot legend-' + esc(p.kind) + '" style="margin-right:0;"></span>' +
              '</button>'
            );
          }).join('')
        : '<p style="font-size:0.8rem;color:var(--text-dim);padding:8px 0;">No pins visible in this region.</p>';
    },
  };
})(window);
