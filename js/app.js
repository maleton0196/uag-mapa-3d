import {
  CATS,
  CAT_ORDER,
  PRESETS,
  ASPIRANTE_TOUR,
  BUILDING_DETAILS,
  CLASSROOM_INDEX,
  DATA,
  normText,
  resolveClassroomQuery,
  gpsToCampusXZ,
  haversineMeters
} from '../data/campus-data.js';
import { CampusMap3D } from './map3d.js';

const poiById = new Map(DATA.pois.map(p => [p.id, p]));
const nodeMap = new Map(DATA.nodes.map(n => [n.id, n]));

// Grafo A* peatonal
const adj = new Map();
DATA.nodes.forEach(n => adj.set(n.id, []));
DATA.edges.forEach(e => {
  const a = nodeMap.get(e.from);
  const b = nodeMap.get(e.to);
  if (!a || !b) return;
  const d = Math.hypot(a.x - b.x, a.z - b.z);
  adj.get(e.from).push({ to: e.to, d });
  adj.get(e.to).push({ to: e.from, d });
});

function nearestNode(x, z) {
  let best = DATA.nodes[0];
  let bd = Infinity;
  for (const n of DATA.nodes) {
    const d = Math.hypot(n.x - x, n.z - z);
    if (d < bd) {
      bd = d;
      best = n;
    }
  }
  return best;
}

function shortestPath(sId, gId) {
  if (sId === gId) return [nodeMap.get(sId)];
  const dist = new Map();
  const prev = new Map();
  const unv = new Set(nodeMap.keys());
  for (const id of unv) {
    dist.set(id, Infinity);
    prev.set(id, null);
  }
  dist.set(sId, 0);
  const gNode = nodeMap.get(gId);

  while (unv.size) {
    let u = null;
    let best = Infinity;
    for (const id of unv) {
      const n = nodeMap.get(id);
      const f = dist.get(id) + Math.hypot(n.x - gNode.x, n.z - gNode.z) * 0.5;
      if (f < best) {
        best = f;
        u = id;
      }
    }
    if (!u || dist.get(u) === Infinity || u === gId) break;
    unv.delete(u);
    for (const ed of adj.get(u)) {
      if (!unv.has(ed.to)) continue;
      const alt = dist.get(u) + ed.d;
      if (alt < dist.get(ed.to)) {
        dist.set(ed.to, alt);
        prev.set(ed.to, u);
      }
    }
  }
  const res = [];
  let cur = gId;
  while (cur) {
    res.unshift(nodeMap.get(cur));
    cur = prev.get(cur);
  }
  return res[0] && res[0].id === sId ? res : [];
}

function computeRoute(origin, dest, targetAula = null) {
  const sn = nearestNode(origin.pos[0], origin.pos[1]);
  const en = nearestNode(dest.pos[0], dest.pos[1]);
  const path = shortestPath(sn.id, en.id);
  const pts = [[origin.pos[0], origin.pos[1]]];
  for (const n of path) {
    const last = pts[pts.length - 1];
    if (Math.hypot(n.x - last[0], n.z - last[1]) > 1.2) pts.push([n.x, n.z]);
  }
  const last = pts[pts.length - 1];
  if (Math.hypot(dest.pos[0] - last[0], dest.pos[1] - last[1]) > 1) {
    pts.push([dest.pos[0], dest.pos[1]]);
  }
  let wd = 0;
  for (let i = 1; i < pts.length; i++) {
    wd += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  }
  const meters = Math.max(5, Math.round(wd * 3.55));
  const mins = Math.max(1, Math.round(meters / 75));
  const lms = [];
  for (const n of path) {
    if (n.landmark && lms[lms.length - 1] !== n.landmark) lms.push(n.landmark);
  }
  const steps = [`Inicia en ${origin.n}.`];
  lms.slice(0, 4).forEach((lm, i) => {
    steps.push((i === 0 ? 'Camina hacia ' : 'Continúa por ') + lm + '.');
  });
  steps.push(`Llega a ${dest.n} (~${meters} m).`);
  if (targetAula && targetAula.buildingId === dest.id) {
    steps.push(`Ingresa y dirígete a: ${targetAula.label} (${targetAula.wing}).`);
  }
  return {
    originId: origin.id,
    destId: dest.id,
    destName: targetAula && targetAula.buildingId === dest.id ? `${targetAula.code} · ${dest.c}` : dest.n,
    pts,
    meters,
    mins,
    steps
  };
}

// Estado global de UI
const appState = {
  dragMode: 'pan',
  activeCat: 'edificios',
  search: '',
  selectedId: null,
  selectedTab: 'info', // 'info' | 'floors' | 'nearby'
  activeFloorIdx: 0,
  targetAula: null,
  showAllPins: false,
  origin: null,
  destId: null,
  route: null,
  isPicking: false,
  navOpen: false,
  minRouteKey: null,
  gpsActive: false,
  gpsWatchId: null,
  gpsMsg: '',
  tourOpen: false,
  tourIdx: 0
};

