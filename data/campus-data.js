// Ciudad Universitaria UAG — Dataset Geográfico 2026 (Norte Real Arriba: +X Este, -Z Norte, +Z Sur)
// Fuentes integradas: Mapa Oficial CU UAG 2026 (1–69, E1–E11, A–N), Google Maps Satellite 2026 y UAG Media Hub 2026.

export const CATS = {
  edificios: {
    l: 'Edificios y Aulas',
    full: 'Edificios Académicos, Facultades y Aulas',
    c: '#6E1322',
    t: '#FFFFFF',
    d: 'Edificios A–N, Rectoría, Posgrados y localización de aulas por piso.'
  },
  aspirantes: {
    l: 'Ruta Aspirantes',
    full: 'Puntos Clave para Aspirantes y Primer Ingreso',
    c: '#D97706',
    t: '#FFFFFF',
    d: 'Admisión, UAG Solutions, Cajas, Biblioteca, Rectoría y sedes de facultades.'
  },
  servicios: {
    l: 'Servicios',
    full: 'Servicios Estudiantiles y Trámites',
    c: '#C98726',
    t: '#FFFFFF',
    d: 'Biblioteca Central, Admisión, Cajas, lockers, librería, banco y atención.'
  },
  centros: {
    l: 'Centros',
    full: 'Centros | Direcciones | Laboratorios',
    c: '#163F5E',
    t: '#FFFFFF',
    d: 'Centros tecnológicos, laboratorios especializados y direcciones académicas.'
  },
  auditorios: {
    l: 'Auditorios',
    full: 'Auditorios y Conferencias',
    c: '#4E545C',
    t: '#FFFFFF',
    d: 'Auditorios principales para congresos, charlas y eventos institucionales.'
  },
  alimentos: {
    l: 'Alimentos',
    full: 'Alimentos y Food Point',
    c: '#B3262E',
    t: '#FFFFFF',
    d: 'Cafeterías, restaurantes, Food Point Central, corredor D, OXXO y snacks.'
  },
  deportes: {
    l: 'Deportes',
    full: 'Distrito 3 de Marzo y Áreas Deportivas',
    c: '#5B7D1E',
    t: '#FFFFFF',
    d: 'Coliseo GNP, Estadio 23 de Octubre, Alberca Olímpica, Gimnasio, Tenis y Pádel.'
  },
  salud: {
    l: 'Salud',
    full: 'Servicios de Salud',
    c: '#138CA3',
    t: '#FFFFFF',
    d: 'Consultorios médicos, UPE y Laboratorios de Análisis Clínicos.'
  },
  estacionamientos: {
    l: 'Estacionamientos',
    full: 'Estacionamientos Campus',
    c: '#540A17',
    t: '#FFFFFF',
    d: 'Estacionamientos E1–E11 y accesos vehiculares sobre Av. Patria y Cto. Universitario.'
  },
  puertas: {
    l: 'Puertas',
    full: 'Puertas de Acceso',
    c: '#1F1B1D',
    t: '#FFFFFF',
    d: 'Accesos principales Puerta 1 (Sur) y Puerta 2 (Norte) sobre Av. Patria.'
  }
};

export const CAT_ORDER = [
  'edificios',
  'aspirantes',
  'servicios',
  'centros',
  'auditorios',
  'alimentos',
  'deportes',
  'salud',
  'estacionamientos',
  'puertas'
];

// Presets de cámara en coordenadas Three.js (+X Este, -Z Norte, +Z Sur)
export const PRESETS = [
  { id: 'overview', label: 'Norte 0° (General)', tx: 0, tz: 4, yaw: 0, pitch: 0.62, dist: 215, ori: '0' },
  { id: 'academic', label: 'Zona Académica', tx: -26, tz: 20, yaw: 0.12, pitch: 0.54, dist: 122, ori: '0' },
  { id: 'aspirante', label: 'Admisión y Rectoría', tx: -2, tz: 36, yaw: -0.18, pitch: 0.50, dist: 92, ori: '0' },
  { id: 'poniente', label: 'Arquitectura y Arte', tx: -72, tz: 32, yaw: 0.35, pitch: 0.52, dist: 96, ori: '0' },
  { id: 'food', label: 'Food Point', tx: -12, tz: 28, yaw: 0, pitch: 0.48, dist: 72, ori: '0' },
  { id: 'gates', label: 'Vista Av. Patria', tx: 8, tz: 6, yaw: -1.35, pitch: 0.50, dist: 205, ori: 'gates' },
  { id: 'sports', label: 'Distrito 3 de Marzo', tx: 62, tz: 2, yaw: -0.32, pitch: 0.52, dist: 132, ori: '0' }
];

// Tour guiado interactivo pensado para Aspirantes y Primer Ingreso
export const ASPIRANTE_TOUR = [
  {
    step: 1,
    poiId: 'gate-1',
    title: 'Llegada al Campus · Puerta 1',
    tip: 'Acceso principal Sur sobre Av. Patria (junto al Estadio 3 de Marzo y Estacionamiento E1).'
  },
  {
    step: 2,
    poiId: 'poi-admision',
    title: 'Admisión UAG y UAG Solutions',
    tip: 'En la planta baja de Biblioteca Central te orientan sobre carreras, becas, examen e inscripción.'
  },
  {
    step: 3,
    poiId: 'poi-cajas',
    title: 'Cajas y Pagos Universitarios',
    tip: 'A un costado de Biblioteca Central y UAG Solutions para cuotas y trámites de ingreso.'
  },
  {
    step: 4,
    poiId: 'poi-banderas',
    title: 'Plaza de las Banderas y Rectoría',
    tip: 'Corazón cívico y punto de encuentro central que conecta todos los edificios académicos.'
  },
  {
    step: 5,
    poiId: 'poi-5',
    title: 'Food Point Central',
    tip: 'Zona gastronómica renovada con cafeterías, alimentos, OXXO y áreas de convivencia.'
  },
  {
    step: 6,
    poiId: 'bld-E',
    title: 'Aulas Creativas y Edificios A–N',
    tip: 'Recorre los edificios académicos, Aulas Creativas (E-PB), Ingeniería (I) y Arquitectura (G).'
  },
  {
    step: 7,
    poiId: 'poi-53',
    title: 'Distrito 3 de Marzo y Deportes',
    tip: 'Estadio 3 de Marzo, Alberca Olímpica, Gimnasio de Pesas, 7 canchas de Tenis y canchas de Pádel.'
  }
];

// Catálogo de Aulas, Laboratorios y Espacios por Edificio (actualizado 2026)
export const BUILDING_DETAILS = {
  'bld-rectoria': {
    faculty: 'Gobierno Universitario y Oficinas Centrales',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['Vestíbulo Principal', 'Auditorio Dr. Luis Garibay Gutiérrez (28)', 'Dirección de Internacionalización (14)', 'Oficina UAG Alumni (15)'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['Rectoría y Vicerrectoría', 'Salas de Consejo Universitario', 'Centro de Profesores y Egresados (16)'] }
    ]
  },
  'poi-34': {
    faculty: 'Biblioteca Central "Dr. Fernando Banda" · Admisión · UAG Solutions',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['Admisión UAG (ala Poniente)', 'UAG Solutions (35)', 'Cajas y Pagos / Ennti (ala Oriente)', 'Thinking Room (33)', 'Amazon Locker (31) · Tintolocker (32)'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['Acervo General y Consulta', 'Salas de Lectura Colaborativa', 'Módulo de Préstamo'] },
      { id: 2, code: 'P2', name: '2do Piso', rooms: ['Biblioteca Digital y Hemeroteca', 'Cubículos de Estudio Silencioso'] }
    ]
  },
  'bld-A': {
    faculty: 'Facultad de Derecho',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['A-101 a A-112', 'Sala de Juicios Orales', 'Coordinación Facultad de Derecho'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['A-201 a A-212', 'Aulas Climatizadas con Pantallas Interactivas'] },
      { id: 2, code: 'P2', name: '2do Piso', rooms: ['A-301 a A-312', 'Seminarios de Derecho y Posgrado'] }
    ]
  },
  'bld-B': {
    faculty: 'Facultad de Humanidades y Centro Internacional de Idiomas',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['B-101 a B-116', 'Auditorio Hermann Neuberger (29)', 'Centro Internacional de Idiomas (27)', 'Enlace UAG–ASU (17)', 'Competitividad Estudiantil (18)'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['B-201 a B-216', 'Multimedia Center (2do nivel)', 'Laboratorios de Idiomas'] },
      { id: 2, code: 'P2', name: '2do Piso', rooms: ['B-301 a B-316', 'B-306 Unidad de Tutorías', 'Aulas de Humanidades'] }
    ]
  },
  'bld-C': {
    faculty: 'Facultad de Negocios',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['C-101 a C-112', 'Dirección Facultad de Negocios', 'Aulas de Administración y Finanzas'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['C-201 a C-212', 'Aulas de Mercadotecnia y Comercio Internacional'] },
      { id: 2, code: 'P2', name: '2do Piso', rooms: ['C-301 a C-312', 'Salas de Simulación de Negocios y Contaduría'] }
    ]
  },
  'bld-D': {
    faculty: 'Facultad de Psicología y Ciencias de la Salud',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['D-101 a D-110', 'UPE — Unidad de Pacientes en Estudio (69 · 7 consultorios)', 'Centro de Simulación Clínica (26)', 'Corredor Food Point D (9–12)'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['D-201 a D-212', 'Aulas de Psicología y Cámaras de Gesell'] },
      { id: 2, code: 'P2', name: '2do Piso', rooms: ['D-301 a D-310', 'Cubículos Académicos de Salud y Psicología'] }
    ]
  },
  'bld-E': {
    faculty: 'Instituto de Ciencias Exactas y Terrestres · Aulas Creativas',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['Aulas Creativas (3 salones modulares)', 'Aula E-111 (Lab. de Física e Ingeniería Estructural)', 'Auditorio Lic. Antonio Leaño Reyes (30)', 'Midoku Copiado (49)', 'E-101 a E-114'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['E-201 a E-214', 'Aulas de Matemáticas, Física y Ciencias Exactas'] },
      { id: 2, code: 'P2', name: '2do Piso', rooms: ['E-301 a E-314', 'E-306 Laboratorio de Investigación Química'] }
    ]
  },
  'bld-F': {
    faculty: 'Facultad de Ciencias Químicas y Laboratorios Médicos',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['F-101 a F-110', 'Laboratorios Médicos y Análisis Clínicos (68)', 'Laboratorios de Química Analítica'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['F-201 a F-210', 'Aulas de Ciencias Químicas y Bioquímica'] }
    ]
  },
  'bld-G': {
    faculty: 'Facultad de Arquitectura y Diseño',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['G-101 a G-116', 'Patio Central Edificio G', 'CTI — Tecnología en Iluminación e Innovación (23)', 'Ideal-Lab (47)', 'Mr. Pencil Papelería (48)'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['G-201 a G-216', 'Talleres de Diseño Arquitectónico y Maquetas'] },
      { id: 2, code: 'P2', name: '2do Piso', rooms: ['G-301 a G-316', 'Talleres de Diseño Industrial, Gráfico e Interiores'] }
    ]
  },
  'bld-H': {
    faculty: 'UAG Arte y Cultura · Escuela de Turismo',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['H-101 a H-114', 'Arte y Cultura UAG (21 · Música, Teatro y Danza)', 'Escuela de Turismo (ala Sur)', 'Laboratorios de Gastronomía y Hospitalidad'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['H-201 a H-214', 'Aulas de Turismo, Salones de Ensayo y Exposiciones'] }
    ]
  },
  'bld-I': {
    faculty: 'Facultad de Ingenierías (3 Naves)',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['I-101 a I-114', 'Laboratorio de Telemática (ala Poniente)', 'La Pecera — Centro de Cómputo (ala Oriente)'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['I-201 a I-214', 'Aulas de Mecatrónica, Software, Industrial y Civil'] },
      { id: 2, code: 'P2', name: '2do Piso', rooms: ['I-301 a I-314', 'Laboratorios de Electrónica y Redes'] }
    ]
  },
  'bld-J': {
    faculty: 'Incubadora de Negocios y Emprendimiento',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['J-101 a J-106', 'Incubadora de Negocios UAG (25)', 'Coworking de Emprendedores'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['J-201 a J-206', 'Salas de Mentoría y Proyectos'] }
    ]
  },
  'bld-N': {
    faculty: 'Talleres Poniente de Diseño e Ingeniería',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['N-101 a N-108', 'Talleres de Prototipado y Manufactura'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['N-201 a N-208', 'Aulas de Cómputo CAD/BIM'] }
    ]
  },
  'poi-posgrados': {
    faculty: 'UAG Posgrados (Maestrías, Doctorados y Especialidades)',
    floors: [
      { id: 0, code: 'PB', name: 'Planta Baja', rooms: ['Atención a Aspirantes de Posgrado', 'Recepción y Aulas Ejecutivas'] },
      { id: 1, code: 'P1', name: '1er Piso', rooms: ['Salones de Maestrías, MBA y Educación Continua'] }
    ]
  }
};

