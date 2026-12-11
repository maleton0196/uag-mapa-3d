import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import {
  CATS,
  DATA,
  CAMPUS_PERIMETER,
  AV_PATRIA_ROAD,
  PLAZA_ZONES
} from '../data/campus-data.js';

function makeShapeFromXZ(pts) {
  const shape = new THREE.Shape();
  pts.forEach(([x, z], idx) => {
    // RotateX(-PI/2) mapea (x, y_shape) -> (x, 0, -y_shape), por eso usamos -z en shape.y
    if (idx === 0) shape.moveTo(x, -z);
    else shape.lineTo(x, -z);
  });
  shape.closePath();
  return shape;
}

function createPolygonMesh(pts, color, y = 0, opts = {}) {
  const shape = makeShapeFromXZ(pts);
  const geom = new THREE.ShapeGeometry(shape);
  geom.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshLambertMaterial({
    color,
    side: THREE.DoubleSide,
    polygonOffset: Boolean(opts.offset),
    polygonOffsetFactor: opts.offset || 0,
    polygonOffsetUnits: opts.offset || 0
  });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.position.y = y;
  mesh.receiveShadow = opts.receiveShadow !== false;
  return mesh;
}

function createLineLoop(pts, color, y = 0.05) {
  const verts = [];
  pts.forEach(([x, z]) => verts.push(x, y, z));
  verts.push(pts[0][0], y, pts[0][1]);
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  return new THREE.Line(geom, new THREE.LineBasicMaterial({ color }));
}

function createBoxLineRect(w, d, color, y = 0.06) {
  const hw = w / 2;
  const hd = d / 2;
  return createLineLoop(
    [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]],
    color,
    y
  );
}