const isMobile = () => window.innerWidth <= 780;

function responsiveDist(d) {
  return window.innerWidth < 680 && window.innerHeight > window.innerWidth && d >= 180
    ? Math.min(285, Math.round(d * 1.15))
    : d;
}

const canvas = document.getElementById('map3d');
const labelLayer = document.getElementById('labelLayer');

const map3d = new CampusMap3D(canvas, labelLayer, {
  onSelectPoi: id => selectPoi(id),
  onPickGround: ([x, z]) => {
    stopGps();
    appState.gpsMsg = '';
    const nn = nearestNode(x, z);
    appState.origin = {
      id: 'custom-' + Date.now(),
      n: nn.landmark ? `Cerca de ${nn.landmark}` : 'Punto marcado en mapa',
      pos: [x, z]
    };
    appState.isPicking = false;
    map3d.setState({ isPicking: false, origin: appState.origin });
    updateRoute();
  },
  onFrame: metrics => {
    const arrow = document.getElementById('compassArrow');
    if (arrow) arrow.style.transform = `rotate(${metrics.yawDeg}deg)`;
    const tiltBtn = document.getElementById('btnToggleTilt');
    if (tiltBtn) tiltBtn.classList.toggle('active', metrics.phi < 0.35);
    const top2d = document.getElementById('topBtn2D');
    if (top2d) top2d.classList.toggle('active', metrics.phi < 0.35);
  }
});

// Vista inicial responsiva
map3d.flyTo(
  {
    tx: PRESETS[0].tx,
    tz: PRESETS[0].tz,
    yaw: PRESETS[0].yaw,
    pitch: isMobile() ? 0.68 : PRESETS[0].pitch,
    dist: responsiveDist(PRESETS[0].dist)
  },
  true
);

function syncSheetBodyClass() {
  const anyOpen =
    document.getElementById('locPanel').classList.contains('open') ||
    document.getElementById('navPanel').classList.contains('open') ||
    document.getElementById('tourPanel').classList.contains('open');
  document.body.classList.toggle('sheet-open', anyOpen);
}

// ====== Selección de POI y Aulas ======
function selectPoi(id, opts = {}) {
  const poi = poiById.get(id);
  if (!poi) return;
  appState.selectedId = id;
  appState.targetAula = opts.aula || null;
  appState.activeFloorIdx = opts.aula ? opts.aula.floor : 0;
  appState.selectedTab = opts.aula ? 'floors' : (opts.tab || 'info');

  if (isMobile()) {
    appState.navOpen = false;
    appState.tourOpen = false;
    if (appState.route) appState.minRouteKey = `${appState.route.originId}->${appState.route.destId}`;
    syncNavUI();
    syncTourUI();
  }

  const hasFloors = Boolean(BUILDING_DETAILS[id]);
  map3d.setState({
    selectedId: id,
    highlightFloor: opts.aula || (opts.highlightFloor && hasFloors) ? { poiId: id, floorIdx: appState.activeFloorIdx } : null
  });

  map3d.flyTo({
    tx: poi.pos[0],
    tz: poi.pos[1] + (isMobile() ? 14 : 0),
    yaw: 0.14,
    pitch: 0.56,
    dist: poi.cat === 'edificios' ? 76 : 64
  });

  renderLocationPanel(poi);
}