// Aulas y laboratorios buscables directamente por código o nombre
export const CLASSROOM_INDEX = [
  { code: 'E-111', label: 'Aula E-111 · Lab. de Física e Ingeniería Estructural', buildingId: 'bld-E', floor: 0, wing: 'Planta Baja, ala Central' },
  { code: 'E-306', label: 'Lab. 306 · Investigación Química', buildingId: 'bld-E', floor: 2, wing: '2do Piso (nivel 300)' },
  { code: 'AULAS CREATIVAS', label: 'Aulas Creativas (3 salones modulares)', buildingId: 'bld-E', floor: 0, wing: 'Planta Baja, Edificio E' },
  { code: 'B-306', label: 'B-306 · Unidad de Tutorías', buildingId: 'bld-B', floor: 2, wing: '2do Piso (nivel 300)' },
  { code: 'MULTIMEDIA CENTER', label: 'Multimedia Center (Idiomas y Cómputo)', buildingId: 'bld-B', floor: 1, wing: '1er Piso (segundo nivel), Edificio B' },
  { code: 'LA PECERA', label: 'La Pecera · Cómputo e Ingenierías', buildingId: 'bld-I', floor: 0, wing: 'Planta Baja, ala Oriente (Edificio I)' },
  { code: 'TELEMATICA', label: 'Laboratorio de Telemática', buildingId: 'bld-I', floor: 0, wing: 'Planta Baja, ala Poniente (Edificio I)' },
  { code: 'JUICIOS ORALES', label: 'Sala de Juicios Orales', buildingId: 'bld-A', floor: 0, wing: 'Planta Baja, Edificio A' },
  { code: 'CAMARA GESELL', label: 'Cámaras de Gesell · Psicología', buildingId: 'bld-D', floor: 1, wing: '1er Piso, Edificio D' },
  { code: 'TURISMO', label: 'Escuela de Turismo · Hospitalidad', buildingId: 'bld-H', floor: 0, wing: 'Ala Sur, Edificio H' }
];