export class CampusMap3D {
  constructor(canvas, labelLayer, callbacks = {}) {
    this.canvas = canvas;
    this.labelLayer = labelLayer;
    this.callbacks = callbacks;

    this.width = canvas.clientWidth || window.innerWidth;
    this.height = canvas.clientHeight || window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#DCE9F5');
    this.scene.fog = new THREE.Fog('#DCE9F5', 220, 480);

    this.camera = new THREE.PerspectiveCamera(44, this.width / this.height, 2.5, 560);
    this.camera.position.set(0, 126, 178);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(this.width, this.height, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.085;
    this.controls.screenSpacePanning = false;
    this.controls.minDistance = 26;
    this.controls.maxDistance = 320;
    this.controls.minPolarAngle = 0.06;
    this.controls.maxPolarAngle = Math.PI * 0.44;
    this.controls.target.set(0, 0, 4);
    this.setDragMode('pan');

    // Estado visual e interactivo
    this.pickableMeshes = [];
    this.buildingGroups = new Map(); // poiId -> { group, roofs[], floorHighlights[], baseData }
    this.parkingMeshes = new Map(); // poiId -> mesh
    this.labelPool = new Map(); // key -> HTMLElement
    this.raycaster = new THREE.Raycaster();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    this.state = {
      selectedId: null,
      highlightFloor: null, // { poiId, floorIdx }
      activeCat: 'edificios',
      search: '',
      showAllPins: false,
      isPicking: false,
      origin: null,
      destId: null,
      route: null,
      is2D: false
    };

    this.flyAnim = null;
    this.routeGroup = new THREE.Group();
    this.originGroup = new THREE.Group();
    this.destGroup = new THREE.Group();
    this.routeChevrons = [];
    this.animatedWater = null;
    this.animatedOriginRing = null;

    this.setupLights();
    this.buildEnvironment();
    this.buildCampusGrounds();
    this.buildSportsFacilities();
    this.buildParkingLots();
    this.buildBuildings();
    this.buildTrees();

    this.scene.add(this.routeGroup);
    this.scene.add(this.originGroup);
    this.scene.add(this.destGroup);

    this.setupInteraction();
    this.bindResize();
    this.clock = new THREE.Clock();
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  setupLights() {
    const hemi = new THREE.HemisphereLight('#F4F8FF', '#99A58D', 1.15);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight('#FFF6E6', 1.75);
    sun.position.set(110, 165, 95);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 20;
    sun.shadow.camera.far = 420;
    const d = 145;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);

    const fill = new THREE.DirectionalLight('#CBE0F5', 0.45);
    fill.position.set(-120, 60, -100);
    this.scene.add(fill);
  }

  buildEnvironment() {
    // Plano base de ciudad Zapopan / Lomas del Valle
    const groundGeom = new THREE.PlaneGeometry(900, 900);
    groundGeom.rotateX(-Math.PI / 2);
    const ground = new THREE.Mesh(
      groundGeom,
      new THREE.MeshLambertMaterial({ color: '#D3DBCD' })
    );
    ground.position.y = -0.60;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Retícula urbana sutil
    const grid = new THREE.GridHelper(560, 28, '#B6C1AE', '#C4CEBC');
    grid.position.y = -0.54;
    this.scene.add(grid);

    // Manzanas urbanas circundantes (Lomas del Valle, Bosque del Encino, Parque Eca Do Queirós)
    const blocks = [
      [[210, 220], [130, 220], [112, 100], [195, 105]],
      [[195, 85], [115, 88], [110, 5], [190, 0]],
      [[188, -18], [108, -12], [98, -92], [180, -100]],
      [[175, -112], [88, -100], [68, -215], [165, -220]],
      [[-118, 75], [-215, 75], [-215, -15], [-112, -10]],
      [[-98, 155], [-210, 155], [-210, 85], [-92, 85]],
      [[45, 185], [-80, 185], [-80, 82], [45, 88]],
      [[-12, -35], [-125, -20], [-135, -120], [-15, -135]]
    ];
    blocks.forEach((pts, i) => {
      this.scene.add(createPolygonMesh(pts, i % 2 === 0 ? '#CBD4C3' : '#C5CEBF', -0.42));
    });

    // Avenida Patria (Borde Este) y Circuito Universitario
    this.scene.add(createPolygonMesh([[124, 245], [110, 245], [94, 88], [112, 88]], '#9BA2AA', -0.28));
    this.scene.add(createPolygonMesh([[94, -85], [76, -85], [52, -245], [70, -245]], '#9BA2AA', -0.27));
    this.scene.add(createPolygonMesh([[108, 12], [205, 6], [205, -8], [106, -4]], '#A4AAB2', -0.26));
    this.scene.add(createPolygonMesh(AV_PATRIA_ROAD, '#A6ACB3', -0.18));

    // Líneas viales centrales de Av. Patria
    const roadDashPts = [
      [[117, 235], [102, 88]],
      [[102, 88], [97, -10]],
      [[97, -10], [84, -88]],
      [[84, -88], [62, -235]]
    ];
    roadDashPts.forEach(([a, b]) => {
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(a[0], -0.13, a[1]),
        new THREE.Vector3(b[0], -0.13, b[1])
      ]);
      const line = new THREE.Line(
        g,
        new THREE.LineDashedMaterial({ color: '#F6F7F8', dashSize: 4, gapSize: 4 })
      );
      line.computeLineDistances();
      this.scene.add(line);
    });
  }

  buildCampusGrounds() {
    // Base verde del campus sin polygonOffset negativo para evitar parpadeos al hacer zoom
    const campus = createPolygonMesh(CAMPUS_PERIMETER, '#6F933A', 0);
    this.scene.add(campus);
    this.scene.add(createLineLoop(CAMPUS_PERIMETER, '#537028', 0.04));

    // Plazas y explanadas pavimentadas (escalonadas en Y para evitar Z-fighting entre zonas)
    PLAZA_ZONES.forEach((poly, idx) => {
      this.scene.add(createPolygonMesh(poly, '#DDD7CC', 0.08 + idx * 0.025));
    });

    // Plaza de las Banderas (círculo cívico + 3 astas bandera)
    const plazaDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(5.6, 5.8, 0.16, 32),
      new THREE.MeshLambertMaterial({ color: '#CFC8BC' })
    );
    plazaDisk.position.set(-23.0, 0.16, 38.5);
    plazaDisk.receiveShadow = true;
    this.scene.add(plazaDisk);

    const plazaRing = new THREE.Mesh(
      new THREE.RingGeometry(4.4, 5.2, 32),
      new THREE.MeshBasicMaterial({ color: '#6E1322', side: THREE.DoubleSide })
    );
    plazaRing.rotation.x = -Math.PI / 2;
    plazaRing.position.set(-23.0, 0.255, 38.5);
    this.scene.add(plazaRing);

    const poleMat = new THREE.MeshStandardMaterial({ color: '#E5E7EB', metalness: 0.6, roughness: 0.3 });
    const flagCols = ['#006847', '#6E1322', '#C98726'];
    [-1.8, 0, 1.8].forEach((ox, idx) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 7.5, 8), poleMat);
      pole.position.set(-23.0 + ox, 3.85, 38.5);
      pole.castShadow = true;
      this.scene.add(pole);

      const flag = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.85, 0.08),
        new THREE.MeshLambertMaterial({ color: flagCols[idx] })
      );
      flag.position.set(-23.0 + ox + 0.72, 7.05, 38.5);
      flag.castShadow = true;
      this.scene.add(flag);
    });

    // Espejo de agua al sur de Biblioteca Central
    const pool = new THREE.Mesh(
      new THREE.BoxGeometry(12.2, 0.18, 2.2),
      new THREE.MeshStandardMaterial({ color: '#1A9ED8', roughness: 0.2, metalness: 0.15 })
    );
    pool.position.set(-10.5, 0.18, 55.2);
    this.scene.add(pool);

    // Andadores peatonales exteriores (tonos suaves que rodean edificios sin atravesarlos)
    const isBlockedSegment = (ax, az, bx, bz) => {
      for (const b of DATA.buildings) {
        for (const v of b.volumes) {
          const pad = 0.85;
          const minX = v.cx - v.width / 2 - pad;
          const maxX = v.cx + v.width / 2 + pad;
          const minZ = v.cz - v.depth / 2 - pad;
          const maxZ = v.cz + v.depth / 2 + pad;
          for (let i = 1; i <= 9; i++) {
            const t = i / 10;
            const px = ax + (bx - ax) * t;
            const pz = az + (bz - az) * t;
            if (px >= minX && px <= maxX && pz >= minZ && pz <= maxZ) return true;
          }
        }
      }
      for (const sp of DATA.sports) {
        const minX = sp.cx - sp.width / 2 - 0.5;
        const maxX = sp.cx + sp.width / 2 + 0.5;
        const minZ = sp.cz - sp.depth / 2 - 0.5;
        const maxZ = sp.cz + sp.depth / 2 + 0.5;
        for (let i = 2; i <= 8; i++) {
          const t = i / 10;
          const px = ax + (bx - ax) * t;
          const pz = az + (bz - az) * t;
          if (px >= minX && px <= maxX && pz >= minZ && pz <= maxZ) return true;
        }
      }
      return false;
    };

    const nodeMap = new Map(DATA.nodes.map(n => [n.id, n]));
    const walkMat = new THREE.MeshLambertMaterial({ color: '#C8C2B6' });
    DATA.edges.forEach((ed, idx) => {
      if (ed.from === 'n-p1-ext' || ed.to === 'n-p1-ext') return;
      const a = nodeMap.get(ed.from);
      const b = nodeMap.get(ed.to);
      if (!a || !b) return;
      const len = Math.hypot(a.x - b.x, a.z - b.z);
      if (len > 48 || len < 0.5) return;
      if (isBlockedSegment(a.x, a.z, b.x, b.z)) return;
      const geom = new THREE.BoxGeometry(0.85, 0.04, len);
      const seg = new THREE.Mesh(geom, walkMat);
      seg.position.set((a.x + b.x) / 2, 0.035 + (idx % 3) * 0.004, (a.z + b.z) / 2);
      seg.rotation.y = Math.atan2(a.x - b.x, a.z - b.z);
      seg.receiveShadow = true;
      this.scene.add(seg);
    });
  }

  buildSportsFacilities() {
    DATA.sports.forEach(sp => {
      const grp = new THREE.Group();
      grp.position.set(sp.cx, 0, sp.cz);
      grp.rotation.y = sp.rotationY || 0;

      if (sp.kind === 'track') {
        // Estadio 3 de Marzo / Coliseo GNP Seguros en 3D con tribunas perimetrales abiertas al centro
        const baseDeck = new THREE.Mesh(
          new THREE.BoxGeometry(sp.width, 0.36, sp.depth),
          new THREE.MeshLambertMaterial({ color: '#6E1322' })
        );
        baseDeck.position.y = 0.18;
        baseDeck.receiveShadow = true;
        baseDeck.userData.poiId = sp.poiId;
        grp.add(baseDeck);
        this.pickableMeshes.push(baseDeck);

        // 4 Tribunas perimetrales (Oeste, Este, Norte, Sur) dejando el campo abierto arriba
        const standMat = new THREE.MeshLambertMaterial({ color: '#782128' });
        const rimMat = new THREE.MeshLambertMaterial({ color: '#E2DDD4' });
        const sideW = 4.2;
        const endD = 4.8;
        const standConfigs = [
          [-(sp.width - sideW) / 2, 0, sideW, sp.depth, 3.0],
          [(sp.width - sideW) / 2, 0, sideW, sp.depth, 3.0],
          [0, -(sp.depth - endD) / 2, sp.width - sideW * 2, endD, 2.4],
          [0, (sp.depth - endD) / 2, sp.width - sideW * 2, endD, 2.4]
        ];
        standConfigs.forEach(([sx, sz, sw, sd, sh]) => {
          const st = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, sd), standMat);
          st.position.set(sx, sh / 2, sz);
          st.castShadow = true;
          st.receiveShadow = true;
          st.userData.poiId = sp.poiId;
          grp.add(st);
          this.pickableMeshes.push(st);

          const cap = new THREE.Mesh(new THREE.BoxGeometry(sw + 0.2, 0.25, sd + 0.2), rimMat);
          cap.position.set(sx, sh + 0.12, sz);
          grp.add(cap);
        });

        const track = new THREE.Mesh(
          new THREE.BoxGeometry(19.6, 0.24, 33.0),
          new THREE.MeshLambertMaterial({ color: '#A34847' })
        );
        track.position.y = 0.42;
        track.receiveShadow = true;
        grp.add(track);

        const pitch = new THREE.Mesh(
          new THREE.BoxGeometry(14.0, 0.24, 25.0),
          new THREE.MeshLambertMaterial({ color: '#2F6C25' })
        );
        pitch.position.y = 0.56;
        pitch.receiveShadow = true;
        pitch.userData.poiId = sp.poiId;
        grp.add(pitch);
        this.pickableMeshes.push(pitch);

        grp.add(createBoxLineRect(13.4, 24.2, '#FFFFFF', 0.72));
        const midLine = new THREE.Mesh(
          new THREE.BoxGeometry(13.4, 0.03, 0.22),
          new THREE.MeshBasicMaterial({ color: '#FFFFFF' })
        );
        midLine.position.y = 0.72;
        grp.add(midLine);

        // 4 Torres de iluminación
        const towerMat = new THREE.MeshStandardMaterial({ color: '#E2E8F0', metalness: 0.4, roughness: 0.4 });
        const lampMat = new THREE.MeshBasicMaterial({ color: '#FFFDF0' });
        [
          [-sp.width * 0.46, -sp.depth * 0.45],
          [sp.width * 0.46, -sp.depth * 0.45],
          [-sp.width * 0.46, sp.depth * 0.45],
          [sp.width * 0.46, sp.depth * 0.45]
        ].forEach(([tx, tz]) => {
          const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.36, 9.5, 8), towerMat);
          mast.position.set(tx, 5.5, tz);
          mast.castShadow = true;
          grp.add(mast);
          const head = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.9, 0.5), lampMat);
          head.position.set(tx, 10.3, tz);
          head.lookAt(sp.cx, 1.0, sp.cz);
          grp.add(head);
        });
      } else if (sp.kind === 'pool') {
        // Alberca Olímpica 10 carriles
        const deck = new THREE.Mesh(
          new THREE.BoxGeometry(sp.width, 0.34, sp.depth),
          new THREE.MeshLambertMaterial({ color: '#DDE4EA' })
        );
        deck.position.y = 0.17;
        deck.receiveShadow = true;
        deck.userData.poiId = sp.poiId;
        grp.add(deck);
        this.pickableMeshes.push(deck);

        const water = new THREE.Mesh(
          new THREE.BoxGeometry(sp.width * 0.78, 0.38, sp.depth * 0.84),
          new THREE.MeshStandardMaterial({ color: '#179BD7', roughness: 0.15, metalness: 0.2 })
        );
        water.position.y = 0.20;
        water.userData.poiId = sp.poiId;
        grp.add(water);
        this.animatedWater = water;
        this.pickableMeshes.push(water);

        for (let l = -3; l <= 3; l++) {
          const lane = new THREE.Mesh(
            new THREE.BoxGeometry(0.09, 0.03, sp.depth * 0.8),
            new THREE.MeshBasicMaterial({ color: '#BEE7FA' })
          );
          lane.position.set(l * 0.9, 0.41, 0);
          grp.add(lane);
        }
      } else {
        let col = '#2F6B24';
        if (sp.kind === 'tennis') col = '#A6544F';
        else if (sp.kind === 'padel') col = '#1F6D9E';
        else if (sp.kind === 'basketball') col = '#2F6296';
        else if (sp.kind === 'volleyball') col = '#E4CFA8';
        else if (sp.kind === 'baseball' || sp.kind === 'crossfit') col = '#9D8873';

        const pad = new THREE.Mesh(
          new THREE.BoxGeometry(sp.width, 0.28, sp.depth),
          new THREE.MeshLambertMaterial({ color: col })
        );
        pad.position.y = 0.15;
        pad.receiveShadow = true;
        pad.userData.poiId = sp.poiId;
        grp.add(pad);
        this.pickableMeshes.push(pad);

        grp.add(createBoxLineRect(sp.width * 0.92, sp.depth * 0.92, '#FFFFFF', 0.31));

        if (sp.kind === 'soccer' || sp.kind === 'american_football') {
          const mid = new THREE.Mesh(
            new THREE.BoxGeometry(sp.width * 0.9, 0.03, 0.2),
            new THREE.MeshBasicMaterial({ color: '#FFFFFF' })
          );
          mid.position.y = 0.31;
          grp.add(mid);
        } else if (sp.kind === 'padel') {
          // Paredes de cristal translúcidas para canchas de Pádel
          const glass = new THREE.Mesh(
            new THREE.BoxGeometry(sp.width * 0.94, 0.9, sp.depth * 0.94),
            new THREE.MeshStandardMaterial({ color: '#BAE6FD', transparent: true, opacity: 0.35, wireframe: true })
          );
          glass.position.y = 0.55;
          grp.add(glass);
        } else if (sp.kind === 'baseball') {
          const diamond = new THREE.Mesh(
            new THREE.BoxGeometry(sp.width * 0.38, 0.08, sp.depth * 0.38),
            new THREE.MeshLambertMaterial({ color: '#C29B74' })
          );
          diamond.position.set(0, 0.32, sp.depth * 0.15);
          diamond.rotation.y = Math.PI / 4;
          grp.add(diamond);
        }
      }

      this.scene.add(grp);
    });
  }

  buildParkingLots() {
    DATA.parking.forEach((pk, idx) => {
      const grp = new THREE.Group();
      grp.position.set(pk.cx, 0, pk.cz);
      grp.rotation.y = pk.rotationY || 0;

      const mat = new THREE.MeshLambertMaterial({ color: '#AFB5BC' });
      const pad = new THREE.Mesh(new THREE.BoxGeometry(pk.width, 0.16, pk.depth), mat);
      pad.position.y = 0.09 + (idx % 2) * 0.005;
      pad.receiveShadow = true;
      pad.userData.poiId = pk.poiId;
      grp.add(pad);
      this.pickableMeshes.push(pad);
      this.parkingMeshes.set(pk.poiId, pad);

      // Líneas blancas de cajones
      const step = Math.max(2.6, pk.width / Math.max(3, Math.floor(pk.width / 3.2)));
      for (let lx = -pk.width * 0.42; lx <= pk.width * 0.42; lx += step) {
        const stripe = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.02, pk.depth * 0.72),
          new THREE.MeshBasicMaterial({ color: '#ECEFF2' })
        );
        stripe.position.set(lx, 0.185, 0);
        grp.add(stripe);
      }

      this.scene.add(grp);
    });
  }

  buildBuildings() {
    DATA.buildings.forEach(b => {
      const bGroup = new THREE.Group();
      const roofs = [];
      const floorHighlights = [];
      const numFloors = b.floors || 2;
      const isMain = b.id.startsWith('bld-') || b.id === 'rectoria' || b.id === 'biblioteca' || b.id === 'annex-posgrados';

      b.volumes.forEach((v, vIdx) => {
        const volGrp = new THREE.Group();
        volGrp.position.set(v.cx, 0, v.cz);
        volGrp.rotation.y = v.rotationY || 0;

        // Desfase mínimo por ala para impedir caras coplanares (Z-fighting) en edificios en L/U
        const vBias = vIdx * 0.03;
        const vh = v.height * (isMain ? 1.06 : 1.0) + vBias;

        // Zócalo / Basamento de piedra cantera
        const plinthH = 0.42 + vIdx * 0.012;
        const plinth = new THREE.Mesh(
          new THREE.BoxGeometry(v.width + 0.20, plinthH, v.depth + 0.20),
          new THREE.MeshLambertMaterial({ color: '#D6CFC2' })
        );
        plinth.position.y = plinthH / 2 + 0.04;
        plinth.castShadow = true;
        plinth.receiveShadow = true;
        plinth.userData.poiId = b.poiId;
        volGrp.add(plinth);
        this.pickableMeshes.push(plinth);

        // Cuerpo principal del edificio
        const wallMesh = new THREE.Mesh(
          new THREE.BoxGeometry(v.width, vh, v.depth),
          new THREE.MeshLambertMaterial({ color: v.wallColor || '#F4F1EA' })
        );
        wallMesh.position.y = vh / 2;
        wallMesh.castShadow = true;
        wallMesh.receiveShadow = true;
        wallMesh.userData.poiId = b.poiId;
        volGrp.add(wallMesh);
        this.pickableMeshes.push(wallMesh);

        // Bandas horizontales de entrepiso + franjas de ventanas acristaladas por nivel
        if (!v.hasSkylight && vh >= 3.2) {
          const glassMat = new THREE.MeshStandardMaterial({
            color: '#1E3A5F',
            roughness: 0.25,
            metalness: 0.45
          });
          const slabMat = new THREE.MeshLambertMaterial({ color: '#DDD5C7' });
          const floorH = vh / numFloors;

          for (let f = 0; f < numFloors; f++) {
            const fy = f * floorH;
            // Ventana panorámica continua con holgura suficiente respecto al muro
            const winBand = new THREE.Mesh(
              new THREE.BoxGeometry(v.width + 0.14, floorH * 0.44, v.depth + 0.14),
              glassMat
            );
            winBand.position.y = fy + floorH * 0.56;
            winBand.userData.poiId = b.poiId;
            volGrp.add(winBand);

            // Losa divisoria de piso
            if (f > 0) {
              const slab = new THREE.Mesh(
                new THREE.BoxGeometry(v.width + 0.22, 0.14, v.depth + 0.22),
                slabMat
              );
              slab.position.y = fy;
              volGrp.add(slab);
            }

            // Resaltador interactivo de piso/aula (invisible hasta que el usuario busca un aula o selecciona un piso)
            const hlMat = new THREE.MeshBasicMaterial({
              color: '#F59E0B',
              transparent: true,
              opacity: 0.0,
              depthWrite: false
            });
            const hlMesh = new THREE.Mesh(
              new THREE.BoxGeometry(v.width + 0.42, floorH * 0.86, v.depth + 0.42),
              hlMat
            );
            hlMesh.position.y = fy + floorH * 0.5;
            hlMesh.visible = false;
            volGrp.add(hlMesh);
            floorHighlights.push({ floorIdx: f, mesh: hlMesh });
          }
        }

        // Cornisa superior
        const cornice = new THREE.Mesh(
          new THREE.BoxGeometry(v.width + 0.48, 0.22, v.depth + 0.48),
          new THREE.MeshLambertMaterial({ color: '#E8E2D4' })
        );
        cornice.position.y = vh + 0.05;
        cornice.castShadow = true;
        volGrp.add(cornice);

        // Techo principal o tragaluz
        const baseRoofCol = v.hasSkylight ? '#A7D3E8' : (v.roofColor || '#8B3A3E');
        const roofMat = new THREE.MeshStandardMaterial({
          color: baseRoofCol,
          roughness: v.hasSkylight ? 0.18 : 0.72,
          metalness: v.hasSkylight ? 0.35 : 0.05
        });
        const roof = new THREE.Mesh(
          new THREE.BoxGeometry(v.width + 0.18, 0.20, v.depth + 0.18),
          roofMat
        );
        roof.position.y = vh + 0.26;
        roof.castShadow = true;
        roof.receiveShadow = true;
        roof.userData.poiId = b.poiId;
        roof.userData.baseColor = baseRoofCol;
        volGrp.add(roof);
        this.pickableMeshes.push(roof);
        roofs.push(roof);

        // Detalle guinda en pretil para edificios académicos principales
        if (isMain && !v.hasSkylight && v.width > 4 && v.depth > 3.2) {
          const inset = new THREE.Mesh(
            new THREE.BoxGeometry(v.width * 0.78, 0.12, v.depth * 0.76),
            new THREE.MeshLambertMaterial({ color: '#6E1322' })
          );
          inset.position.y = vh + 0.42;
          inset.userData.poiId = b.poiId;
          volGrp.add(inset);
        }

        bGroup.add(volGrp);
      });

      this.scene.add(bGroup);
      this.buildingGroups.set(b.poiId, {
        group: bGroup,
        roofs,
        floorHighlights,
        building: b
      });
    });
  }

  buildTrees() {
    const count = DATA.trees.length;
    const trunkGeom = new THREE.CylinderGeometry(0.18, 0.26, 1.5, 6);
    const trunkMat = new THREE.MeshLambertMaterial({ color: '#6D4C3D' });
    const crownGeom = new THREE.DodecahedronGeometry(1.35, 1);
    const crownMat = new THREE.MeshLambertMaterial({ color: '#4B812B' });

    const trunks = new THREE.InstancedMesh(trunkGeom, trunkMat, count);
    const crowns = new THREE.InstancedMesh(crownGeom, crownMat, count);
    trunks.castShadow = true;
    crowns.castShadow = true;
    crowns.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    DATA.trees.forEach(([x, z, sc], i) => {
      dummy.position.set(x, 0.75 * sc, z);
      dummy.scale.set(sc, sc, sc);
      dummy.rotation.y = (i * 1.1) % Math.PI;
      dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 2.25 * sc, z);
      dummy.scale.set(sc * 1.05, sc * 0.92, sc * 1.05);
      dummy.updateMatrix();
      crowns.setMatrixAt(i, dummy.matrix);

      col.setHSL(0.26 + ((i % 5) - 2) * 0.012, 0.52, 0.31 + (i % 3) * 0.04);
      crowns.setColorAt(i, col);
    });

    this.scene.add(trunks);
    this.scene.add(crowns);
  }

  setupInteraction() {
    let downPos = null;
    let pointerCount = 0;

    this.canvas.addEventListener('pointerdown', e => {
      pointerCount++;
      this.flyAnim = null;
      if (pointerCount === 1) {
        downPos = { x: e.clientX, y: e.clientY, time: performance.now() };
      } else {
        downPos = null;
      }
    });

    this.canvas.addEventListener('pointerup', e => {
      pointerCount = Math.max(0, pointerCount - 1);
      if (!downPos) return;
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      const dt = performance.now() - downPos.time;
      downPos = null;

      if (dist > 9 || dt > 450) return;

      const rect = this.canvas.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      this.raycaster.setFromCamera(ndc, this.camera);

      if (this.state.isPicking) {
        const hitPt = new THREE.Vector3();
        if (this.raycaster.ray.intersectPlane(this.groundPlane, hitPt)) {
          const gx = Math.max(-108, Math.min(108, hitPt.x));
          const gz = Math.max(-94, Math.min(94, hitPt.z));
          if (this.callbacks.onPickGround) this.callbacks.onPickGround([gx, gz]);
        }
        return;
      }

      const hits = this.raycaster.intersectObjects(this.pickableMeshes, false);
      if (hits.length > 0) {
        const poiId = hits[0].object.userData.poiId;
        if (poiId && this.callbacks.onSelectPoi) {
          this.callbacks.onSelectPoi(poiId);
        }
      }
    });

    this.canvas.addEventListener('pointercancel', () => {
      pointerCount = 0;
      downPos = null;
    });
  }

  bindResize() {
    window.addEventListener('resize', () => {
      this.width = this.canvas.clientWidth || window.innerWidth;
      this.height = this.canvas.clientHeight || window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.camera.aspect = this.width / this.height;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(this.dpr);
      this.renderer.setSize(this.width, this.height, false);
    });
  }

  setDragMode(mode) {
    if (mode === 'rotate') {
      this.controls.mouseButtons = {
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.PAN
      };
      this.controls.touches = {
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN
      };
    } else {
      this.controls.mouseButtons = {
        LEFT: THREE.MOUSE.PAN,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.ROTATE
      };
      this.controls.touches = {
        ONE: THREE.TOUCH.PAN,
        TWO: THREE.TOUCH.DOLLY_ROTATE
      };
    }
  }

  flyTo({ tx = 0, tz = 4, yaw = 0, pitch = 0.56, dist = 120 }, instant = false) {
    const phi = Math.max(0.08, Math.min(Math.PI * 0.44, Math.PI / 2 - pitch));
    const theta = -yaw;
    const offset = new THREE.Vector3().setFromSphericalCoords(dist, phi, theta);
    const target = new THREE.Vector3(tx, 0, tz);
    const pos = target.clone().add(offset);

    if (instant) {
      this.flyAnim = null;
      this.controls.target.copy(target);
      this.camera.position.copy(pos);
      this.controls.update();
      return;
    }

    this.flyAnim = {
      startTarget: this.controls.target.clone(),
      endTarget: target,
      startPos: this.camera.position.clone(),
      endPos: pos,
      t: 0,
      dur: 0.55
    };
  }

  zoomBy(factor) {
    const offset = this.camera.position.clone().sub(this.controls.target);
    const nextLen = Math.max(26, Math.min(320, offset.length() * factor));
    offset.setLength(nextLen);
    this.camera.position.copy(this.controls.target).add(offset);
  }

  toggle2D() {
    this.state.is2D = !this.state.is2D;
    const offset = this.camera.position.clone().sub(this.controls.target);
    const dist = offset.length();
    const sph = new THREE.Spherical().setFromVector3(offset);
    const yaw = -sph.theta;
    this.flyTo({
      tx: this.controls.target.x,
      tz: this.controls.target.z,
      yaw: this.state.is2D ? 0 : yaw,
      pitch: this.state.is2D ? 1.49 : 0.58,
      dist
    });
    return this.state.is2D;
  }

  getCameraMetrics() {
    const offset = this.camera.position.clone().sub(this.controls.target);
    const sph = new THREE.Spherical().setFromVector3(offset);
    return {
      dist: sph.radius,
      phi: sph.phi,
      theta: sph.theta,
      yawDeg: Math.round((sph.theta * 180) / Math.PI)
    };
  }

  setState(patch) {
    Object.assign(this.state, patch);
    this.updateBuildingVisuals();
    if ('route' in patch) this.rebuildRouteMeshes();
    if ('origin' in patch) this.rebuildOriginMesh();
    if ('destId' in patch || 'selectedId' in patch) this.rebuildDestMesh();
  }

  updateBuildingVisuals() {
    this.buildingGroups.forEach((entry, poiId) => {
      const isSel = this.state.selectedId === poiId || this.state.destId === poiId;
      entry.roofs.forEach(r => {
        r.material.color.set(isSel ? '#E2911C' : r.userData.baseColor);
        r.material.emissive.set(isSel ? '#5A2D00' : '#000000');
      });
      const hl = this.state.highlightFloor;
      entry.floorHighlights.forEach(fh => {
        const active = hl && hl.poiId === poiId && hl.floorIdx === fh.floorIdx;
        fh.mesh.visible = Boolean(active);
        if (active) fh.mesh.material.opacity = 0.58;
      });
    });

    this.parkingMeshes.forEach((mesh, poiId) => {
      const isSel = this.state.selectedId === poiId || this.state.destId === poiId;
      mesh.material.color.set(isSel ? '#C98726' : '#AFB5BC');
    });
  }

  clearGroup(grp) {
    while (grp.children.length) {
      const c = grp.children[0];
      grp.remove(c);
      if (c.geometry) c.geometry.dispose();
      if (c.material) c.material.dispose();
    }
  }

  rebuildRouteMeshes() {
    this.clearGroup(this.routeGroup);
    this.routeChevrons = [];
    const route = this.state.route;
    if (!route || !route.pts || route.pts.length < 2) return;

    const curvePts = route.pts.map(([x, z]) => new THREE.Vector3(x, 0.52, z));
    const curve = new THREE.CatmullRomCurve3(curvePts, false, 'catmullrom', 0.18);
    const tubeGeom = new THREE.TubeGeometry(curve, Math.max(24, route.pts.length * 8), 0.52, 8, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: '#F29100',
      emissive: '#9E4B00',
      roughness: 0.35
    });
    const tube = new THREE.Mesh(tubeGeom, tubeMat);
    this.routeGroup.add(tube);

    // Borde oscuro inferior para alto contraste sobre plazas claras
    const baseGeom = new THREE.TubeGeometry(curve, Math.max(24, route.pts.length * 8), 0.72, 8, false);
    const baseMat = new THREE.MeshBasicMaterial({ color: '#6E1322' });
    const baseTube = new THREE.Mesh(baseGeom, baseMat);
    baseTube.position.y = -0.14;
    this.routeGroup.add(baseTube);

    // Marcadores direccionales animados a lo largo de la ruta
    const count = Math.max(4, Math.min(18, Math.round(curve.getLength() / 12)));
    for (let i = 0; i < count; i++) {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.65, 1.35, 8),
        new THREE.MeshBasicMaterial({ color: '#FFFFFF' })
      );
      cone.rotation.x = Math.PI / 2;
      this.routeGroup.add(cone);
      this.routeChevrons.push({ mesh: cone, offset: i / count, curve });
    }
  }

  rebuildOriginMesh() {
    this.clearGroup(this.originGroup);
    this.animatedOriginRing = null;
    if (!this.state.origin) return;
    const [ox, oz] = this.state.origin.pos;

    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 1.4, 0.25, 24),
      new THREE.MeshBasicMaterial({ color: '#0EA5E9' })
    );
    disc.position.set(ox, 0.25, oz);
    this.originGroup.add(disc);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.8, 2.5, 28),
      new THREE.MeshBasicMaterial({ color: '#38BDF8', side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(ox, 0.28, oz);
    this.originGroup.add(ring);
    this.animatedOriginRing = ring;

    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 4.6, 8),
      new THREE.MeshBasicMaterial({ color: '#0284C7' })
    );
    pole.position.set(ox, 2.5, oz);
    this.originGroup.add(pole);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 16, 16),
      new THREE.MeshBasicMaterial({ color: '#0EA5E9' })
    );
    head.position.set(ox, 5.1, oz);
    this.originGroup.add(head);
  }

  rebuildDestMesh() {
    this.clearGroup(this.destGroup);
    const id = this.state.destId || this.state.selectedId;
    if (!id) return;
    const poi = DATA.pois.find(p => p.id === id);
    if (!poi) return;
    const [dx, dz] = poi.pos;

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.2, 3.2, 32),
      new THREE.MeshBasicMaterial({ color: '#F29100', side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(dx, 0.22, dz);
    this.destGroup.add(ring);
  }

  getFilteredPois() {
    const q = (this.state.search || '').trim().toLowerCase();
    return DATA.pois.filter(p => {
      if (!q) {
        if (this.state.activeCat === 'aspirantes') {
          if (!p.asp) return false;
        } else if (this.state.activeCat !== 'all' && p.cat !== this.state.activeCat) {
          return false;
        }
        return true;
      }
      return (
        p.c.toLowerCase() === q ||
        p.n.toLowerCase().includes(q) ||
        p.z.toLowerCase().includes(q) ||
        (p.br && p.br.toLowerCase().includes(q)) ||
        p.kw.some(k => k.toLowerCase().includes(q))
      );
    });
  }

  syncLabels(elapsed) {
    const { dist } = this.getCameraMetrics();
    const isCompact = this.width < 680;
    const isFar = dist > (isCompact ? 175 : 155);
    const hasSearch = (this.state.search || '').trim().length > 0;
    const overview = this.state.activeCat === 'all' && !hasSearch && !this.state.showAllPins;

    const visibleKeys = new Set();
    const placed = [];

    const overlaps = (x1, y1, x2, y2, pad = 4) => {
      for (let i = 0; i < placed.length; i++) {
        const b = placed[i];
        if (x1 - pad < b.x2 && x2 + pad > b.x1 && y1 - pad < b.y2 && y2 + pad > b.y1) {
          return true;
        }
      }
      return false;
    };

    const projectWorld = (wx, wy, wz) => {
      const v = new THREE.Vector3(wx, wy, wz);
      v.project(this.camera);
      if (v.z < -1 || v.z > 1) return null;
      const sx = (v.x * 0.5 + 0.5) * this.width;
      const sy = (-v.y * 0.5 + 0.5) * this.height;
      if (sx < -40 || sx > this.width + 40 || sy < 50 || sy > this.height - 30) return null;
      return { sx, sy };
    };

    const placeBadge = (key, sx, sy, text, variant, bgCol, priority, onClick) => {
      let el = this.labelPool.get(key);
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'map-pin';
        el.addEventListener('click', e => {
          e.stopPropagation();
          if (el._onClick) el._onClick();
        });
        this.labelLayer.appendChild(el);
        this.labelPool.set(key, el);
      }
      el._onClick = onClick;
      el.className = `map-pin ${variant}`;
      el.style.background = bgCol || '';
      if (el.textContent !== text) el.textContent = text;

      const approxW = Math.min(180, text.length * 6.8 + 18);
      const approxH = 22;
      const x1 = sx - approxW / 2;
      const y1 = sy - approxH;
      const x2 = sx + approxW / 2;
      const y2 = sy;

      if (!priority && overlaps(x1, y1, x2, y2, isCompact ? 5 : 3)) {
        el.style.display = 'none';
        return;
      }
      placed.push({ x1, y1, x2, y2 });
      el.style.display = 'inline-flex';
      el.style.transform = `translate3d(${Math.round(sx)}px, ${Math.round(sy)}px, 0) translate(-50%, -100%)`;
      visibleKeys.add(key);
    };

    // 1. Etiqueta de Ubicación "Estoy aquí"
    if (this.state.origin) {
      const p = projectWorld(this.state.origin.pos[0], 6.4 + Math.sin(elapsed * 3) * 0.3, this.state.origin.pos[1]);
      if (p) {
        placeBadge('origin-pin', p.sx, p.sy, '📍 Estoy aquí', 'pin-origin', '#0284C7', true, null);
      }
    }

    // 2. Etiqueta de destino / edificio seleccionado
    const selId = this.state.destId || this.state.selectedId;
    if (selId) {
      const selPoi = DATA.pois.find(x => x.id === selId);
      if (selPoi) {
        const bEntry = this.buildingGroups.get(selId);
        const hY = bEntry ? bEntry.building.labelPosition[1] + 1.5 : 4.8;
        const p = projectWorld(selPoi.pos[0], hY, selPoi.pos[1]);
        if (p) {
          const hl = this.state.highlightFloor;
          const floorSuffix = hl && hl.poiId === selId ? ` · Piso ${hl.floorIdx === 0 ? 'PB' : hl.floorIdx}` : '';
          placeBadge(
            `sel-${selId}`,
            p.sx,
            p.sy,
            `${selPoi.c} · ${selPoi.n}${floorSuffix}`,
            'pin-selected',
            '#6E1322',
            true,
            () => this.callbacks.onSelectPoi && this.callbacks.onSelectPoi(selId)
          );
        }
      }
    }

    // 3. Edificios principales (A–N, Rectoría, Biblioteca, Posgrados)
    const prioSet = new Set(['rectoria', 'biblioteca', 'bld-A', 'bld-B', 'bld-C', 'bld-D', 'bld-E', 'bld-G', 'bld-I', 'annex-posgrados']);
    const bList = [...DATA.buildings].filter(
      b => (b.id.startsWith('bld-') || b.id === 'rectoria' || b.id === 'biblioteca' || b.id === 'annex-posgrados') &&
           b.poiId !== selId
    );
    bList.sort((a, b) => (prioSet.has(b.id) ? 1 : 0) - (prioSet.has(a.id) ? 1 : 0));

    bList.forEach(b => {
      if (this.state.activeCat !== 'all' && this.state.activeCat !== 'edificios' && this.state.activeCat !== 'aspirantes' && !hasSearch) return;
      const p = projectWorld(b.labelPosition[0], b.labelPosition[1], b.labelPosition[2]);
      if (!p) return;
      const lbl = isCompact && isFar && b.code === 'Biblioteca' ? 'Bib.' : b.code;
      placeBadge(
        `bld-${b.id}`,
        p.sx,
        p.sy,
        lbl,
        'pin-bld',
        '#1F1B1D',
        false,
        () => this.callbacks.onSelectPoi && this.callbacks.onSelectPoi(b.poiId)
      );
    });

    // 4. POIs filtrados (Puertas, Deportes, Servicios, Alimentos, Salud, Estacionamientos)
    const pois = this.getFilteredPois();
    pois.forEach(poi => {
      if (poi.id === selId || poi.cat === 'edificios') return;
      const isMajor = poi.cat === 'puertas' || poi.id === 'poi-53' || poi.id === 'poi-64' || poi.id === 'poi-62' || poi.id === 'poi-admision' || poi.id === 'poi-banderas';
      if (overview && isFar && !isMajor && (isCompact || poi.cat !== 'estacionamientos')) return;
      if (overview && !isFar && poi.cat === 'alimentos' && poi.id.startsWith('poi-') && Number(poi.c) <= 12 && dist > 95) {
        // En vista media agrupamos o dejamos solo algunos para evitar aglomeración en Food Point
        if (poi.id !== 'poi-5' && poi.id !== 'poi-11') return;
      }

      const p = projectWorld(poi.pos[0], 2.9, poi.pos[1]);
      if (!p) return;
      const col = CATS[poi.cat]?.c || '#6E1322';
      const showLong = !overview || poi.cat === 'puertas' || poi.id === 'poi-admision' || poi.id === 'poi-cajas';
      const txt = showLong && !isFar ? `${poi.c} · ${poi.n}` : (poi.cat === 'puertas' ? (isCompact ? poi.c : poi.n.split(' (')[0]) : poi.c);

      placeBadge(
        `poi-${poi.id}`,
        p.sx,
        p.sy,
        txt,
        'pin-poi',
        col,
        false,
        () => this.callbacks.onSelectPoi && this.callbacks.onSelectPoi(poi.id)
      );
    });

    // Ocultar etiquetas no usadas en este cuadro
    this.labelPool.forEach((el, key) => {
      if (!visibleKeys.has(key)) el.style.display = 'none';
    });
  }

  animate() {
    requestAnimationFrame(this.animate);
    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    // Animación de vuelo suave de cámara
    if (this.flyAnim) {
      this.flyAnim.t += dt / this.flyAnim.dur;
      const u = Math.min(1, this.flyAnim.t);
      const ease = 1 - Math.pow(1 - u, 3);
      this.controls.target.lerpVectors(this.flyAnim.startTarget, this.flyAnim.endTarget, ease);
      this.camera.position.lerpVectors(this.flyAnim.startPos, this.flyAnim.endPos, ease);
      if (u >= 1) this.flyAnim = null;
    }

    this.controls.update();

    // Limitar objetivo dentro del área del campus
    this.controls.target.x = Math.max(-115, Math.min(115, this.controls.target.x));
    this.controls.target.z = Math.max(-100, Math.min(105, this.controls.target.z));
    this.controls.target.y = 0;

    // Animar chevrones de ruta peatonal
    if (this.routeChevrons.length) {
      this.routeChevrons.forEach(item => {
        const u = (item.offset + elapsed * 0.14) % 1;
        const pt = item.curve.getPointAt(u);
        const ahead = item.curve.getPointAt(Math.min(1, u + 0.015));
        item.mesh.position.set(pt.x, pt.y + 0.55, pt.z);
        item.mesh.lookAt(ahead.x, ahead.y + 0.55, ahead.z);
      });
    }

    // Pulso de ubicación "Estoy aquí"
    if (this.animatedOriginRing) {
      const p = (elapsed % 1.6) / 1.6;
      const s = 1 + p * 1.9;
      this.animatedOriginRing.scale.set(s, s, 1);
      this.animatedOriginRing.material.opacity = (1 - p) * 0.85;
    }

    // Pulso de piso/aula resaltada
    if (this.state.highlightFloor) {
      const entry = this.buildingGroups.get(this.state.highlightFloor.poiId);
      if (entry) {
        entry.floorHighlights.forEach(fh => {
          if (fh.mesh.visible) {
            fh.mesh.material.opacity = 0.42 + Math.sin(elapsed * 4.5) * 0.2;
          }
        });
      }
    }

    // Brillo sutil del agua de Alberca Olímpica
    if (this.animatedWater) {
      this.animatedWater.material.emissive.setHSL(0.55, 0.7, 0.08 + Math.sin(elapsed * 2) * 0.03);
    }

    this.renderer.render(this.scene, this.camera);
    this.syncLabels(elapsed);
    if (this.callbacks.onFrame) {
      this.callbacks.onFrame(this.getCameraMetrics());
    }
  }
}