function renderLocationPanel(poi) {
  const panel = document.getElementById('locPanel');
  if (!poi) {
    panel.classList.remove('open');
    map3d.setState({ selectedId: null, highlightFloor: null });
    syncSheetBodyClass();
    return;
  }

  const meta = CATS[poi.cat] || CATS.servicios;
  const pill = document.getElementById('locPill');
  pill.textContent = poi.c;
  pill.style.background = '#FFFFFF';
  pill.style.color = meta.c;

  document.getElementById('locCat').textContent = meta.full;
  document.getElementById('locTitle').textContent = poi.n;

  const bInfo = BUILDING_DETAILS[poi.id];
  const facEl = document.getElementById('locFaculty');
  if (bInfo) {
    facEl.textContent = `🏛 ${bInfo.faculty}`;
    facEl.style.display = 'block';
  } else {
    facEl.style.display = 'none';
  }

  document.getElementById('locZone').textContent =
    '📍 ' + (poi.br && poi.br !== poi.z ? `${poi.br} · ${poi.z}` : poi.z);
  document.getElementById('locDesc').textContent = poi.d;

  const aulaBox = document.getElementById('aulaCallout');
  if (appState.targetAula && appState.targetAula.buildingId === poi.id) {
    aulaBox.innerHTML = `<strong>🎯 Aula localizada: ${appState.targetAula.code}</strong><br>${appState.targetAula.wing}`;
    aulaBox.classList.add('open');
  } else {
    aulaBox.classList.remove('open');
  }

  // Pestañas del panel (Info / Aulas y Pisos / Cercanos)
  const tabsEl = document.getElementById('panelTabs');
  tabsEl.classList.toggle('open', Boolean(bInfo));
  tabsEl.querySelectorAll('.panel-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === appState.selectedTab);
  });

  const infoSec = document.getElementById('tabInfo');
  const floorsSec = document.getElementById('tabFloors');
  const nearbySec = document.getElementById('tabNearby');

  if (bInfo) {
    infoSec.style.display = appState.selectedTab === 'info' ? 'flex' : 'none';
    floorsSec.style.display = appState.selectedTab === 'floors' ? 'flex' : 'none';
    nearbySec.style.display = appState.selectedTab === 'nearby' ? 'block' : 'none';
    renderFloorsSection(poi.id, bInfo);
  } else {
    infoSec.style.display = 'flex';
    floorsSec.style.display = 'none';
    nearbySec.style.display = 'block';
  }

  const setBtn = document.getElementById('btnSetHere');
  const isHere = appState.origin && appState.origin.id === poi.id;
  setBtn.classList.toggle('active', Boolean(isHere));
  setBtn.textContent = isHere ? '✓ Punto de partida' : '📍 Estoy aquí';

  const qBox = document.getElementById('quickOrigBox');
  const showQuick = !appState.origin || poi.cat === 'edificios' || poi.cat === 'auditorios';
  qBox.classList.toggle('open', Boolean(showQuick && !isHere));
  qBox.querySelector('.quick-orig-label').textContent = appState.origin
    ? `Cambiar punto de inicio (actual: ${appState.origin.n}):`
    : '¿Desde dónde caminas? Elige en 1 toque:';

  renderNearby(poi);
  panel.classList.add('open');
  syncSheetBodyClass();
}

function renderFloorsSection(poiId, bInfo) {
  const pillsEl = document.getElementById('floorPills');
  const roomsEl = document.getElementById('roomsList');

  pillsEl.innerHTML = bInfo.floors
    .map(
      f =>
        `<button class="floor-pill ${f.id === appState.activeFloorIdx ? 'active' : ''}" data-floor="${f.id}" type="button">${f.code} · ${f.name}</button>`
    )
    .join('');

  pillsEl.querySelectorAll('.floor-pill').forEach(btn => {
    btn.onclick = () => {
      appState.activeFloorIdx = Number(btn.dataset.floor);
      map3d.setState({ highlightFloor: { poiId, floorIdx: appState.activeFloorIdx } });
      renderFloorsSection(poiId, bInfo);
    };
  });

  const curFloor = bInfo.floors.find(f => f.id === appState.activeFloorIdx) || bInfo.floors[0];
  roomsEl.innerHTML = curFloor.rooms.map(r => `<div class="room-chip">${r}</div>`).join('');
}

function renderNearby(poi) {
  const bTag = (poi.br || poi.n || '').toLowerCase();
  const nearby = DATA.pois
    .filter(p => p.id !== poi.id)
    .map(p => {
      const sameBld = poi.cat === 'edificios' && p.br && bTag && p.br.toLowerCase().includes(bTag);
      return { p, sameBld, d: Math.hypot(p.pos[0] - poi.pos[0], p.pos[1] - poi.pos[1]) };
    })
    .filter(x => x.sameBld || x.d <= 26)
    .sort((a, b) => (b.sameBld ? 1 : 0) - (a.sameBld ? 1 : 0) || a.d - b.d)
    .slice(0, 5);

  const nb = document.getElementById('nearbyBox');
  if (nearby.length) {
    const hdr = poi.cat === 'edificios' ? 'Servicios y sedes en esta zona' : 'Lugares cercanos';
    nb.innerHTML =
      `<h3>${hdr}</h3>` +
      nearby
        .map(({ p, d }) => {
          const m = Math.max(5, Math.round(d * 3.55));
          const c = CATS[p.cat]?.c || '#6E1322';
          return `<button class="nearby-item" data-id="${p.id}" type="button"><span class="cat-dot" style="background:${c}"></span><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${p.n}</span><strong style="color:var(--text-muted);font-size:11px;">~${m} m</strong></button>`;
        })
        .join('');
    nb.querySelectorAll('.nearby-item').forEach(btn => {
      btn.onclick = () => selectPoi(btn.dataset.id);
    });
  } else {
    nb.innerHTML = '';
  }
}

// ====== Rutas Peatonales A* ======
function updateRoute() {
  if (appState.origin && appState.destId && appState.origin.id !== appState.destId) {
    const dest = poiById.get(appState.destId);
    appState.route = dest ? computeRoute(appState.origin, dest, appState.targetAula) : null;
  } else {
    appState.route = null;
  }
  map3d.setState({
    origin: appState.origin,
    destId: appState.destId,
    route: appState.route
  });
  syncNavUI();
}