// Nota: todas las posiciones están en coordenadas Three.js (+X Este, -Z Norte, +Z Sur)
export const DATA = {
  pois: [
    // Puertas
    {
      id: 'gate-1', c: 'P1', n: 'Puerta 1 (Acceso Sur · Av. Patria)', cat: 'puertas', asp: true,
      pos: [68.51, 82.24], br: 'Puerta 1', z: 'Borde Sureste · Av. Patria',
      d: 'Acceso vehicular y peatonal Sur sobre Av. Patria hacia Estadio 3 de Marzo, E1, Jardín Botánico y Posgrados.',
      kw: ['acceso', 'entrada', 'sur', 'patria', 'puerta 1', 'bienvenida']
    },
    {
      id: 'gate-2', c: 'P2', n: 'Puerta 2 (Acceso Norte · Av. Patria)', cat: 'puertas', asp: true,
      pos: [39.14, -59.23], br: 'Puerta 2', z: 'Borde Noreste · Av. Patria',
      d: 'Acceso vehicular y peatonal Norte sobre Av. Patria junto a Estacionamiento E8 Tecos UAG, Gimnasio y Alberca.',
      kw: ['acceso', 'entrada', 'norte', 'patria', 'puerta 2', 'tecos']
    },

    // Edificios Académicos Principales
    {
      id: 'bld-rectoria', c: 'Rectoría', n: 'Rectoría UAG', cat: 'edificios', asp: true,
      pos: [10.48, 27.8], br: 'Rectoría', z: 'Explanada Central · Av. Patria 1201',
      d: 'Sede principal de gobierno universitario, Auditorio Dr. Luis Garibay Gutiérrez (28), UAG Alumni (15) e Internacionalización (14).',
      kw: ['rectoria', 'rectoría', 'gobierno', 'administracion', 'garibay', 'central']
    },
    {
      id: 'bld-A', c: 'A', n: 'Edificio A · Facultad de Derecho', cat: 'edificios', asp: true,
      pos: [9.58, 1.09], br: 'Edificio A', z: 'Zona Académica Norte · Jardín de Derecho',
      d: 'Sede de la Facultad de Derecho con aulas A-101 a A-312 renovadas, aire acondicionado, pantallas interactivas y Salas de Juicios Orales.',
      kw: ['edificio a', 'derecho', 'abogado', 'leyes', 'juicios orales', 'jardin de derecho', 'aulas a']
    },
    {
      id: 'bld-B', c: 'B', n: 'Edificio B · Humanidades e Idiomas', cat: 'edificios', asp: true,
      pos: [0.5, 13.5], br: 'Edificio B', z: 'Zona Académica Central · Jardín de Humanidades',
      d: 'Edificio de techo blanco: Facultad de Humanidades, Centro Internacional de Idiomas (27), Auditorio Neuberger (29), Enlace UAG–ASU (17) y aulas B-101 a B-316.',
      kw: ['edificio b', 'humanidades', 'idiomas', 'ingles', 'asu', 'neuberger', 'tutorias', 'b-306', 'aulas b']
    },
    {
      id: 'bld-C', c: 'C', n: 'Edificio C · Facultad de Negocios', cat: 'edificios', asp: true,
      pos: [-16.5, -1.5], br: 'Edificio C', z: 'Zona Académica Norte · Frente a E6',
      d: 'Facultad de Negocios (Administración, Finanzas, Contaduría, Mercadotecnia y Comercio Internacional). Aulas C-101 a C-312.',
      kw: ['edificio c', 'negocios', 'administracion', 'finanzas', 'mercadotecnia', 'contaduria', 'comercio', 'aulas c']
    },
    {
      id: 'bld-D', c: 'D', n: 'Edificio D · Psicología y Salud', cat: 'edificios', asp: true,
      pos: [-33.39, 4.5], br: 'Edificio D', z: 'Zona Académica Centro-Poniente · Jardín de Psicología',
      d: 'Facultad de Psicología, UPE (69), Centro de Simulación Clínica (26) y corredor Food Point D (Limón y Chía). Aulas D-101 a D-310.',
      kw: ['edificio d', 'psicologia', 'psicología', 'salud', 'medicina', 'simulacion', 'upe', 'gesell', 'aulas d']
    },
    {
      id: 'bld-E', c: 'E', n: 'Edificio E · Ciencias Exactas y Aulas Creativas', cat: 'edificios', asp: true,
      pos: [-37.36, 23.5], br: 'Edificio E', z: 'Zona Académica Central-Poniente',
      d: 'Instituto de Ciencias Exactas y Terrestres, Aulas Creativas modulares (planta baja), Lab. de Física E-111, Lab. Química 306 y Auditorio Leaño Reyes (30).',
      kw: ['edificio e', 'aulas creativas', 'exactas', 'fisica', 'e-111', '306', 'auditorio', 'aulas e']
    },
    {
      id: 'bld-F', c: 'F', n: 'Edificio F · Ciencias Químicas', cat: 'edificios', asp: true,
      pos: [-61.5, 16.5], br: 'Edificio F', z: 'Zona Académica Poniente · Frente a E5',
      d: 'Facultad de Ciencias Químicas y Laboratorios Médicos de Análisis Clínicos (68). Aulas y laboratorios F-101 a F-210.',
      kw: ['edificio f', 'quimica', 'ciencias quimicas', 'bioquimica', 'laboratorios', 'aulas f']
    },
    {
      id: 'bld-G', c: 'G', n: 'Edificio G · Arquitectura y Diseño', cat: 'edificios', asp: true,
      pos: [-74.5, 28.5], br: 'Edificio G', z: 'Zona Académica Poniente',
      d: 'Facultad de Arquitectura y Diseño (Arquitectura, Diseño Industrial, Gráfico e Interiores) con patio central, CTI (23), Ideal-Lab (47) y Mr. Pencil (48).',
      kw: ['edificio g', 'arquitectura', 'diseno', 'diseño', 'industrial', 'grafico', 'interiores', 'cti', 'aulas g']
    },
    {
      id: 'bld-H', c: 'H', n: 'Edificio H · Arte, Cultura y Turismo', cat: 'edificios', asp: true,
      pos: [-69.4, 44.0], br: 'Edificio H', z: 'Zona Académica Suroeste',
      d: 'Sede de UAG Arte y Cultura (21 · música, teatro, danza) y Escuela de Turismo en el ala Sur. Aulas y estudios H-101 a H-214.',
      kw: ['edificio h', 'arte', 'cultura', 'turismo', 'gastronomia', 'musica', 'teatro', 'aulas h']
    },
    {
      id: 'bld-I', c: 'I', n: 'Edificio I · Facultad de Ingenierías', cat: 'edificios', asp: true,
      pos: [-41.83, 46.0], br: 'Edificio I', z: 'Zona Académica Suroeste · Plaza de las Banderas',
      d: 'Tres naves de la Facultad de Ingenierías (Software, Civil, Industrial, Mecatrónica, Biomédica), Lab. de Telemática (Poniente) y La Pecera (Oriente).',
      kw: ['edificio i', 'ingenieria', 'ingenierias', 'telematica', 'pecera', 'sistemas', 'software', 'civil', 'mecatronica', 'aulas i']
    },
    {
      id: 'bld-J', c: 'J', n: 'Edificio J · Incubadora de Negocios', cat: 'edificios',
      pos: [-60.47, -5.5], br: 'Edificio J', z: 'Límite Norte · Cto. Universitario y E10',
      d: 'Sede de la Incubadora de Negocios UAG (25) y aulas de emprendimiento e innovación empresarial J-101 a J-206.',
      kw: ['edificio j', 'incubadora', 'emprendimiento', 'negocios', 'aulas j']
    },
    {
      id: 'bld-N', c: 'N', n: 'Edificio N · Talleres Poniente', cat: 'edificios',
      pos: [-91.5, 27.0], br: 'Edificio N', z: 'Extremo Poniente · Junto a CPA y Edificio G',
      d: 'Aulas y talleres de prototipado, manufactura y cómputo especializado en el extremo Poniente del campus. Aulas N-101 a N-208.',
      kw: ['edificio n', 'talleres', 'prototipado', 'cad', 'aulas n']
    },
    {
      id: 'poi-posgrados', c: 'Posgr.', n: 'UAG Posgrados', cat: 'edificios', asp: true,
      pos: [74.0, 74.0], br: 'UAG Posgrados', z: 'Esquina Sureste · Cto. Universitario y Av. Patria',
      d: 'Sede de Maestrías, Doctorados, Especialidades y Educación Continua al sur del Estadio 3 de Marzo.',
      kw: ['posgrados', 'maestria', 'maestrias', 'doctorado', 'especialidad', 'mba']
    },

    // Nuevos Puntos Clave 2026 para Aspirantes y Plazas
    {
      id: 'poi-admision', c: 'Adm.', n: 'Admisión UAG', cat: 'servicios', asp: true,
      pos: [-16.8, 48.0], br: 'Biblioteca Central', z: 'Biblioteca Central · Ala Poniente',
      d: 'Módulo oficial de Admisión para aspirantes: información de licenciaturas, becas, examen de admisión y entrega de documentos.',
      kw: ['admision', 'admisiones', 'aspirantes', 'inscripcion', 'examen', 'becas', 'nuevo ingreso']
    },
    {
      id: 'poi-cajas', c: 'Cajas', n: 'Cajas y Pagos UAG (Ennti)', cat: 'servicios', asp: true,
      pos: [-4.2, 48.0], br: 'Biblioteca Central', z: 'Biblioteca Central · Ala Oriente',
      d: 'Ventanillas de Cajas para pago de trámites de admisión, colegiaturas, credenciales y Ennti.',
      kw: ['cajas', 'pagos', 'colegiatura', 'ennti', 'referencia', 'caja']
    },
    {
      id: 'poi-banderas', c: 'Plaza', n: 'Plaza de las Banderas', cat: 'servicios', asp: true,
      pos: [-23.0, 38.5], br: 'Explanada Central', z: 'Corazón del Campus · Frente a Biblioteca e I',
      d: 'Explanada cívica principal con asta bandera monumental, punto de encuentro para Open House, eventos y recorridos.',
      kw: ['plaza de las banderas', 'explanada', 'banderas', 'open house', 'recorrido']
    },
    {
      id: 'poi-telematica', c: 'Lab.', n: 'Lab. de Telemática y La Pecera', cat: 'centros',
      pos: [-41.8, 48.5], br: 'Edificio I', z: 'Edificio I · Planta Baja',
      d: 'Laboratorios de Ingeniería en Edificio I: Laboratorio de Telemática (ala Poniente) y centro de cómputo La Pecera (ala Oriente).',
      kw: ['telematica', 'la pecera', 'pecera', 'computo', 'redes', 'laboratorio', 'edificio i']
    },
    {
      id: 'poi-aulas-creativas', c: 'AC', n: 'Aulas Creativas UAG', cat: 'centros', asp: true,
      pos: [-44.5, 29.0], br: 'Edificio E', z: 'Edificio E · Planta Baja',
      d: 'Tres salones modulares interactivos de última generación para Arquitectura, Diseño Industrial, Gráfico e Interiores.',
      kw: ['aulas creativas', 'creativas', 'modular', 'arquitectura', 'diseno', 'edificio e']
    },
    {
      id: 'poi-oxxo', c: 'OXXO', n: 'OXXO Campus UAG', cat: 'alimentos',
      pos: [-12.2, 31.2], br: 'Food Point Central', z: 'Food Point Central',
      d: 'Tienda de conveniencia renovada en Ciudad Universitaria con snacks, bebidas, café andatti y servicios rápidos.',
      kw: ['oxxo', 'tienda', 'snacks', 'bebidas', 'food point']
    },
    {
      id: 'poi-rollo', c: 'Rollo', n: 'Rollo Factory / Elotes Vanessa', cat: 'alimentos',
      pos: [-29.0, 14.2], br: 'Corredor Psicología / Food Point D', z: 'Pasillo entre Edificio D y C',
      d: 'Opciones gastronómicas recientes en campus junto a Limón y Chía y el corredor del Edificio D.',
      kw: ['rollo factory', 'elotes vanessa', 'elotes', 'comida', 'snacks']
    },

    // Alimentos 1–13 (Oficial 2026)
    { id: 'poi-1', c: '1', n: 'Pan Comido', cat: 'alimentos', pos: [-5.61, 31.0], br: 'Food Point Central', z: 'Food Point Central', d: 'Panadería artesanal, sándwiches, desayunos y snacks en Food Point Central.', kw: ['pan', 'cafe', 'desayuno', 'comida', 'food point', '1'] },
    { id: 'poi-2', c: '2', n: 'El Tango', cat: 'alimentos', pos: [-5.35, 34.89], br: 'Food Point Central', z: 'Food Point Central', d: 'Cortes, empanadas argentinas y comida rápida en Food Point Central.', kw: ['tango', 'empanadas', 'comida', 'food point', '2'] },
    { id: 'poi-3', c: '3', n: 'Arroshito', cat: 'alimentos', pos: [-5.35, 38.9], br: 'Food Point Central', z: 'Food Point Central', d: 'Comida oriental, sushi y bowls de arroz en Food Point Central.', kw: ['arroz', 'sushi', 'oriental', 'comida', 'food point', '3'] },
    { id: 'poi-4', c: '4', n: 'Fries Avenue', cat: 'alimentos', pos: [-9.93, 38.49], br: 'Food Point Central', z: 'Food Point Central', d: 'Papas preparadas, boneless y hamburguesas en Food Point Central.', kw: ['papas', 'fries', 'hamburguesa', 'comida', 'food point', '4'] },
    { id: 'poi-5', c: '5', n: 'Flor de Córdoba', cat: 'alimentos', asp: true, pos: [-9.93, 34.5], br: 'Food Point Central', z: 'Food Point Central', d: 'Barra de café de especialidad, tés y bebidas frías en Food Point Central.', kw: ['cafe', 'cafeteria', 'bebidas', 'postre', 'flor de cordoba', '5'] },
    { id: 'poi-6', c: '6', n: 'Tofo Pizza', cat: 'alimentos', pos: [-9.93, 30.75], br: 'Food Point Central', z: 'Food Point Central', d: 'Pizzas artesanales recién horneadas en Food Point Central.', kw: ['pizza', 'italiana', 'comida', 'food point', '6'] },
    { id: 'poi-7', c: '7', n: 'Fresca la Wita', cat: 'alimentos', pos: [-14.38, 32.79], br: 'Food Point Central', z: 'Food Point Central', d: 'Ensaladas, bowls saludables y fruta fresca en Food Point Central.', kw: ['ensalada', 'saludable', 'fruta', 'comida', '7'] },
    { id: 'poi-8', c: '8', n: 'El Rol Alapane', cat: 'alimentos', pos: [-14.38, 36.89], br: 'Food Point Central', z: 'Food Point Central', d: 'Roles de canela, pan dulce y repostería en Food Point Central.', kw: ['rol', 'pan', 'postre', 'food point', '8'] },
    { id: 'poi-9', c: '9', n: 'Snack Delicias', cat: 'alimentos', pos: [-28.56, 16.04], br: 'Food Point Edificio D', z: 'Corredor Edificio D', d: 'Snacks, botanas y bebidas rápidas junto al Edificio D.', kw: ['snack', 'dulces', 'botana', 'comida', '9'] },
    { id: 'poi-10', c: '10', n: 'Dulce Estación', cat: 'alimentos', pos: [-27.85, 11.71], br: 'Food Point Edificio D', z: 'Corredor Edificio D', d: 'Postres, crepas, nieve y bebidas dulces junto al Edificio D.', kw: ['dulce', 'postre', 'crepas', 'nieve', '10'] },
    { id: 'poi-11', c: '11', n: 'Limón y Chía', cat: 'alimentos', pos: [-28.18, 7.65], br: 'Food Point Edificio D', z: 'Corredor Edificio D · Psicología', d: 'Aguas frescas, jugos naturales, bowls y opciones ligeras junto a Psicología y Negocios.', kw: ['agua', 'jugo', 'saludable', 'bebida', 'limon y chia', '11'] },
    { id: 'poi-12', c: '12', n: 'Carreta de Mar', cat: 'alimentos', pos: [-28.18, 3.28], br: 'Food Point Edificio D', z: 'Corredor Edificio D', d: 'Mariscos, ceviches frescos y tostadas junto al Edificio D.', kw: ['mariscos', 'ceviche', 'tostadas', 'comida', '12'] },
    { id: 'poi-13', c: '13', n: 'Tacos Jorgillo', cat: 'alimentos', pos: [-51.25, 28.63], br: 'Zona Edificio E', z: 'Costado Poniente Edificio E', d: 'Tradicionales tacos de canasta y comida rápida junto al Edificio E.', kw: ['tacos', 'jorgillo', 'mexicana', 'comida', '13'] },

    // Centros | Direcciones | Oficinas 14–27
    { id: 'poi-14', c: '14', n: 'Dirección de Internacionalización', cat: 'centros', pos: [20.93, 22.03], br: 'Rectoría', z: 'Rectoría · Lado Oriente', d: 'Movilidad estudiantil, intercambios académicos en +20 países y programas internacionales.', kw: ['internacional', 'intercambio', 'movilidad', '14'] },
    { id: 'poi-15', c: '15', n: 'Oficina UAG Alumni', cat: 'centros', pos: [16.25, 21.54], br: 'Rectoría', z: 'Rectoría · Lado Oriente', d: 'Vinculación, capítulos profesionales y red de egresados UAG.', kw: ['egresados', 'alumni', 'exalumnos', '15'] },
    { id: 'poi-16', c: '16', n: 'Centro de Profesores y Egresados', cat: 'centros', pos: [0.92, 23.06], br: 'Zona Rectoría / Edificio B', z: 'Entre Rectoría y Edificio B', d: 'Atención, salas de encuentro y servicios para docentes y egresados.', kw: ['profesores', 'docentes', 'egresados', '16'] },
    { id: 'poi-17', c: '17', n: 'Oficina de Enlace UAG – ASU', cat: 'centros', asp: true, pos: [-7.34, 19.57], br: 'Edificio B', z: 'Edificio B · Humanidades', d: 'Alianza académica internacional UAG con Arizona State University (doble titulación y programas globales).', kw: ['asu', 'arizona', 'enlace', 'internacional', 'doble titulacion', '17'] },
    { id: 'poi-18', c: '18', n: 'Centro de Competitividad Estudiantil', cat: 'centros', pos: [-11.45, 20.9], br: 'Edificio B', z: 'Edificio B · Explanada', d: 'Desarrollo profesional, bolsa de trabajo, prácticas profesionales y empleabilidad.', kw: ['competitividad', 'empleo', 'practicas', 'bolsa de trabajo', '18'] },
    { id: 'poi-19', c: '19', n: 'CTIC (Tecnologías de Información)', cat: 'centros', pos: [-52.2, 59.88], br: 'Zona Suroeste (junto a E2)', z: 'Zona Suroeste · Junto a E2', d: 'Centro de Tecnologías de la Información y Comunicación: infraestructura digital y soporte tecnológico.', kw: ['ctic', 'sistemas', 'soporte', 'tecnologia', 'computo', '19'] },
    { id: 'poi-20', c: '20', n: 'CIDI (Investigación e Innovación)', cat: 'centros', pos: [-53.69, 70.13], br: 'Zona Suroeste (límite Sur)', z: 'Perímetro Sur · Cto. Universitario', d: 'Centro de Investigación, Desarrollo e Innovación científica y tecnológica.', kw: ['cidi', 'investigacion', 'innovacion', '20'] },
    { id: 'poi-21', c: '21', n: 'Arte y Cultura UAG', cat: 'centros', pos: [-67.14, 48.31], br: 'Edificio H', z: 'Edificio H · Suroeste', d: 'Talleres artísticos, música, danza folclórica, teatro, artes plásticas y eventos culturales.', kw: ['arte', 'cultura', 'musica', 'teatro', 'danza', 'talleres', '21'] },
    { id: 'poi-22', c: '22', n: 'CITSIA (Salud e Ingeniería Aplicada)', cat: 'centros', pos: [-95.92, 42.64], br: 'Extremo Poniente', z: 'Extremo Poniente · Junto a H', d: 'Centro de Innovación Tecnológica en Salud e Ingeniería Aplicada (Lab. de Análisis de Movimiento y Dispositivos Médicos).', kw: ['citsia', 'ingenieria', 'salud', 'biomedica', 'innovacion', '22'] },
    { id: 'poi-23', c: '23', n: 'CTI (Tecnología e Iluminación)', cat: 'centros', pos: [-75.48, 22.03], br: 'Edificio G', z: 'Edificio G · Planta Baja', d: 'Centro de Tecnología e Innovación y Centro de Tecnología en Iluminación (Arquitectura y Diseño).', kw: ['cti', 'iluminacion', 'tecnologia', 'edificio g', '23'] },
    { id: 'poi-24', c: '24', n: 'Centro de Producción Audiovisual (CPA)', cat: 'centros', asp: true, pos: [-96.76, 30.29], br: 'CPA · Extremo Poniente', z: 'Extremo Poniente · Junto a N', d: 'Estudios profesionales de televisión, cabinas de radio, fotografía, cine y producción multimedia.', kw: ['cpa', 'audiovisual', 'video', 'radio', 'tv', 'comunicacion', 'cine', '24'] },
    { id: 'poi-25', c: '25', n: 'Incubadora de Negocios UAG', cat: 'centros', pos: [-52.28, -12.09], br: 'Edificio J', z: 'Edificio J · Límite Norte', d: 'Impulso a emprendedores, startups universitarias, mentoría y desarrollo de empresas.', kw: ['incubadora', 'emprendimiento', 'negocios', 'startup', '25'] },
    { id: 'poi-26', c: '26', n: 'Centro de Simulación Clínica', cat: 'centros', asp: true, pos: [-47.37, 3.6], br: 'Edificio D', z: 'Edificio D · Costado Poniente', d: 'Simulación clínica de alta fidelidad y prácticas hospitalarias para Ciencias de la Salud.', kw: ['simulacion', 'medicina', 'clinica', 'salud', 'enfermeria', '26'] },
    { id: 'poi-27', c: '27', n: 'Centro Internacional de Idiomas', cat: 'centros', pos: [-4.73, 10.56], br: 'Edificio B', z: 'Edificio B · Costado Norte', d: 'Cursos y certificaciones oficiales de inglés y otros idiomas para alumnos y aspirantes.', kw: ['idiomas', 'ingles', 'lenguas', 'toefl', '27'] },

    // Auditorios 28–30
    { id: 'poi-28', c: '28', n: 'Auditorio Dr. Luis Garibay Gutiérrez', cat: 'auditorios', pos: [18.74, 26.92], br: 'Rectoría', z: 'Rectoría · Ala Oriente', d: 'Auditorio principal de Rectoría para conferencias magistrales, ceremonias e inducciones.', kw: ['auditorio', 'garibay', 'rectoria', 'conferencias', '28'] },
    { id: 'poi-29', c: '29', n: 'Auditorio Hermann Neuberger', cat: 'auditorios', pos: [-0.46, 8.63], br: 'Edificio B', z: 'Edificio B · Ala Noreste', d: 'Auditorio en Edificio B sede de simposios académicos, charlas de bienvenida y paneles.', kw: ['auditorio', 'neuberger', 'conferencias', 'edificio b', '29'] },
    { id: 'poi-30', c: '30', n: 'Auditorio Lic. Antonio Leaño Reyes', cat: 'auditorios', pos: [-41.34, 28.63], br: 'Edificio E', z: 'Edificio E · Costado Sur', d: 'Auditorio emblemático (antes Aula Magna) junto al Edificio E para congresos y eventos.', kw: ['auditorio', 'leano', 'aula magna', 'conferencias', 'edificio e', '30'] },

    // Servicios 31–52
    { id: 'poi-31', c: '31', n: 'Amazon Locker', cat: 'servicios', pos: [-12.08, 41.67], br: 'Biblioteca Central', z: 'Explanada Biblioteca Central', d: 'Casilleros inteligentes de entrega y recolección de paquetes Amazon.', kw: ['amazon', 'locker', 'paquetes', '31'] },
    { id: 'poi-32', c: '32', n: 'Tintolocker (tintorería y lavandería)', cat: 'servicios', pos: [-5.66, 42.5], br: 'Biblioteca Central', z: 'Explanada Biblioteca Central', d: 'Servicio automatizado 24/7 de tintorería y lavandería en campus.', kw: ['tintoreria', 'lavanderia', 'locker', '32'] },
    { id: 'poi-33', c: '33', n: 'Thinking Room', cat: 'servicios', pos: [-16.51, 41.67], br: 'Biblioteca Central', z: 'Explanada Biblioteca Central', d: 'Espacio colaborativo para estudio en equipo, ideación y trabajo académico.', kw: ['thinking', 'estudio', 'salas', 'coworking', '33'] },
    { id: 'poi-34', c: '34', n: 'Biblioteca Central "Dr. Fernando Banda"', cat: 'servicios', asp: true, pos: [-11.5, 47.5], br: 'Biblioteca Central', z: 'Al Sur de Rectoría · Centro del Campus', d: 'Biblioteca Central con acervos impresos y digitales, salas de estudio, Admisión (Poniente) y Cajas (Oriente).', kw: ['biblioteca', 'fernando banda', 'libros', 'estudio', 'admision', 'cajas', '34'] },
    { id: 'poi-35', c: '35', n: 'UAG Solutions (Atención Estudiantil)', cat: 'servicios', asp: true, pos: [-9.49, 52.17], br: 'Biblioteca Central', z: 'Edificio Biblioteca · Ala Sur', d: 'Ventanilla integral de atención, trámites escolares, constancias, credenciales e información a aspirantes.', kw: ['uag solutions', 'tramites', 'inscripciones', 'atencion', 'solutions', '35'] },
    { id: 'poi-36', c: '36', n: 'Recursos Humanos', cat: 'servicios', pos: [-16.66, 68.73], br: 'Zona Sur (junto a Biblioteca)', z: 'Perímetro Sur · Cto. Universitario', d: 'Dirección de Recursos Humanos y atención a colaboradores en el límite Sur.', kw: ['rrhh', 'recursos humanos', 'personal', '36'] },
    { id: 'poi-37', c: '37', n: 'Activos Fijos', cat: 'servicios', pos: [-5.68, 68.05], br: 'Zona Sur', z: 'Perímetro Sur · Cto. Universitario', d: 'Dirección General de Activos Fijos y control patrimonial.', kw: ['activos', 'inventario', 'activos fijos', '37'] },
    { id: 'poi-38', c: '38', n: 'Protección Civil y Seguridad', cat: 'servicios', pos: [-0.69, 67.24], br: 'Zona Sur', z: 'Perímetro Sur · Cto. Universitario', d: 'Unidad de Protección Civil, vigilancia y atención de emergencias del campus.', kw: ['proteccion civil', 'seguridad', 'emergencias', '38'] },
    { id: 'poi-39', c: '39', n: 'Jardín Botánico UAG', cat: 'servicios', pos: [45.25, 86.53], br: 'Perímetro Sur · Cto. Universitario', z: 'Zona Sur · Hacia Puerta 1', d: 'Área ecológica y colección botánica en el cinturón verde sur de Ciudad Universitaria.', kw: ['jardin', 'botanico', 'plantas', 'naturaleza', 'ecologia', '39'] },
    { id: 'poi-40', c: '40', n: 'Dirección de Asistencia Social', cat: 'servicios', pos: [81.83, 89.03], br: 'Extremo Sureste · Av. Patria', z: 'Extremo Sureste · Junto a Puerta 1', d: 'Oficina de Asistencia Social, apoyo comunitario y vinculación junto a Puerta 1.', kw: ['asistencia social', 'apoyo', '40'] },
    { id: 'poi-41', c: '41', n: 'JUZE (renta de cargadores)', cat: 'servicios', pos: [-23.66, 32.44], br: 'Corredor Biblioteca – Edificio E', z: 'Explanada Central', d: 'Estación de renta de baterías portátiles para smartphone.', kw: ['juze', 'cargador', 'bateria', 'celular', '41'] },
    { id: 'poi-42', c: '42', n: 'UAG Editorial', cat: 'servicios', pos: [-16.9, 29.37], br: 'Explanada Central', z: 'Explanada Plaza de las Banderas', d: 'Editorial universitaria y tienda de publicaciones académicas UAG.', kw: ['editorial', 'libros', 'publicaciones', '42'] },
    { id: 'poi-43', c: '43', n: 'Librerías Gonvill', cat: 'servicios', pos: [-17.26, 24.59], br: 'Explanada Central', z: 'Explanada Central · Entre B y E', d: 'Librería y papelería especializada en libros de texto y material académico.', kw: ['gonvill', 'libreria', 'libros', '43'] },
    { id: 'poi-44', c: '44', n: 'UAG Store', cat: 'servicios', asp: true, pos: [-18.25, 18.14], br: 'Explanada Central', z: 'Explanada Central · Junto a Edificio B', d: 'Tienda oficial de sudaderas, playeras, artículos y souvenirs UAG Tecos.', kw: ['store', 'tienda', 'ropa', 'souvenirs', 'merch', '44'] },
    { id: 'poi-45', c: '45', n: 'Banco Santander', cat: 'servicios', pos: [-13.52, 17.19], br: 'Explanada Central / Edificio B', z: 'Explanada Central · Junto a Edificio B', d: 'Sucursal bancaria Santander y cajeros automáticos (ATM) dentro del campus.', kw: ['banco', 'santander', 'cajero', 'atm', '45'] },
    { id: 'poi-46', c: '46', n: 'Foto Estudio UAG', cat: 'servicios', pos: [-16.56, 14.02], br: 'Explanada Central / Edificio B', z: 'Junto a Edificio B', d: 'Estudio fotográfico para credenciales estudiantiles, trámites y retratos académicos.', kw: ['foto', 'estudio', 'credencial', 'fotografia', '46'] },
    { id: 'poi-47-central', c: '47', n: 'Ideal-Lab (Zona Central)', cat: 'servicios', pos: [-8.93, 25.72], br: 'Explanada Food Point', z: 'Explanada Central', d: 'Módulo Ideal-Lab de impresión digital y diseño en la explanada central.', kw: ['ideal-lab', 'impresion', 'diseno', '47'] },
    { id: 'poi-47-g', c: '47', n: 'Ideal-Lab (Edificio G)', cat: 'servicios', pos: [-69.55, 27.84], br: 'Edificio G', z: 'Edificio G · Arquitectura', d: 'Centro Ideal-Lab de ploteo, corte láser e impresión arquitectónica en Edificio G.', kw: ['ideal-lab', 'ploteo', 'corte laser', 'impresion', 'edificio g', '47'] },
    { id: 'poi-48', c: '48', n: 'Mr. Pencil (papelería)', cat: 'servicios', pos: [-69.64, 32.81], br: 'Edificio G', z: 'Edificio G · Arquitectura', d: 'Papelería especializada en dibujo técnico, maquetas y útiles en Edificio G.', kw: ['papeleria', 'mr pencil', 'maquetas', 'dibujo', '48'] },
    { id: 'poi-49', c: '49', n: 'Midoku (centro de copiado)', cat: 'servicios', pos: [-21.07, 21.46], br: 'Edificio E / Explanada', z: 'Frente a Edificio E y D', d: 'Centro de copiado, impresión, engargolado y ploteo estudiantil.', kw: ['copias', 'impresion', 'midoku', 'ploteo', '49'] },
    { id: 'poi-50', c: '50', n: 'Vivero UAG', cat: 'servicios', pos: [58.09, -79.3], br: 'Zona Noreste (exterior Puerta 2)', z: 'Perímetro Norte · Av. Patria', d: 'Vivero universitario al exterior norte junto a Puerta 2.', kw: ['vivero', 'plantas', '50'] },
    { id: 'poi-51', c: '51', n: 'Almacén General', cat: 'servicios', pos: [66.54, -83.79], br: 'Zona Noreste (exterior Puerta 2)', z: 'Perímetro Norte · Av. Patria', d: 'Almacén general de suministros y logística universitaria.', kw: ['almacen', 'bodega', '51'] },
    { id: 'poi-52', c: '52', n: 'Planta Física', cat: 'servicios', pos: [64.55, -87.32], br: 'Zona Noreste (exterior Puerta 2)', z: 'Perímetro Norte · Av. Patria', d: 'Oficinas de mantenimiento, infraestructura y Planta Física UAG.', kw: ['planta fisica', 'mantenimiento', '52'] },

    // Áreas Deportivas 53–66 (actualizado Distrito 3 de Marzo Sept–Dic 2026)
    { id: 'poi-53', c: '53', n: 'Estadio 3 de Marzo / Coliseo GNP Seguros', cat: 'deportes', asp: true, pos: [80.99, 35.43], br: 'Distrito 3 de Marzo', z: 'Borde Este · Av. Patria', d: 'Emblemático Estadio 3 de Marzo (Coliseo GNP Seguros) para futbol profesional, eventos masivos y Distrito 3 de Marzo.', kw: ['estadio 3 de marzo', '3 de marzo', 'coliseo', 'gnp', 'estadio', 'distrito', '53'] },
    { id: 'poi-54', c: '54', n: 'Canchas de Futbol (2, 3, 4, 5, 6, 7)', cat: 'deportes', pos: [54.96, 32.44], br: 'Zona Deportiva Sur-Este', z: 'Entre E1 y Estadio 3 de Marzo', d: 'Complejo de 6 canchas reglamentarias de futbol soccer para selecciones Tecos y torneos internos.', kw: ['futbol', 'soccer', 'canchas', '54'] },
    { id: 'poi-55', c: '55', n: 'Canchas de Pádel / Frontón', cat: 'deportes', pos: [51.65, -0.46], br: 'Zona Deportiva Central', z: 'Junto a Canchas de Tenis y Crossfit', d: 'Zona renovada 2026: reconversión de canchas de frontón a 4 canchas de pádel con equipamiento Adidas.', kw: ['padel', 'pádel', 'fronton', 'raqueta', '55'] },
    { id: 'poi-56', c: '56', n: 'Canchas de Tenis (7 canchas)', cat: 'deportes', pos: [35.0, -8.0], br: 'Zona Deportiva Central', z: 'Frente a E6, E7 y Bienestar Estudiantil', d: 'Complejo renovado de 7 canchas de tenis iluminadas con nuevos pisos y andadores (2026).', kw: ['tenis', 'raqueta', 'canchas', '56'] },
    { id: 'poi-57', c: '57', n: 'Museo Teco', cat: 'deportes', pos: [69.38, 16.11], br: 'Distrito 3 de Marzo', z: 'Costado Norte del Estadio 3 de Marzo', d: 'Museo histórico del club y trayectoria deportiva de Tecos UAG.', kw: ['museo', 'teco', 'tecos', 'historia', '57'] },
    { id: 'poi-58', c: '58', n: 'Área de Crossfit', cat: 'deportes', pos: [52.75, 4.86], br: 'Zona Deportiva Central', z: 'Junto a Cancha de Pádel y Tenis', d: 'Zona al aire libre de entrenamiento funcional y crossfit universitario.', kw: ['crossfit', 'entrenamiento', 'ejercicio', '58'] },
    { id: 'poi-59', c: '59', n: 'Canchas de Basquetbol', cat: 'deportes', pos: [74.0, 6.5], br: 'Zona Deportiva Este', z: 'Al Norte del Estadio 3 de Marzo', d: 'Canchas exteriores acondicionadas e iluminadas de basquetbol.', kw: ['basquetbol', 'basketball', 'cancha', '59'] },
    { id: 'poi-60', c: '60', n: 'Futbol Rápido y Béisbol', cat: 'deportes', pos: [58.34, -13.56], br: 'Zona Deportiva Norte', z: 'Junto a Alberca Olímpica', d: 'Canchas iluminadas de futbol rápido y campo multideportivo.', kw: ['futbol rapido', 'beisbol', 'cancha', '60'] },
    { id: 'poi-61', c: '61', n: 'Cancha de Voleibol de Playa', cat: 'deportes', pos: [48.19, -17.62], br: 'Zona Deportiva Norte', z: 'Al Sur de Alberca Olímpica', d: 'Cancha profesional de arena para voleibol de playa.', kw: ['voleibol', 'playa', 'arena', '61'] },
    { id: 'poi-62', c: '62', n: 'Estadio de Futbol Americano 23 de Octubre', cat: 'deportes', pos: [77.03, -45.1], br: 'Zona Deportiva Noreste', z: 'Borde Noreste · Av. Patria', d: 'Estadio 23 de Octubre de futbol americano Tecos UAG con pasto sintético e iluminación.', kw: ['futbol americano', 'estadio', '23 de octubre', 'tecos', 'tochito', '62'] },
    { id: 'poi-63', c: '63', n: 'Cancha de Softbol', cat: 'deportes', pos: [70.56, -68.39], br: 'Zona Deportiva Noreste', z: 'Extremo Noreste · Junto a Puerta 2', d: 'Campo de softbol al norte del Estadio 23 de Octubre.', kw: ['softbol', 'beisbol', 'diamante', '63'] },
    { id: 'poi-64', c: '64', n: 'Alberca Olímpica y Canchas Tochito', cat: 'deportes', pos: [51.5, -35.5], br: 'Zona Deportiva Noreste', z: 'Junto al Gimnasio Universitario', d: 'Alberca Olímpica al aire libre con 10 carriles, fosa y canchas iluminadas de futbol flag / tochito.', kw: ['alberca', 'natacion', 'olimpica', 'tochito', 'flag', '64'] },
    { id: 'poi-65', c: '65', n: 'FEJ y DAE (Bienestar Estudiantil)', cat: 'deportes', pos: [38.15, -30.46], br: 'Zona Deportiva Noreste', z: 'Sur del Gimnasio Universitario', d: 'Oficinas de Formación Estudiantil, Federación de Estudiantes (FEJ) y Dirección de Asuntos Estudiantiles (DAE).', kw: ['fej', 'dae', 'bienestar estudiantil', 'deportes', 'clubes', '65'] },
    { id: 'poi-66', c: '66', n: 'Gimnasio Universitario y Pesas', cat: 'deportes', pos: [38.06, -41.08], br: 'Zona Deportiva Noreste', z: 'Junto a Puerta 2 y E7', d: 'Gimnasio Universitario cubierto y nuevo Gimnasio de Pesas renovado en 2026.', kw: ['gimnasio', 'gym', 'pesas', 'basquetbol', '66'] },
    { id: 'soccer-2', c: 'C2', n: 'Cancha de Futbol 2', cat: 'deportes', pos: [54.78, 48.22], br: 'Canchas de Futbol (54)', z: 'Zona Deportiva Sur', d: 'Cancha de futbol soccer número 2.', kw: ['futbol', 'cancha 2', '54'] },
    { id: 'soccer-3', c: 'C3', n: 'Cancha de Futbol 3', cat: 'deportes', pos: [54.17, 19.09], br: 'Canchas de Futbol (54)', z: 'Zona Deportiva Centro', d: 'Cancha de futbol soccer número 3.', kw: ['futbol', 'cancha 3', '54'] },
    { id: 'soccer-4', c: 'C4', n: 'Cancha de Futbol 4', cat: 'deportes', pos: [35.3, 50.67], br: 'Canchas de Futbol (54)', z: 'Zona Deportiva Sur', d: 'Cancha de futbol soccer número 4.', kw: ['futbol', 'cancha 4', '54'] },
    { id: 'soccer-5', c: 'C5', n: 'Cancha de Futbol 5', cat: 'deportes', pos: [34.81, 18.26], br: 'Canchas de Futbol (54)', z: 'Zona Deportiva Centro', d: 'Cancha de futbol soccer número 5.', kw: ['futbol', 'cancha 5', '54'] },
    { id: 'soccer-6', c: 'C6', n: 'Cancha de Futbol 6', cat: 'deportes', pos: [81.29, 71.35], br: 'Canchas de Futbol (54)', z: 'Junto a Puerta 1', d: 'Cancha de futbol soccer número 6 junto a Puerta 1.', kw: ['futbol', 'cancha 6', '54'] },
    { id: 'soccer-7', c: 'C7', n: 'Cancha de Futbol 7', cat: 'deportes', pos: [55.7, 69.74], br: 'Canchas de Futbol (54)', z: 'Junto a Puerta 1 y E1', d: 'Cancha de futbol soccer número 7.', kw: ['futbol', 'cancha 7', '54'] },

    // Servicios de Salud 67–69 + Consultorio P.M.C.
    { id: 'poi-67', c: '67', n: 'Consultorio Médico UAG', cat: 'salud', pos: [-10.77, 68.33], br: 'Zona Sur (junto a Biblioteca)', z: 'Perímetro Sur · Cto. Universitario', d: 'Atención médica primaria, primeros auxilios y urgencias menores para estudiantes y visitantes.', kw: ['medico', 'doctor', 'consultorio', 'enfermeria', 'salud', '67'] },
    { id: 'poi-68', c: '68', n: 'Laboratorios Médicos y Clínicos', cat: 'salud', pos: [-56.54, 13.01], br: 'Edificio F · Planta Baja', z: 'Entre Edificio F y E5', d: 'Laboratorio de Análisis Clínicos UAG abierto a comunidad universitaria y público general.', kw: ['laboratorios', 'analisis clinicos', 'sangre', 'medicos', '68'] },
    { id: 'poi-69', c: '69', n: 'UPE (Unidad de Pacientes en Estudios)', cat: 'salud', pos: [-38.21, 4.5], br: 'Edificio D · Planta Baja', z: 'Edificio D · Planta Baja', d: 'Unidad médica de 7 consultorios atendida por especialistas de Medicina UAG.', kw: ['upe', 'pacientes', 'consultorios', 'medicina', 'salud', '69'] },
    { id: 'poi-pmc', c: 'PMC', n: 'Consultorio UAG P.M.C.', cat: 'salud', pos: [56.0, -8.5], br: 'Zona Deportiva Central', z: 'Oriente de Canchas de Tenis', d: 'Atención médica deportiva y primeros auxilios en el área de canchas.', kw: ['pmc', 'consultorio', 'deportivo', 'salud'] },

    // Estacionamientos E1–E11
    { id: 'park-E1', c: 'E1', n: 'Estacionamiento 1 (E1)', cat: 'estacionamientos', pos: [12.5, 51.14], br: 'E1', z: 'Zona Sur · Entre Rectoría, Biblioteca y Puerta 1', d: 'Estacionamiento 1 amplio para visitantes, Rectoría, Biblioteca Central y Admisión (acceso por Puerta 1).', kw: ['estacionamiento', 'parking', 'auto', 'e1', 'visitas'] },
    { id: 'park-E2', c: 'E2', n: 'Estacionamiento 2 (E2)', cat: 'estacionamientos', pos: [-41.63, 57.37], br: 'E2', z: 'Zona Suroeste · Junto a Edificio I y CTIC', d: 'Estacionamiento 2 frente al Edificio I (Ingenierías) y CTIC.', kw: ['estacionamiento', 'parking', 'e2'] },
    { id: 'park-E3', c: 'E3', n: 'Estacionamiento 3 (E3)', cat: 'estacionamientos', pos: [-69.7, 58.53], br: 'E3', z: 'Zona Suroeste · Junto a Edificio H', d: 'Estacionamiento 3 junto a Arte y Cultura, Turismo y CITSIA.', kw: ['estacionamiento', 'parking', 'e3'] },
    { id: 'park-E4', c: 'E4', n: 'Estacionamiento 4 (E4)', cat: 'estacionamientos', pos: [-86.27, 7.86], br: 'E4', z: 'Zona Poniente · Junto a Edificio G y F', d: 'Estacionamiento 4 para Arquitectura, Ciencias Químicas y CPA.', kw: ['estacionamiento', 'parking', 'e4'] },
    { id: 'park-E5', c: 'E5', n: 'Estacionamiento 5 (E5)', cat: 'estacionamientos', pos: [-63.35, 5.36], br: 'E5', z: 'Zona Norponiente · Frente a Edificio F', d: 'Estacionamiento 5 frente a Ciencias Químicas y Edificio D.', kw: ['estacionamiento', 'parking', 'e5'] },
    { id: 'park-E6', c: 'E6', n: 'Estacionamiento 6 (E6)', cat: 'estacionamientos', pos: [-3.62, -16.06], br: 'E6', z: 'Zona Norte-Central · Frente a Edificio A y C', d: 'Estacionamiento 6 paralelo a Derecho (A) y Negocios (C) sobre Cto. Universitario.', kw: ['estacionamiento', 'parking', 'e6'] },
    { id: 'park-E7', c: 'E7', n: 'Estacionamiento 7 (E7)', cat: 'estacionamientos', pos: [29.71, -27.71], br: 'E7', z: 'Zona Noreste · Junto a Gimnasio y Tenis', d: 'Estacionamiento 7 entre Tenis, FEJ/DAE y Gimnasio Universitario.', kw: ['estacionamiento', 'parking', 'e7'] },
    { id: 'park-E8', c: 'E8', n: 'Estacionamiento 8 Tecos UAG (E8)', cat: 'estacionamientos', pos: [48.92, -60.98], br: 'E8', z: 'Zona Noreste · Junto a Puerta 2', d: 'Estacionamiento 8 junto a Puerta 2, Alberca Olímpica y zona BMW Charging.', kw: ['estacionamiento', 'parking', 'e8', 'tecos', 'bmw'] },
    { id: 'park-E9', c: 'E9', n: 'Estacionamiento 9 (E9)', cat: 'estacionamientos', pos: [-97.73, 5.82], br: 'E9', z: 'Extremo Poniente · Cto. Universitario', d: 'Estacionamiento 9 en el borde exterior Poniente junto a E4 y CPA.', kw: ['estacionamiento', 'parking', 'e9'] },
    { id: 'park-E10', c: 'E10', n: 'Estacionamiento 10 (E10)', cat: 'estacionamientos', pos: [-45.6, -13.62], br: 'E10', z: 'Zona Norte · Junto a Edificio J', d: 'Estacionamiento 10 junto a Incubadora de Negocios (Edificio J).', kw: ['estacionamiento', 'parking', 'e10'] },
    { id: 'park-E11', c: 'E11', n: 'Estacionamiento Puerta Terraza (E11)', cat: 'estacionamientos', pos: [86.99, -21.12], br: 'E11', z: 'Borde Este · Av. Patria', d: 'Estacionamiento Puerta Terraza sobre Av. Patria junto a Futbol Rápido y Estadio 23 de Octubre.', kw: ['estacionamiento', 'parking', 'e11', 'terraza', 'patria'] }
  ],

  // Volúmenes arquitectónicos 3D (Three.js: +X Este, -Z Norte, +Z Sur, +Y Arriba)
  buildings: [
    {
      id: 'rectoria', poiId: 'bld-rectoria', code: 'Rectoría', name: 'Rectoría UAG',
      labelPosition: [10.5, 7.6, 28.5],
      floors: 2,
      volumes: [
        { cx: 10.5, cz: 31.8, width: 13.4, depth: 3.6, height: 5.4, roofColor: '#8B3A3E', wallColor: '#F4F1EA' },
        { cx: 10.5, cz: 25.2, width: 13.4, depth: 3.6, height: 5.4, roofColor: '#8B3A3E', wallColor: '#F4F1EA' },
        { cx: 15.2, cz: 28.5, width: 3.6, depth: 9.8, height: 5.4, roofColor: '#8B3A3E', wallColor: '#F4F1EA' },
        { cx: 5.8, cz: 28.5, width: 3.6, depth: 9.8, height: 5.4, roofColor: '#8B3A3E', wallColor: '#F4F1EA' },
        { cx: 10.5, cz: 28.5, width: 5.8, depth: 4.2, height: 4.2, roofColor: '#D6E8F2', wallColor: '#E5E8EC', hasSkylight: true },
        { cx: 2.2, cz: 31.2, width: 4.4, depth: 4.4, height: 3.8, roofColor: '#6E1322', wallColor: '#F4F1EA' }
      ]
    },
    {
      id: 'biblioteca', poiId: 'poi-34', code: 'Biblioteca', name: 'Biblioteca Central · Admisión · UAG Solutions',
      labelPosition: [-10.5, 8.8, 47.5],
      floors: 3,
      volumes: [
        { cx: -6.4, cz: 48, width: 4.1, depth: 12.4, height: 6.4, roofColor: '#8B3A3E', wallColor: '#F4F1EA' },
        { cx: -14.6, cz: 48, width: 4.1, depth: 12.4, height: 6.4, roofColor: '#8B3A3E', wallColor: '#F4F1EA' },
        { cx: -10.5, cz: 52.4, width: 12.4, depth: 3.8, height: 6.8, roofColor: '#6E1322', wallColor: '#F4F1EA' },
        { cx: -10.5, cz: 47.2, width: 4.6, depth: 7.4, height: 1.5, roofColor: '#D5DCE2', wallColor: '#E4E7EB', hasSkylight: true }
      ]
    },
    {
      id: 'bld-A', poiId: 'bld-A', code: 'A', name: 'Edificio A · Derecho',
      labelPosition: [9, 6.8, 1.8],
      floors: 3,
      volumes: [
        { cx: 9, cz: 1.8, width: 18.6, depth: 3.8, height: 5.6, roofColor: '#8B3A3E', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'bld-B', poiId: 'bld-B', code: 'B', name: 'Edificio B · Humanidades',
      labelPosition: [-4.0, 7.2, 13.5],
      floors: 3,
      volumes: [
        { cx: 3.5, cz: 13.8, width: 7.4, depth: 8.2, height: 5.8, roofColor: '#EDEBE6', wallColor: '#F6F4EF' },
        { cx: -9.8, cz: 17.4, width: 13.8, depth: 3.8, height: 5.6, roofColor: '#EDEBE6', wallColor: '#F6F4EF' },
        { cx: -12.8, cz: 13.2, width: 9.8, depth: 4.2, height: 5.6, roofColor: '#DCD9D2', wallColor: '#F4F1EA' },
        { cx: -4.2, cz: 10.2, width: 8.8, depth: 3.5, height: 5.2, roofColor: '#8B3A3E', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'bld-C', poiId: 'bld-C', code: 'C', name: 'Edificio C · Negocios',
      labelPosition: [-18.5, 6.8, -2.0],
      floors: 3,
      volumes: [
        { cx: -18.5, cz: -2.0, width: 20.6, depth: 3.8, height: 5.6, roofColor: '#8B3A3E', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'bld-D', poiId: 'bld-D', code: 'D', name: 'Edificio D · Psicología y Salud',
      labelPosition: [-33.0, 7.0, 5.2],
      floors: 3,
      volumes: [
        { cx: -25.5, cz: 4.0, width: 15.0, depth: 4.2, height: 5.6, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -40.5, cz: 6.4, width: 14.0, depth: 3.9, height: 5.6, roofColor: '#6E1322', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'bld-E', poiId: 'bld-E', code: 'E', name: 'Edificio E · Exactas y Aulas Creativas',
      labelPosition: [-37.0, 7.5, 24.5],
      floors: 3,
      volumes: [
        { cx: -37.8, cz: 22.6, width: 23.0, depth: 4.0, height: 5.8, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -33.2, cz: 26.8, width: 12.4, depth: 3.6, height: 5.8, roofColor: '#6E1322', wallColor: '#F5F2EB' },
        { cx: -44.8, cz: 29.2, width: 10.8, depth: 4.4, height: 6.2, roofColor: '#8B3A3E', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'bld-F', poiId: 'bld-F', code: 'F', name: 'Edificio F · Ciencias Químicas',
      labelPosition: [-61.5, 6.2, 16.8],
      floors: 2,
      volumes: [
        { cx: -58.0, cz: 16.8, width: 6.4, depth: 3.6, height: 4.4, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -65.5, cz: 16.8, width: 6.4, depth: 3.6, height: 4.4, roofColor: '#8B3A3E', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'bld-G', poiId: 'bld-G', code: 'G', name: 'Edificio G · Arquitectura y Diseño',
      labelPosition: [-74.5, 8.2, 28.5],
      floors: 3,
      volumes: [
        { cx: -74.5, cz: 34.2, width: 20.8, depth: 4.4, height: 6.2, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -74.5, cz: 22.8, width: 20.8, depth: 4.4, height: 6.2, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -66.5, cz: 28.5, width: 4.8, depth: 15.2, height: 6.2, roofColor: '#6E1322', wallColor: '#F5F2EB' },
        { cx: -82.5, cz: 28.5, width: 4.8, depth: 15.2, height: 6.2, roofColor: '#6E1322', wallColor: '#F5F2EB' },
        { cx: -74.5, cz: 28.5, width: 11.2, depth: 7.2, height: 1.8, roofColor: '#D6E8F2', wallColor: '#E4E7EB', hasSkylight: true }
      ]
    },
    {
      id: 'bld-N', poiId: 'bld-N', code: 'N', name: 'Edificio N · Talleres Poniente',
      labelPosition: [-91.5, 7.0, 27.5],
      floors: 2,
      volumes: [
        { cx: -91.5, cz: 27.5, width: 9.2, depth: 16.0, height: 4.8, roofColor: '#D8DCE0', wallColor: '#E8ECEF' },
        { cx: -91.5, cz: 36.5, width: 8.6, depth: 2.2, height: 3.8, roofColor: '#8B3A3E', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'bld-H', poiId: 'bld-H', code: 'H', name: 'Edificio H · Arte, Cultura y Turismo',
      labelPosition: [-69.0, 7.6, 44.0],
      floors: 2,
      volumes: [
        { cx: -61.5, cz: 44.5, width: 10.8, depth: 11.0, height: 4.8, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -70.5, cz: 48.6, width: 13.2, depth: 4.8, height: 5.0, roofColor: '#6E1322', wallColor: '#F5F2EB' },
        { cx: -74.5, cz: 43.5, width: 11.8, depth: 8.2, height: 5.2, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -63.0, cz: 49.5, width: 6.6, depth: 4.2, height: 3.4, roofColor: '#D8DCE0', wallColor: '#E8ECEF' }
      ]
    },
    {
      id: 'bld-I', poiId: 'bld-I', code: 'I', name: 'Edificio I · Facultad de Ingenierías',
      labelPosition: [-41.5, 7.0, 46.5],
      floors: 3,
      volumes: [
        { cx: -33.6, cz: 46.5, width: 7.4, depth: 3.8, height: 5.4, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -41.5, cz: 46.5, width: 7.4, depth: 3.8, height: 5.4, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -49.4, cz: 46.5, width: 7.4, depth: 3.8, height: 5.4, roofColor: '#8B3A3E', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'bld-J', poiId: 'bld-J', code: 'J', name: 'Edificio J · Incubadora',
      labelPosition: [-60.2, 6.2, -5.0],
      floors: 2,
      volumes: [
        { cx: -56.8, cz: -6.2, width: 6.8, depth: 4.0, height: 4.2, roofColor: '#8B3A3E', wallColor: '#F5F2EB', rotationY: 0.31 },
        { cx: -63.8, cz: -3.8, width: 6.8, depth: 4.0, height: 4.2, roofColor: '#6E1322', wallColor: '#F5F2EB', rotationY: 0.31 }
      ]
    },
    {
      id: 'annex-cpa', poiId: 'poi-24', code: '24', name: 'CPA · Producción Audiovisual',
      labelPosition: [-94.0, 7.2, 34.0],
      floors: 2,
      volumes: [
        { cx: -94.0, cz: 46.5, width: 9.2, depth: 13.4, height: 4.8, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: -99.0, cz: 45.5, width: 3.2, depth: 12.6, height: 3.8, roofColor: '#D8DCE0', wallColor: '#E4E7EB' },
        { cx: -86.2, cz: 47.0, width: 3.2, depth: 14.8, height: 3.6, roofColor: '#D8DCE0', wallColor: '#E4E7EB' }
      ]
    },
    {
      id: 'annex-ctic', poiId: 'poi-19', code: '19', name: 'CTIC',
      labelPosition: [-51.8, 5.8, 58.5],
      floors: 2,
      volumes: [
        { cx: -51.8, cz: 58.5, width: 5.4, depth: 7.8, height: 4.0, roofColor: '#8B3A3E', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'annex-cidi', poiId: 'poi-20', code: '20', name: 'CIDI',
      labelPosition: [-54.0, 5.2, 67.5],
      floors: 1,
      volumes: [
        { cx: -54.0, cz: 67.5, width: 4.6, depth: 3.8, height: 3.2, roofColor: '#D8DCE0', wallColor: '#E4E7EB' }
      ]
    },
    {
      id: 'annex-posgrados', poiId: 'poi-posgrados', code: 'Posgr.', name: 'UAG Posgrados',
      labelPosition: [74.0, 6.4, 74.0],
      floors: 2,
      volumes: [
        { cx: 74.0, cz: 74.0, width: 10.5, depth: 5.8, height: 4.4, roofColor: '#6E1322', wallColor: '#F5F2EB', rotationY: -0.22 }
      ]
    },
    {
      id: 'annex-gimnasio', poiId: 'poi-66', code: '66', name: 'Gimnasio Universitario y FEJ/DAE',
      labelPosition: [39.5, 7.6, -39.5],
      floors: 2,
      volumes: [
        { cx: 39.5, cz: -39.5, width: 13.8, depth: 9.6, height: 5.6, roofColor: '#D8DCE0', wallColor: '#E4E7EB' },
        { cx: 38.0, cz: -29.5, width: 11.2, depth: 7.2, height: 3.8, roofColor: '#8B3A3E', wallColor: '#F5F2EB' },
        { cx: 30.5, cz: -35.0, width: 4.5, depth: 12.2, height: 4.0, roofColor: '#6E7072', wallColor: '#E4E7EB' }
      ]
    },
    {
      id: 'annex-museo-teco', poiId: 'poi-57', code: '57', name: 'Museo Teco',
      labelPosition: [68.5, 4.8, 15.5],
      floors: 1,
      volumes: [
        { cx: 68.5, cz: 15.5, width: 4.2, depth: 5.2, height: 3.2, roofColor: '#8B3A3E', wallColor: '#F5F2EB' }
      ]
    },
    {
      id: 'annex-puerta-1', poiId: 'gate-1', code: 'P1', name: 'Puerta 1',
      labelPosition: [69.0, 4.6, 82.0],
      floors: 1,
      volumes: [
        { cx: 69.5, cz: 82.5, width: 5.6, depth: 2.5, height: 2.8, roofColor: '#6E1322', wallColor: '#F5F2EB', rotationY: -0.22 }
      ]
    },
    {
      id: 'annex-puerta-2', poiId: 'gate-2', code: 'P2', name: 'Puerta 2',
      labelPosition: [39.5, 4.6, -57.5],
      floors: 1,
      volumes: [
        { cx: 39.5, cz: -57.5, width: 5.6, depth: 2.5, height: 2.8, roofColor: '#6E1322', wallColor: '#F5F2EB', rotationY: 0.45 }
      ]
    }
  ],

  sports: [
    { id: 'sp-coliseo', poiId: 'poi-53', kind: 'track', label: 'Estadio 3 de Marzo / Coliseo GNP', cx: 81, cz: 35, width: 29, depth: 44 },
    { id: 'sp-futbol-6', poiId: 'soccer-6', kind: 'soccer', label: 'Cancha 6', cx: 81.5, cz: 70.5, width: 23, depth: 13.5 },
    { id: 'sp-futbol-7', poiId: 'soccer-7', kind: 'soccer', label: 'Cancha 7', cx: 56, cz: 66, width: 16, depth: 11 },
    { id: 'sp-futbol-2', poiId: 'soccer-2', kind: 'soccer', label: 'Cancha 2', cx: 54.5, cz: 46.5, width: 16.5, depth: 22 },
    { id: 'sp-futbol-4', poiId: 'soccer-4', kind: 'soccer', label: 'Cancha 4', cx: 35, cz: 48.5, width: 16.5, depth: 22 },
    { id: 'sp-futbol-3', poiId: 'soccer-3', kind: 'soccer', label: 'Cancha 3', cx: 54.5, cz: 18.5, width: 16.5, depth: 22 },
    { id: 'sp-futbol-5', poiId: 'soccer-5', kind: 'soccer', label: 'Cancha 5', cx: 35, cz: 17.5, width: 15.5, depth: 20.5 },
    { id: 'sp-basquet-1', poiId: 'poi-59', kind: 'basketball', label: 'Basquetbol', cx: 75.5, cz: 6.5, width: 5.2, depth: 8.5 },
    { id: 'sp-basquet-2', poiId: 'poi-59', kind: 'basketball', label: 'Basquetbol', cx: 69.5, cz: 7.2, width: 5.2, depth: 8.5 },
    { id: 'sp-crossfit', poiId: 'poi-58', kind: 'crossfit', label: 'Crossfit', cx: 53, cz: 3.6, width: 6.4, depth: 5.6 },
    { id: 'sp-fronton', poiId: 'poi-55', kind: 'padel', label: 'Pádel / Frontón', cx: 52.0, cz: -2.2, width: 6.8, depth: 5.6 },
    { id: 'sp-tenis', poiId: 'poi-56', kind: 'tennis', label: '7 Canchas Tenis', cx: 35.5, cz: -8.0, width: 20.5, depth: 16.0 },
    { id: 'sp-futbol-rapido', poiId: 'poi-60', kind: 'basketball', label: 'Futbol Rápido', cx: 59.5, cz: -14.2, width: 10.0, depth: 10.8 },
    { id: 'sp-beisbol', poiId: 'poi-60', kind: 'baseball', label: 'Béisbol', cx: 75.5, cz: -9.8, width: 14.2, depth: 14.2, rotationY: -0.75 },
    { id: 'sp-voleibol', poiId: 'poi-61', kind: 'volleyball', label: 'Voleibol Playa', cx: 49.2, cz: -19.8, width: 8.2, depth: 5.4 },
    { id: 'sp-alberca', poiId: 'poi-64', kind: 'pool', label: 'Alberca Olímpica', cx: 52.5, cz: -29.5, width: 10.5, depth: 13.5 },
    { id: 'sp-americano', poiId: 'poi-62', kind: 'american_football', label: 'Estadio 23 de Octubre', cx: 76.5, cz: -43, width: 17, depth: 27.5, rotationY: 0.22 },
    { id: 'sp-softbol', poiId: 'poi-63', kind: 'baseball', label: 'Softbol', cx: 70.0, cz: -68.0, width: 17.0, depth: 17.0, rotationY: 0.28 }
  ],

  parking: [
    { id: 'pa-E1', poiId: 'park-E1', code: 'E1', cx: 13, cz: 50.5, width: 24, depth: 22 },
    { id: 'pa-E2', poiId: 'park-E2', code: 'E2', cx: -41, cz: 57.5, width: 13, depth: 9.5 },
    { id: 'pa-E3', poiId: 'park-E3', code: 'E3', cx: -69.5, cz: 59.5, width: 22, depth: 13 },
    { id: 'pa-E4', poiId: 'park-E4', code: 'E4', cx: -85, cz: 8.5, width: 14, depth: 9, rotationY: 0.24 },
    { id: 'pa-E5', poiId: 'park-E5', code: 'E5', cx: -63, cz: 5.5, width: 18, depth: 10.5 },
    { id: 'pa-E6', poiId: 'park-E6', code: 'E6', cx: -3.5, cz: -16.5, width: 39, depth: 14.5 },
    { id: 'pa-E7', poiId: 'park-E7', code: 'E7', cx: 28, cz: -26.5, width: 9, depth: 10 },
    { id: 'pa-E8', poiId: 'park-E8', code: 'E8', cx: 48.5, cz: -57.5, width: 13, depth: 11.5, rotationY: 0.65 },
    { id: 'pa-E9', poiId: 'park-E9', code: 'E9', cx: -97.5, cz: 5.5, width: 7.5, depth: 5.5 },
    { id: 'pa-E10', poiId: 'park-E10', code: 'E10', cx: -46.5, cz: -11, width: 10, depth: 6, rotationY: 0.31 },
    { id: 'pa-E11', poiId: 'park-E11', code: 'E11', cx: 86.5, cz: -19.5, width: 6.5, depth: 6.5 }
  ],

  trees: [
    [-5.57, 62.26, 1.29], [-10.53, 62.26, 0.95], [-2.27, 60.61, 1.29], [-17.13, 60.61, 1.07],
    [-20.43, 60.61, 0.96], [-23.73, 60.61, 0.95], [-31.99, 60.61, 0.95], [-7.22, 58.96, 1.29],
    [-10.53, 58.96, 1.18], [-89.77, 58.96, 1.29], [-94.73, 58.96, 0.95], [-0.62, 57.31, 0.95],
    [-94.73, 55.66, 1.18], [-22.08, 50.71, 1.07], [-25.38, 50.71, 0.96], [-22.08, 47.41, 0.95],
    [-25.38, 47.41, 1.29], [-20.43, 44.11, 0.96], [-23.73, 44.11, 0.95], [-27.04, 44.11, 1.29],
    [-28.69, 39.17, 1.18], [37.35, 34.22, 0.95], [29.1, 34.22, 0.95], [58.82, 32.57, 1.18],
    [39.01, 29.27, 0.95], [35.7, 29.27, 1.29], [32.4, 29.27, 1.18], [27.45, 29.27, 1.29],
    [-53.45, 25.97, 0.95], [-53.45, 22.68, 1.18], [12.59, 21.03, 1.07], [-51.8, 19.38, 1.29],
    [17.54, 17.73, 1.29], [-48.5, 17.73, 1.29], [-73.26, 17.73, 1.29], [-81.52, 17.73, 1.29],
    [-86.47, 17.73, 0.95], [12.59, 16.08, 1.29], [9.29, 14.43, 1.07], [-13.83, 6.18, 0.95],
    [-40.24, 2.89, 0.95], [-45.2, 2.89, 0.96], [-30.34, -0.41, 0.96], [-45.2, -0.41, 1.29],
    [19.19, -2.06, 0.95], [-40.24, -3.71, 0.96], [15.89, -5.36, 1.07], [12.59, -5.36, 0.96],
    [9.29, -5.36, 0.95], [5.98, -5.36, 1.29], [1.03, -5.36, 0.95], [-2.27, -5.36, 1.29],
    [-8.87, -5.36, 1.07], [-13.83, -5.36, 1.18], [-17.13, -5.36, 1.07], [-20.43, -5.36, 0.96],
    [-23.73, -5.36, 0.95], [-27.04, -5.36, 1.29], [-33.64, -5.36, 1.07], [-30.34, -8.66, 0.96],
    // Cinturón verde Jardín Botánico Sur y Los Pinos Norte
    [16, 76, 1.4], [26, 79, 1.35], [38, 82, 1.45], [50, 84, 1.3], [4, 73, 1.25], [-18, 72, 1.3],
    [45, -48, 1.2], [53, -46, 1.15], [59, -45, 1.25], [-56, 32, 1.15], [-60, 26, 1.1]
  ],

  nodes: [
    { id: 'n-p1', x: 69, z: 81, landmark: 'Puerta 1' },
    { id: 'n-p1-in', x: 64, z: 76, landmark: 'Acceso Puerta 1' },
    { id: 'n-p1-ext', x: 79, z: 85, landmark: 'Av. Patria Sur' },
    { id: 'n-posgr', x: 74, z: 73, landmark: 'UAG Posgrados' },
    { id: 'n-nr-1', x: 45, z: 72 },
    { id: 'n-nr-2', x: 24, z: 67, landmark: 'Andador Sur E1' },
    { id: 'n-nr-3', x: 0, z: 64, landmark: 'Zona Protección Civil y Activos Fijos' },
    { id: 'n-nr-4', x: -16, z: 63, landmark: 'Zona Sur Biblioteca' },
    { id: 'n-nr-5', x: -40, z: 62, landmark: 'Acceso E2' },
    { id: 'n-nr-6', x: -54, z: 64, landmark: 'Zona CTIC y CIDI' },
    { id: 'n-nr-7', x: -70, z: 65, landmark: 'Acceso E3' },
    { id: 'n-nr-8', x: -86, z: 58, landmark: 'Esquina Suroeste' },
    { id: 'n-east-1', x: -86, z: 46, landmark: 'CITSIA / Edificio H' },
    { id: 'n-east-2', x: -86, z: 34, landmark: 'Costado Poniente Edificio G / CPA' },
    { id: 'n-east-3', x: -86, z: 20, landmark: 'Entre Edificio G y N' },
    { id: 'n-east-4', x: -95, z: 20, landmark: 'Costado Edificio N' },
    { id: 'n-east-5', x: -96, z: 7, landmark: 'Zona E9' },
    { id: 'n-e4', x: -84, z: 8.5, landmark: 'Estacionamiento E4' },
    { id: 'n-e1-c', x: 13, z: 50.5, landmark: 'Estacionamiento E1' },
    { id: 'n-e1-w', x: 24, z: 50.5 },
    { id: 'n-e1-s', x: 21, z: 37, landmark: 'Andador E1 – Rectoría' },
    { id: 'n-e2-c', x: -41, z: 56, landmark: 'Estacionamiento E2' },
    { id: 'n-e3-c', x: -69.5, z: 58, landmark: 'Estacionamiento E3' },
    { id: 'n-rect-n', x: 10.5, z: 36, landmark: 'Frente Sur de Rectoría' },
    { id: 'n-rect-w', x: 20.5, z: 28, landmark: 'Costado Oriente Rectoría / Auditorio Garibay' },
    { id: 'n-rect-s', x: 18.5, z: 21.5, landmark: 'Acceso Norte Rectoría' },
    { id: 'n-rect-e', x: 2, z: 26, landmark: 'Explanada Rectoría' },
    { id: 'n-bib-w', x: -1, z: 42, landmark: 'Andador Biblioteca / Cajas' },
    { id: 'n-bib-s', x: -10.5, z: 38.5, landmark: 'Acceso Biblioteca / UAG Solutions / Admisión' },
    { id: 'n-bib-e', x: -20, z: 40, landmark: 'Plaza de las Banderas' },
    { id: 'n-fp-n', x: -10.5, z: 32, landmark: 'Food Point Central' },
    { id: 'n-fp-c', x: -10.5, z: 24.5, landmark: 'Explanada Food Point Central' },
    { id: 'n-fp-e', x: -20.5, z: 25, landmark: 'Corredor Food Point – Edificio E' },
    { id: 'n-b-n', x: -4.5, z: 21, landmark: 'Explanada Edificio B' },
    { id: 'n-b-w', x: 9, z: 18, landmark: 'Corredor entre Rectoría y Edificio B' },
    { id: 'n-b-s', x: -1, z: 7, landmark: 'Jardín de Derecho y Humanidades' },
    { id: 'n-b-e', x: -18.5, z: 18.5, landmark: 'Costado Poniente Edificio B' },
    { id: 'n-a-w', x: 20.5, z: 3, landmark: 'Extremo Oriente Edificio A' },
    { id: 'n-a-c', x: 9, z: 5.5, landmark: 'Explanada Edificio A (Derecho)' },
    { id: 'n-a-s', x: 9, z: -2.5, landmark: 'Paso Norte Edificio A – E6' },
    { id: 'n-c-w', x: -6.5, z: 1.5, landmark: 'Extremo Oriente Edificio C' },
    { id: 'n-c-s', x: -18.5, z: -5.5, landmark: 'Corredor Norte Edificio C – E6' },
    { id: 'n-d-w', x: -24.5, z: 12, landmark: 'Corredor Food Point D / Limón y Chía' },
    { id: 'n-d-n', x: -32, z: 10.5, landmark: 'Frente Sur Edificio D (Psicología)' },
    { id: 'n-d-s', x: -33, z: -2, landmark: 'Costado Norte Edificio D' },
    { id: 'n-d-e', x: -49, z: 8, landmark: 'Extremo Poniente Edificio D' },
    { id: 'n-e-n', x: -37, z: 33, landmark: 'Corredor Sur Edificio E (Aulas Creativas)' },
    { id: 'n-e-e', x: -52.5, z: 26.5, landmark: 'Acceso Poniente Edificio E (Tacos Jorgillo)' },
    { id: 'n-e-s', x: -37.5, z: 17.5, landmark: 'Andador Norte Edificio E' },
    { id: 'n-i-w', x: -26.5, z: 42, landmark: 'Acceso Oriente Edificio I (La Pecera)' },
    { id: 'n-i-s', x: -41.5, z: 40.5, landmark: 'Explanada Norte Edificio I (Ingenierías)' },
    { id: 'n-h-w', x: -54, z: 41.5, landmark: 'Andador entre Edificio I y H' },
    { id: 'n-h-s', x: -60, z: 36.5, landmark: 'Plazoleta entre Edificio H y G' },
    { id: 'n-g-w', x: -58, z: 26.5, landmark: 'Acceso Oriente Edificio G (Arquitectura)' },
    { id: 'n-g-s', x: -74.5, z: 18.5, landmark: 'Acceso Norte Edificio G' },
    { id: 'n-f-w', x: -53, z: 16.5, landmark: 'Acceso Oriente Edificio F' },
    { id: 'n-f-s', x: -62, z: 12, landmark: 'Andador Norte Edificio F – E5' },
    { id: 'n-e5', x: -63, z: 5.5, landmark: 'Estacionamiento E5' },
    { id: 'n-j-w', x: -49, z: -6.5, landmark: 'Acceso Edificio J / Incubadora' },
    { id: 'n-e10', x: -46.5, z: -11, landmark: 'Estacionamiento E10' },
    { id: 'n-e6-n', x: -3.5, z: -7.5, landmark: 'Acceso Sur Estacionamiento E6' },
    { id: 'n-e6-c', x: -3.5, z: -16.5, landmark: 'Estacionamiento E6' },
    { id: 'n-e6-w', x: 22, z: -12, landmark: 'Costado Oriente E6' },
    { id: 'n-e7', x: 27.5, z: -25, landmark: 'Estacionamiento E7' },
    { id: 'n-p2-road', x: 32, z: -46, landmark: 'Vialidad Puerta 2' },
    { id: 'n-p2', x: 39.5, z: -57.5, landmark: 'Puerta 2' },
    { id: 'n-e8', x: 48.5, z: -57.5, landmark: 'Estacionamiento E8 Tecos' },
    { id: 'n-p2-north', x: 58, z: -76, landmark: 'Salida Norte Av. Patria (Vivero / Planta Física)' },
    { id: 'n-dep-nw', x: 64, z: 55, landmark: 'Andador Canchas de Futbol Sur' },
    { id: 'n-dep-c', x: 64, z: 33, landmark: 'Andador Estadio 3 de Marzo – Canchas 2 y 3' },
    { id: 'n-dep-mid-e', x: 24.5, z: 32, landmark: 'Cruce Zona Deportiva – Rectoría' },
    { id: 'n-dep-mid-s', x: 24.5, z: 15, landmark: 'Cruce Cancha 5 – Edificio A' },
    { id: 'n-dep-col-s', x: 65, z: 14, landmark: 'Museo Teco / Acceso Norte Estadio 3 de Marzo' },
    { id: 'n-dep-basq', x: 72, z: 1.5, landmark: 'Canchas de Basquetbol' },
    { id: 'n-dep-fronton', x: 53, z: 1, landmark: 'Zona Crossfit y Canchas de Pádel' },
    { id: 'n-dep-tenis-n', x: 37, z: 3, landmark: 'Acceso Canchas de Tenis' },
    { id: 'n-dep-tenis-e', x: 24.5, z: -5, landmark: 'Costado Poniente Canchas de Tenis' },
    { id: 'n-dep-rapido', x: 55, z: -12, landmark: 'Zona Futbol Rápido y Voleibol' },
    { id: 'n-dep-alberca', x: 46.5, z: -23, landmark: 'Acceso Alberca Olímpica y Voleibol' },
    { id: 'n-dep-gym', x: 45, z: -39, landmark: 'Andador Alberca – Gimnasio Universitario' },
    { id: 'n-e11', x: 86, z: -19.5, landmark: 'Estacionamiento Puerta Terraza (E11)' },
    { id: 'n-patria-col', x: 96, z: 35, landmark: 'Av. Patria (Estadio 3 de Marzo)' },
    { id: 'n-patria-amer', x: 85, z: -43, landmark: 'Zona Estadio 23 de Octubre' },
    { id: 'n-patria-soft', x: 76, z: -67, landmark: 'Zona Cancha de Softbol' }
  ],

  edges: [
    { from: 'n-p1-ext', to: 'n-p1' },
    { from: 'n-p1', to: 'n-p1-in' },
    { from: 'n-p1', to: 'n-posgr' },
    { from: 'n-p1-in', to: 'n-posgr' },
    { from: 'n-p1-in', to: 'n-nr-1' },
    { from: 'n-nr-1', to: 'n-nr-2' },
    { from: 'n-nr-2', to: 'n-nr-3' },
    { from: 'n-nr-3', to: 'n-nr-4' },
    { from: 'n-nr-4', to: 'n-nr-5' },
    { from: 'n-nr-5', to: 'n-nr-6' },
    { from: 'n-nr-6', to: 'n-nr-7' },
    { from: 'n-nr-7', to: 'n-nr-8' },
    { from: 'n-nr-8', to: 'n-east-1' },
    { from: 'n-east-1', to: 'n-east-2' },
    { from: 'n-east-2', to: 'n-east-3' },
    { from: 'n-east-3', to: 'n-east-4' },
    { from: 'n-east-3', to: 'n-e4' },
    { from: 'n-e4', to: 'n-east-5' },
    { from: 'n-e4', to: 'n-e5' },
    { from: 'n-nr-2', to: 'n-e1-c' },
    { from: 'n-nr-2', to: 'n-e1-w' },
    { from: 'n-e1-w', to: 'n-e1-c' },
    { from: 'n-e1-c', to: 'n-e1-s' },
    { from: 'n-e1-w', to: 'n-e1-s' },
    { from: 'n-e1-s', to: 'n-rect-n' },
    { from: 'n-e1-s', to: 'n-rect-w' },
    { from: 'n-e1-s', to: 'n-dep-mid-e' },
    { from: 'n-nr-5', to: 'n-e2-c' },
    { from: 'n-e2-c', to: 'n-i-s' },
    { from: 'n-e2-c', to: 'n-h-w' },
    { from: 'n-nr-7', to: 'n-e3-c' },
    { from: 'n-e3-c', to: 'n-h-w' },
    { from: 'n-e3-c', to: 'n-east-1' },
    { from: 'n-rect-n', to: 'n-rect-w' },
    { from: 'n-rect-n', to: 'n-bib-w' },
    { from: 'n-rect-w', to: 'n-rect-s' },
    { from: 'n-rect-s', to: 'n-b-w' },
    { from: 'n-rect-n', to: 'n-rect-e' },
    { from: 'n-rect-e', to: 'n-fp-c' },
    { from: 'n-rect-e', to: 'n-b-w' },
    { from: 'n-rect-e', to: 'n-b-n' },
    { from: 'n-nr-3', to: 'n-bib-w' },
    { from: 'n-nr-4', to: 'n-bib-e' },
    { from: 'n-bib-w', to: 'n-bib-s' },
    { from: 'n-bib-s', to: 'n-bib-e' },
    { from: 'n-bib-s', to: 'n-fp-n' },
    { from: 'n-fp-n', to: 'n-fp-c' },
    { from: 'n-fp-n', to: 'n-fp-e' },
    { from: 'n-fp-c', to: 'n-fp-e' },
    { from: 'n-fp-c', to: 'n-b-n' },
    { from: 'n-fp-c', to: 'n-b-e' },
    { from: 'n-b-n', to: 'n-b-e' },
    { from: 'n-b-w', to: 'n-b-s' },
    { from: 'n-b-w', to: 'n-a-c' },
    { from: 'n-b-s', to: 'n-a-c' },
    { from: 'n-b-s', to: 'n-c-w' },
    { from: 'n-b-s', to: 'n-b-e' },
    { from: 'n-b-e', to: 'n-d-w' },
    { from: 'n-b-e', to: 'n-fp-e' },
    { from: 'n-a-w', to: 'n-a-c' },
    { from: 'n-a-w', to: 'n-a-s' },
    { from: 'n-a-w', to: 'n-rect-s' },
    { from: 'n-c-w', to: 'n-a-c' },
    { from: 'n-a-s', to: 'n-c-w' },
    { from: 'n-a-s', to: 'n-e6-n' },
    { from: 'n-c-w', to: 'n-c-s' },
    { from: 'n-c-w', to: 'n-d-w' },
    { from: 'n-c-w', to: 'n-e6-n' },
    { from: 'n-c-s', to: 'n-d-s' },
    { from: 'n-c-s', to: 'n-e6-n' },
    { from: 'n-d-w', to: 'n-d-n' },
    { from: 'n-d-w', to: 'n-d-s' },
    { from: 'n-d-n', to: 'n-e-s' },
    { from: 'n-d-n', to: 'n-d-e' },
    { from: 'n-d-s', to: 'n-d-e' },
    { from: 'n-d-s', to: 'n-j-w' },
    { from: 'n-d-e', to: 'n-j-w' },
    { from: 'n-d-e', to: 'n-e5' },
    { from: 'n-d-e', to: 'n-f-s' },
    { from: 'n-bib-e', to: 'n-i-w' },
    { from: 'n-bib-e', to: 'n-e-n' },
    { from: 'n-fp-e', to: 'n-e-n' },
    { from: 'n-fp-e', to: 'n-e-s' },
    { from: 'n-i-w', to: 'n-i-s' },
    { from: 'n-i-w', to: 'n-e-n' },
    { from: 'n-i-s', to: 'n-h-w' },
    { from: 'n-i-s', to: 'n-e-n' },
    { from: 'n-e-n', to: 'n-e-e' },
    { from: 'n-e-s', to: 'n-e-e' },
    { from: 'n-e-s', to: 'n-f-w' },
    { from: 'n-e-e', to: 'n-g-w' },
    { from: 'n-e-e', to: 'n-f-w' },
    { from: 'n-e-e', to: 'n-h-s' },
    { from: 'n-h-w', to: 'n-h-s' },
    { from: 'n-h-s', to: 'n-g-w' },
    { from: 'n-h-s', to: 'n-east-2' },
    { from: 'n-g-w', to: 'n-f-w' },
    { from: 'n-g-w', to: 'n-g-s' },
    { from: 'n-g-s', to: 'n-east-3' },
    { from: 'n-g-s', to: 'n-f-s' },
    { from: 'n-east-3', to: 'n-east-4' },
    { from: 'n-f-w', to: 'n-f-s' },
    { from: 'n-f-s', to: 'n-e5' },
    { from: 'n-j-w', to: 'n-e10' },
    { from: 'n-j-w', to: 'n-e5' },
    { from: 'n-e6-n', to: 'n-e6-c' },
    { from: 'n-e6-n', to: 'n-e6-w' },
    { from: 'n-e6-c', to: 'n-e6-w' },
    { from: 'n-e6-c', to: 'n-j-w' },
    { from: 'n-a-w', to: 'n-e6-w' },
    { from: 'n-e6-w', to: 'n-e7' },
    { from: 'n-e7', to: 'n-p2-road' },
    { from: 'n-p2-road', to: 'n-p2' },
    { from: 'n-p2', to: 'n-e8' },
    { from: 'n-p2', to: 'n-p2-north' },
    { from: 'n-e8', to: 'n-p2-north' },
    { from: 'n-p1-in', to: 'n-dep-nw' },
    { from: 'n-p1-in', to: 'n-patria-col' },
    { from: 'n-dep-nw', to: 'n-dep-c' },
    { from: 'n-dep-nw', to: 'n-e1-w' },
    { from: 'n-dep-c', to: 'n-dep-mid-e' },
    { from: 'n-dep-c', to: 'n-dep-col-s' },
    { from: 'n-dep-mid-e', to: 'n-dep-mid-s' },
    { from: 'n-dep-mid-s', to: 'n-a-w' },
    { from: 'n-dep-mid-s', to: 'n-dep-tenis-n' },
    { from: 'n-dep-mid-s', to: 'n-dep-tenis-e' },
    { from: 'n-dep-col-s', to: 'n-dep-basq' },
    { from: 'n-dep-col-s', to: 'n-dep-fronton' },
    { from: 'n-dep-basq', to: 'n-dep-fronton' },
    { from: 'n-dep-basq', to: 'n-e11' },
    { from: 'n-dep-fronton', to: 'n-dep-tenis-n' },
    { from: 'n-dep-fronton', to: 'n-dep-rapido' },
    { from: 'n-dep-tenis-n', to: 'n-dep-tenis-e' },
    { from: 'n-dep-tenis-e', to: 'n-e6-w' },
    { from: 'n-dep-tenis-e', to: 'n-e7' },
    { from: 'n-dep-rapido', to: 'n-dep-alberca' },
    { from: 'n-dep-rapido', to: 'n-e11' },
    { from: 'n-dep-alberca', to: 'n-e7' },
    { from: 'n-dep-alberca', to: 'n-dep-gym' },
    { from: 'n-dep-gym', to: 'n-p2-road' },
    { from: 'n-dep-gym', to: 'n-e8' },
    { from: 'n-patria-col', to: 'n-dep-basq' },
    { from: 'n-e11', to: 'n-patria-amer' },
    { from: 'n-patria-amer', to: 'n-patria-soft' },
    { from: 'n-patria-soft', to: 'n-e8' },
    { from: 'n-patria-soft', to: 'n-p2-north' }
  ]
};

// Polígonos del campus en coordenadas Three.js (+X Este, -Z Norte, +Z Sur)
export const CAMPUS_PERIMETER = [
  [102, 88], [65, 79], [22, 69], [-35, 65], [-68, 69], [-88, 60], [-103, 45], [-104, 22],
  [-92, 8], [-62, -4], [-32, -16], [0, -22], [25, -27], [36, -52], [55, -73], [78, -86], [93, -48], [102, 10]
];

export const AV_PATRIA_ROAD = [
  [107, 93], [66, 83], [20, 72], [-38, 68], [-71, 72], [-92, 63], [-107, 46], [-108, 20],
  [-95, 6], [-65, -7], [-34, -19], [24, -30], [36, -56], [56, -77], [82, -91], [99, -48], [107, 10]
];

export const PLAZA_ZONES = [
  // Explanada Central (Rectoría - Biblioteca - B - E - A - C - Plaza de las Banderas)
  [[22, 42], [-26, 42], [-26, 19], [-55, 19], [-55, 10], [-22, 4], [-2, 6], [22, 6]],
  // Zona Poniente (G - H - I - F)
  [[-24, 48], [-88, 48], [-88, 16], [-52, 16], [-52, 36], [-24, 36]]
];

// Normalizador de texto (sin acentos y minúsculas) para búsquedas ágiles desde celular
export function normText(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

// Resolver inteligente de códigos de aula (ej. "E-111", "B 306", "A204", "G-105", "Aulas Creativas", "La Pecera")
export function resolveClassroomQuery(raw) {
  const q = normText(raw).toUpperCase();
  if (!q) return null;

  // 1. Coincidencia directa con aulas/laboratorios destacados
  for (const item of CLASSROOM_INDEX) {
    if (normText(item.code).toUpperCase() === q || normText(item.label).includes(normText(raw))) {
      return item;
    }
  }

  // 2. Patrón estándar UAG: Letra de edificio (A-J, N) + opcional guión/espacio + 3 dígitos (1xx=PB, 2xx=P1, 3xx=P2)
  const m = q.match(/^(?:AULA\s+|SALON\s+|EDIFICIO\s+)?([A-JN])[\s\-]*([1-3]\d{2}|PB|P[1-3])$/);
  if (!m) return null;
  const letter = m[1];
  const numPart = m[2];
  const buildingId = `bld-${letter}`;
  const bInfo = BUILDING_DETAILS[buildingId];
  if (!bInfo) return null;

  let floorIdx = 0;
  if (numPart.startsWith('2') || numPart === 'P1') floorIdx = Math.min(1, bInfo.floors.length - 1);
  else if (numPart.startsWith('3') || numPart === 'P2' || numPart === 'P3') floorIdx = Math.min(2, bInfo.floors.length - 1);
  const floorObj = bInfo.floors[floorIdx] || bInfo.floors[0];

  return {
    code: `${letter}-${numPart}`,
    label: `Aula ${letter}-${numPart} · Edificio ${letter}`,
    buildingId,
    floor: floorIdx,
    wing: `${floorObj.name} (${floorObj.code}) · ${bInfo.faculty}`
  };
}

// Calibración WGS84 (GPS) -> Campus Three.js (+X Este, -Z Norte, +Z Sur)
export function gpsToCampusXZ(lat, lon) {
  const refLat = 20.69379;
  const refLon = -103.41615;
  const mLat = 111132.95;
  const mLon = 111320.0 * Math.cos((refLat * Math.PI) / 180);
  const E = (lon - refLon) * mLon;
  const N = (lat - refLat) * mLat;
  const x = 81.0 + 0.234020 * E + 0.007544 * N;
  const z = 35.0 - 0.018987 * E - 0.204708 * N;
  const inside = x >= -125 && x <= 125 && z >= -105 && z <= 110;
  return { x: Number(x.toFixed(2)), z: Number(z.toFixed(2)), inside };
}

export function haversineMeters(lat1, lon1, lat2, lon2) {
  const rad = d => (d * Math.PI) / 180;
  const R = 6371000;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