function frameRoute() {
  if (!appState.route) return;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  appState.route.pts.forEach(([x, z]) => {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  });
  const span = Math.max(46, maxX - minX, maxZ - minZ);
  map3d.flyTo({
    tx: (minX + maxX) / 2,
    tz: (minZ + maxZ) / 2 + (isMobile() ? 18 : 0),
    yaw: 0,
    pitch: 0.62,
    dist: span * 1.45 + 34
  });
}

function syncNavUI() {
  const rKey = appState.route ? `${appState.route.originId}->${appState.route.destId}` : null;
  const open =
    appState.navOpen ||
    appState.isPicking ||
    (rKey && appState.minRouteKey !== rKey);

  if (open && isMobile()) {
    document.getElementById('locPanel').classList.remove('open');
    appState.tourOpen = false;
    syncTourUI();
  }

  document.getElementById('navPanel').classList.toggle('open', Boolean(open));
  document.getElementById('bottomLaunchers').style.display = open ? 'none' : 'flex';
  document.getElementById('pickTip').classList.toggle('open', appState.isPicking);
  document.getElementById('btnPickMap').classList.toggle('active', appState.isPicking);
  document.getElementById('btnGpsNav').classList.toggle('active', appState.gpsActive);
  document.getElementById('btnGpsNav').textContent = appState.gpsActive ? '📡 GPS activo' : '📡 GPS';
  document.getElementById('btnGpsHud').classList.toggle('gps-active', appState.gpsActive);

  const topGps = document.getElementById('topBtnGps');
  if (topGps) {
    topGps.classList.toggle('gps-active', appState.gpsActive);
    topGps.textContent = appState.gpsActive ? '📡 GPS activo' : '📡 GPS';
  }

  const gBan = document.getElementById('gpsBanner');
  gBan.textContent = appState.gpsMsg || '';
  gBan.classList.toggle('open', Boolean(open && appState.gpsMsg));

  const gToast = document.getElementById('gpsToast');
  const gToastTxt = document.getElementById('gpsToastText');
  if (gToast && gToastTxt) {
    gToastTxt.textContent = appState.gpsMsg || '';
    gToast.classList.toggle('open', Boolean(!open && appState.gpsMsg));
  }

  canvas.classList.toggle('picking', appState.isPicking);

  const lBtn = document.getElementById('btnOpenNav');
  lBtn.classList.toggle('route-live', Boolean(appState.route));
  const lbl = document.getElementById('navLauncherTxt');
  if (appState.route) lbl.textContent = `🚶 ${appState.route.mins} min · ${appState.route.destName}`;
  else if (appState.origin) lbl.textContent = `En: ${appState.origin.n}`;
  else lbl.textContent = isMobile() ? 'Ruta y GPS' : '¿Dónde estoy? / Trazar ruta';

  const selO = document.getElementById('selOrigin');
  if (appState.origin && (appState.origin.id.startsWith('custom-') || appState.origin.id.startsWith('gps-'))) {
    let opt = selO.querySelector('option[value="__custom__"]');
    if (!opt) {
      opt = document.createElement('option');
      opt.value = '__custom__';
      selO.insertBefore(opt, selO.children[1]);
    }
    opt.textContent = appState.origin.n;
    selO.value = '__custom__';
  } else {
    selO.value = appState.origin ? appState.origin.id : '';
  }
  document.getElementById('selDest').value = appState.destId || '';

  const rBox = document.getElementById('routeBox');
  if (appState.route) {
    document.getElementById('rTime').textContent = `${appState.route.mins} min`;
    document.getElementById('rDist').textContent = `~${appState.route.meters} m`;
    document.getElementById('rSteps').innerHTML = appState.route.steps.map(s => `<li>${s}</li>`).join('');
    rBox.classList.add('open');
  } else {
    rBox.classList.remove('open');
  }
  syncSheetBodyClass();
}

// ====== Tour Guiado para Aspirantes ======
function syncTourUI() {
  const panel = document.getElementById('tourPanel');
  panel.classList.toggle('open', appState.tourOpen);
  syncSheetBodyClass();
  if (!appState.tourOpen) return;

  const stop = ASPIRANTE_TOUR[appState.tourIdx];
  const pct = Math.round(((appState.tourIdx + 1) / ASPIRANTE_TOUR.length) * 100);
  document.getElementById('tourProgressBar').style.width = `${pct}%`;
  document.getElementById('tourStepBadge').textContent = `Paso ${stop.step} de ${ASPIRANTE_TOUR.length}`;
  document.getElementById('tourTitle').textContent = stop.title;
  document.getElementById('tourTip').textContent = stop.tip;
  document.getElementById('tourPrev').disabled = appState.tourIdx === 0;
  document.getElementById('tourNext').textContent =
    appState.tourIdx === ASPIRANTE_TOUR.length - 1 ? '✓ Finalizar' : 'Siguiente →';
}

function goToTourStep(idx) {
  appState.tourIdx = Math.max(0, Math.min(ASPIRANTE_TOUR.length - 1, idx));
  appState.tourOpen = true;
  if (isMobile()) {
    document.getElementById('locPanel').classList.remove('open');
    appState.navOpen = false;
    syncNavUI();
  }
  const stop = ASPIRANTE_TOUR[appState.tourIdx];
  const poi = poiById.get(stop.poiId);
  if (poi) {
    appState.selectedId = poi.id;
    map3d.setState({ selectedId: poi.id, highlightFloor: null });
    map3d.flyTo({ tx: poi.pos[0], tz: poi.pos[1] + (isMobile() ? 14 : 0), yaw: 0.16, pitch: 0.54, dist: 72 });
  }
  syncTourUI();
}

// ====== Categorías, Dropdowns, Presets y Leyenda ======
const catStrip = document.getElementById('catStrip');
function renderCats() {
  catStrip.innerHTML =
    `<button class="cat-chip ${appState.activeCat === 'all' ? 'active' : ''}" data-cat="all" type="button">Todos (${DATA.pois.length})</button>` +
    CAT_ORDER.map(k => {
      const m = CATS[k];
      const act = appState.activeCat === k;
      const cls = k === 'edificios' ? 'edificios-chip' : k === 'aspirantes' ? 'aspirantes-chip' : '';
      return `<button class="cat-chip ${cls} ${act ? 'active' : ''}" data-cat="${k}" type="button" style="${act ? `background:${m.c};border-color:${m.c};color:#fff;` : ''}"><span class="cat-dot" style="background:${act ? '#fff' : m.c}"></span>${m.l}</button>`;
    }).join('');

  catStrip.querySelectorAll('.cat-chip').forEach(b => {
    b.onclick = () => {
      const c = b.dataset.cat;
      appState.activeCat = c !== 'edificios' && appState.activeCat === c ? 'edificios' : c;
      appState.showAllPins = appState.activeCat === 'all';
      const pinsBtn = document.getElementById('btnTogglePins');
      if (pinsBtn) pinsBtn.classList.toggle('active', appState.showAllPins);
      map3d.setState({ activeCat: appState.activeCat, showAllPins: appState.showAllPins });
      if (c === 'aspirantes' && appState.activeCat === 'aspirantes') {
        goToTourStep(0);
      }
      renderCats();
    };
  });
}
renderCats();

const sortedPois = [...DATA.pois].sort((a, b) => a.n.localeCompare(b.n, 'es'));
const optsHtml = sortedPois.map(p => `<option value="${p.id}">${p.c} — ${p.n}</option>`).join('');
document.getElementById('selOrigin').innerHTML =
  '<option value="">Selecciona tu punto de partida...</option>' + optsHtml;
document.getElementById('selDest').innerHTML =
  '<option value="">¿A dónde quieres ir?</option>' + optsHtml;

document.getElementById('presetsBar').innerHTML = PRESETS.map(
  pr => `<button class="preset-btn" data-pid="${pr.id}" type="button">${pr.label}</button>`
).join('');
document.querySelectorAll('.preset-btn').forEach(b => {
  b.onclick = () => {
    const pr = PRESETS.find(x => x.id === b.dataset.pid);
    if (!pr) return;
    map3d.setState({ is2D: false });
    map3d.flyTo({ tx: pr.tx, tz: pr.tz, yaw: pr.yaw, pitch: pr.pitch, dist: responsiveDist(pr.dist) });
  };
});

document.getElementById('legendGrid').innerHTML = CAT_ORDER.map(k => {
  const m = CATS[k];
  return `<div class="legend-item"><span class="swatch" style="background:${m.c}"></span><div><strong>${m.full}</strong><div style="color:var(--text-muted);font-size:11px;">${m.d}</div></div></div>`;
}).join('');

// ====== Buscador Inteligente (Edificios, Aulas, Carreras, Servicios) ======
const sIn = document.getElementById('searchInput');
const sDrop = document.getElementById('searchDropdown');
const sClr = document.getElementById('clearSearch');

function updateSearchUI() {
  appState.search = sIn.value;
  map3d.setState({ search: sIn.value });
  sClr.classList.toggle('show', sIn.value.length > 0);
  const raw = sIn.value.trim();
  if (!raw) {
    sDrop.classList.remove('open');
    return;
  }

  const q = normText(raw);
  const aulaHit = resolveClassroomQuery(raw);
  const specialAulas = CLASSROOM_INDEX.filter(a => normText(a.label).includes(q) || normText(a.code).includes(q)).slice(0, 3);

  const matches = DATA.pois
    .filter(
      p =>
        normText(p.c) === q ||
        normText(p.n).includes(q) ||
        normText(p.z).includes(q) ||
        (p.br && normText(p.br).includes(q)) ||
        p.kw.some(k => normText(k).includes(q))
    )
    .slice(0, 9);

  let html = '';
  const shownAulas = new Set();
  if (aulaHit) {
    shownAulas.add(aulaHit.code);
    html += `<button class="drop-item aula-match" data-aula='${JSON.stringify(aulaHit).replace(/'/g, '&#39;')}' type="button">
      <span class="drop-code" style="background:#D97706;color:#fff;">🏫 ${aulaHit.code}</span>
      <span class="drop-info"><strong>${aulaHit.label}</strong><small>${aulaHit.wing}</small></span>
    </button>`;
  }
  specialAulas.forEach(a => {
    if (shownAulas.has(a.code)) return;
    shownAulas.add(a.code);
    html += `<button class="drop-item aula-match" data-aula='${JSON.stringify(a).replace(/'/g, '&#39;')}' type="button">
      <span class="drop-code" style="background:#D97706;color:#fff;">🏫</span>
      <span class="drop-info"><strong>${a.label}</strong><small>${a.wing}</small></span>
    </button>`;
  });

  if (matches.length) {
    html += matches
      .map(p => {
        const c = CATS[p.cat]?.c || '#6E1322';
        const l = CATS[p.cat]?.l || '';
        return `<button class="drop-item" data-id="${p.id}" type="button">
          <span class="drop-code" style="background:${c};color:#fff">${p.c}</span>
          <span class="drop-info"><strong>${p.n}</strong><small>${l} · ${p.z}</small></span>
        </button>`;
      })
      .join('');
  }

  if (!html) {
    html = `<div style="padding:10px;font-size:12px;color:var(--text-muted);text-align:center;">Sin resultados para "${raw}". Prueba con un edificio (A–N), aula (ej. E-111, B-306) o carrera (Derecho, Ingeniería, Arquitectura).</div>`;
  }

  sDrop.innerHTML = html;
  sDrop.querySelectorAll('.drop-item').forEach(btn => {
    btn.onmousedown = e => {
      e.preventDefault();
      if (btn.dataset.aula) {
        const aula = JSON.parse(btn.dataset.aula);
        selectPoi(aula.buildingId, { aula, highlightFloor: true });
      } else if (btn.dataset.id) {
        selectPoi(btn.dataset.id);
      }
      sDrop.classList.remove('open');
    };
  });
  sDrop.classList.add('open');
}

sIn.addEventListener('input', updateSearchUI);
sIn.addEventListener('focus', updateSearchUI);
sIn.addEventListener('blur', () => setTimeout(() => sDrop.classList.remove('open'), 190));
sClr.onclick = () => {
  sIn.value = '';
  updateSearchUI();
  sIn.focus();
};

// ====== GPS en Vivo ======
function stopGps() {
  if (appState.gpsWatchId !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(appState.gpsWatchId);
    appState.gpsWatchId = null;
  }
  appState.gpsActive = false;
}

function toggleGps(openPanel = false) {
  if (appState.gpsActive) {
    stopGps();
    appState.gpsMsg = '';
    syncNavUI();
    return;
  }
  if (!navigator.geolocation) {
    appState.gpsMsg = 'Tu navegador no soporta GPS. Toca "📍 Marcar" en Ruta para elegir tu ubicación.';
    if (openPanel) appState.navOpen = true;
    syncNavUI();
    return;
  }
  appState.gpsActive = true;
  appState.gpsMsg = 'Buscando señal GPS en Ciudad Universitaria...';
  if (openPanel) appState.navOpen = true;
  syncNavUI();

  let firstFix = true;
  appState.gpsWatchId = navigator.geolocation.watchPosition(
    pos => {
      const { latitude, longitude, accuracy } = pos.coords;
      const mapped = gpsToCampusXZ(latitude, longitude);
      const acc = Math.round(accuracy);
      if (mapped.inside) {
        const nn = nearestNode(mapped.x, mapped.z);
        appState.origin = {
          id: 'gps-live',
          n: nn.landmark ? `GPS (±${acc} m) · Cerca de ${nn.landmark}` : `GPS real (±${acc} m)`,
          pos: [mapped.x, mapped.z]
        };
        appState.gpsMsg = `GPS conectado (±${acc} m): ubicado en Ciudad Universitaria.`;
        updateRoute();
        if (firstFix) {
          firstFix = false;
          map3d.flyTo({ tx: mapped.x, tz: mapped.z, yaw: 0, pitch: 0.56, dist: 76 });
        }
      } else {
        const km = (haversineMeters(latitude, longitude, 20.6945, -103.4187) / 1000).toFixed(1);
        const g1 = poiById.get('gate-1');
        const g2 = poiById.get('gate-2');
        const d1 = Math.hypot(mapped.x - g1.pos[0], mapped.z - g1.pos[1]);
        const d2 = Math.hypot(mapped.x - g2.pos[0], mapped.z - g2.pos[1]);
        const ng = d1 <= d2 ? g1 : g2;
        appState.origin = { id: ng.id, n: ng.n, pos: ng.pos };
        appState.gpsMsg = `Tu GPS está a ~${km} km de CU UAG. Inicio sugerido: ${ng.c} — ${ng.n}.`;
        updateRoute();
        if (firstFix) {
          firstFix = false;
          map3d.flyTo({ tx: ng.pos[0], tz: ng.pos[1], yaw: 0, pitch: 0.56, dist: 96 });
        }
      }
    },
    err => {
      stopGps();
      appState.gpsMsg =
        err.code === 1
          ? 'Permiso de ubicación denegado. Habilítalo o usa "📍 Marcar" en Ruta.'
          : 'No se pudo obtener señal GPS. Usa "📍 Marcar" en Ruta para elegir tu punto de partida.';
      syncNavUI();
    },
    { enableHighAccuracy: true, maximumAge: 5000, timeout: 12000 }
  );
}

// ====== Controles y Botones ======
document.querySelectorAll('.panel-tab').forEach(btn => {
  btn.onclick = () => {
    appState.selectedTab = btn.dataset.tab;
    const poi = poiById.get(appState.selectedId);
    if (!poi) return;
    if (appState.selectedTab === 'floors') {
      map3d.setState({ highlightFloor: { poiId: poi.id, floorIdx: appState.activeFloorIdx } });
    }
    renderLocationPanel(poi);
  };
});

document.getElementById('closeLoc').onclick = () => renderLocationPanel(null);

document.getElementById('btnFocusHere').onclick = () => {
  const p = poiById.get(appState.selectedId);
  if (p) map3d.flyTo({ tx: p.pos[0], tz: p.pos[1] + (isMobile() ? 14 : 0), yaw: 0.25, pitch: 0.52, dist: 58 });
};

document.getElementById('btnSetHere').onclick = () => {
  stopGps();
  appState.gpsMsg = '';
  const p = poiById.get(appState.selectedId);
  if (!p) return;
  appState.origin = { id: p.id, n: p.n, pos: p.pos };
  renderLocationPanel(p);
  updateRoute();
};

document.getElementById('btnNavHere').onclick = () => {
  const p = poiById.get(appState.selectedId);
  if (!p) return;
  appState.destId = p.id;
  if (!appState.origin) {
    const g1 = poiById.get('gate-1');
    appState.origin = { id: g1.id, n: g1.n, pos: g1.pos };
  }
  appState.minRouteKey = null;
  appState.navOpen = true;
  if (isMobile()) document.getElementById('locPanel').classList.remove('open');
  updateRoute();
  frameRoute();
};

document.querySelectorAll('[data-qorig]').forEach(btn => {
  btn.onclick = () => {
    const mode = btn.dataset.qorig;
    const p = poiById.get(appState.selectedId);
    if (p) appState.destId = p.id;

    if (mode === 'gps') {
      if (isMobile()) document.getElementById('locPanel').classList.remove('open');
      appState.minRouteKey = null;
      toggleGps(true);
      return;
    }
    if (mode === 'pick') {
      stopGps();
      appState.gpsMsg = '';
      if (isMobile()) document.getElementById('locPanel').classList.remove('open');
      appState.isPicking = true;
      appState.navOpen = true;
      appState.minRouteKey = null;
      map3d.setState({ isPicking: true });
      syncNavUI();
      return;
    }

    const origPoi = poiById.get(mode);
    if (!origPoi) return;
    stopGps();
    appState.gpsMsg = '';
    appState.origin = { id: origPoi.id, n: origPoi.n, pos: origPoi.pos };
    appState.minRouteKey = null;
    appState.navOpen = true;
    if (isMobile()) document.getElementById('locPanel').classList.remove('open');
    else if (p) renderLocationPanel(p);
    updateRoute();
    frameRoute();
  };
});

document.getElementById('btnOpenNav').onclick = () => {
  appState.navOpen = true;
  appState.minRouteKey = null;
  syncNavUI();
};

document.getElementById('btnMinNav').onclick = () => {
  appState.navOpen = false;
  appState.isPicking = false;
  appState.gpsMsg = '';
  map3d.setState({ isPicking: false });
  if (appState.route) appState.minRouteKey = `${appState.route.originId}->${appState.route.destId}`;
  syncNavUI();
};

document.getElementById('closeGpsToast').onclick = () => {
  appState.gpsMsg = '';
  syncNavUI();
};

document.getElementById('btnPickMap').onclick = () => {
  appState.isPicking = !appState.isPicking;
  map3d.setState({ isPicking: appState.isPicking });
  syncNavUI();
};

document.getElementById('btnGpsNav').onclick = () => toggleGps(true);
document.getElementById('btnGpsHud').onclick = () => toggleGps(false);
document.getElementById('topBtnGps').onclick = () => toggleGps(false);

document.getElementById('selOrigin').onchange = e => {
  stopGps();
  appState.gpsMsg = '';
  const p = poiById.get(e.target.value);
  if (!p) return;
  appState.origin = { id: p.id, n: p.n, pos: p.pos };
  updateRoute();
  if (appState.route) frameRoute();
  else map3d.flyTo({ tx: p.pos[0], tz: p.pos[1], yaw: 0, pitch: 0.56, dist: 84 });
};

document.getElementById('selDest').onchange = e => {
  const p = poiById.get(e.target.value);
  if (!p) return;
  appState.destId = p.id;
  appState.selectedId = p.id;
  appState.targetAula = null;
  renderLocationPanel(p);
  updateRoute();
  if (appState.route) frameRoute();
  else map3d.flyTo({ tx: p.pos[0], tz: p.pos[1], yaw: 0, pitch: 0.56, dist: 78 });
};

document.getElementById('btnSwap').onclick = () => {
  if (
    !appState.origin ||
    !appState.destId ||
    appState.origin.id.startsWith('custom-') ||
    appState.origin.id.startsWith('gps-')
  ) {
    return;
  }
  const oldO = appState.origin.id;
  const oldD = poiById.get(appState.destId);
  if (!oldD) return;
  appState.origin = { id: oldD.id, n: oldD.n, pos: oldD.pos };
  appState.destId = oldO;
  updateRoute();
};

document.getElementById('btnFrameRoute').onclick = frameRoute;
document.getElementById('btnClearRoute').onclick = () => {
  appState.destId = null;
  appState.minRouteKey = null;
  appState.targetAula = null;
  updateRoute();
};

// Controles Tour Aspirantes
document.getElementById('btnStartTour').onclick = () => goToTourStep(0);
document.getElementById('btnCloseTour').onclick = () => {
  appState.tourOpen = false;
  syncTourUI();
};
document.getElementById('tourPrev').onclick = () => goToTourStep(appState.tourIdx - 1);
document.getElementById('tourNext').onclick = () => {
  if (appState.tourIdx >= ASPIRANTE_TOUR.length - 1) {
    appState.tourOpen = false;
    syncTourUI();
  } else {
    goToTourStep(appState.tourIdx + 1);
  }
};
document.getElementById('tourDetailBtn').onclick = () => {
  const stop = ASPIRANTE_TOUR[appState.tourIdx];
  selectPoi(stop.poiId);
};

// Controles de Cámara y Modos
function setDragMode(mode) {
  appState.dragMode = mode;
  map3d.setDragMode(mode);
  document.getElementById('btnModePan').classList.toggle('mode-active', mode === 'pan');
  document.getElementById('btnModeRot').classList.toggle('mode-active', mode === 'rotate');
  document.getElementById('topBtnPan').classList.toggle('mode-active', mode === 'pan');
  document.getElementById('topBtnRot').classList.toggle('mode-active', mode === 'rotate');
}

document.getElementById('btnModePan').onclick = () => setDragMode('pan');
document.getElementById('topBtnPan').onclick = () => setDragMode('pan');
document.getElementById('btnModeRot').onclick = () => setDragMode('rotate');
document.getElementById('topBtnRot').onclick = () => setDragMode('rotate');

document.getElementById('btnZoomIn').onclick = () => map3d.zoomBy(0.76);
document.getElementById('btnZoomOut').onclick = () => map3d.zoomBy(1.28);
document.getElementById('btnReset').onclick = () => {
  map3d.setState({ is2D: false });
  map3d.flyTo({
    tx: PRESETS[0].tx,
    tz: PRESETS[0].tz,
    yaw: PRESETS[0].yaw,
    pitch: isMobile() ? 0.68 : PRESETS[0].pitch,
    dist: responsiveDist(PRESETS[0].dist)
  });
};

document.getElementById('btnToggleTilt').onclick = () => map3d.toggle2D();
document.getElementById('topBtn2D').onclick = () => map3d.toggle2D();
document.getElementById('btnCompass').onclick = () => {
  map3d.setState({ is2D: false });
  map3d.flyTo({
    tx: map3d.controls.target.x,
    tz: map3d.controls.target.z,
    yaw: 0,
    pitch: 0.58,
    dist: map3d.getCameraMetrics().dist
  });
};

document.getElementById('btnTogglePins').onclick = e => {
  const nextAll = appState.activeCat !== 'all';
  appState.activeCat = nextAll ? 'all' : 'edificios';
  appState.showAllPins = nextAll;
  e.currentTarget.classList.toggle('active', nextAll);
  map3d.setState({ activeCat: appState.activeCat, showAllPins: nextAll });
  renderCats();
};

document.getElementById('btnHelp').onclick = () => document.getElementById('legendModal').classList.add('open');
document.getElementById('btnCloseHelp').onclick = () => document.getElementById('legendModal').classList.remove('open');
document.getElementById('legendModal').onclick = e => {
  if (e.target.id === 'legendModal') e.currentTarget.classList.remove('open');
};

window.addEventListener('resize', () => syncNavUI());
syncNavUI();
