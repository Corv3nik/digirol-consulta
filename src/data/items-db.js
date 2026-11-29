// ==========================================
// CATÁLOGO BASE DE OBJETOS E INVENTARIO
// ==========================================

const extraCardDigimons = [
  'Rey Sukamon', 'Jijimon', 'Tanemon', 'Poyomon', 'Tunomon', 'Koromon', 'Yuramon', 'Hyougamon',
];

const itemsDB = {
  // CONSUMIBLES DE SALUD Y UTILIDAD
  'disco_curacion': {
    id: 'disco_curacion',
    nombre: 'Disco de Curación',
    icono: '💾',
    tipo: 'Curación',
    curacion: 1,
    acumulable: true,
    desc: 'Restaura 1 corazón de resistencia del personaje.'
  },
  'venda': {
    id: 'venda',
    nombre: 'Venda',
    icono: '🩹',
    tipo: 'Curación',
    curacion: 1,
    acumulable: true,
    desc: 'Restaura 1 corazón de resistencia del personaje.'
  },
  'medicina': {
    id: 'medicina',
    nombre: 'Medicina',
    icono: '💊',
    tipo: 'Curación',
    curacion: 2,
    acumulable: true,
    desc: 'Restaura 2 corazones de resistencia del personaje.'
  },
  'piloto_automatico': {
    id: 'piloto_automatico',
    nombre: 'Piloto Automático',
    icono: '🛸',
    tipo: 'Utilería',
    acumulable: true,
    desc: 'Teletransporta inmediatamente al grupo a la ciudad.'
  },
  'bano_portatil': {
    id: 'bano_portatil',
    nombre: 'Baño Portátil',
    icono: '🚽',
    tipo: 'Utilería',
    acumulable: true,
    desc: 'Limpia y satisface la necesidad fisiológica de caca.'
  },
  'planta_lluvia': {
    id: 'planta_lluvia',
    nombre: 'Planta de Lluvia',
    icono: '🌿🌧️',
    tipo: 'Curación',
    acumulable: true,
    desc: 'Restaura todos los corazones faltantes del personaje.'
  },

  // ALIMENTOS - TIPO CARNE
  'carne': {
    id: 'carne',
    nombre: 'Carne',
    icono: '🍖',
    tipo: 'Alimento',
    subtipo: 'Carne',
    sacia: 1,
    acumulable: true,
    desc: 'Sacia 1 ranura de comida (tipo carne).'
  },

  // ALIMENTOS - TIPO VEGETAL
  'hongo': {
    id: 'hongo',
    nombre: 'Hongo',
    icono: '🍄',
    tipo: 'Alimento',
    subtipo: 'Vegetal',
    sacia: 1,
    acumulable: true,
    desc: 'Sacia 1 ranura de comida (tipo vegetal).'
  },
  'hongo_feliz': {
    id: 'hongo_feliz',
    nombre: 'Hongo Feliz',
    icono: '🍄✨',
    tipo: 'Alimento',
    subtipo: 'Vegetal',
    sacia: 3,
    acumulable: true,
    desc: 'Sacia 3 ranuras de comida. Riesgo descriptivo de causar enfermedad.'
  },
  'hongo_lujo': {
    id: 'hongo_lujo',
    nombre: 'Hongo de Lujo',
    icono: '🍄👑',
    tipo: 'Alimento',
    subtipo: 'Vegetal',
    sacia: 99,
    acumulable: true,
    desc: 'Sacia completamente todas las necesidades de comida faltantes.'
  },
  'zanahoria': {
    id: 'zanahoria',
    nombre: 'Zanahoria',
    icono: '🥕',
    tipo: 'Alimento',
    subtipo: 'Vegetal',
    sacia: 1,
    acumulable: true,
    desc: 'Sacia 1 ranura de comida (tipo vegetal).'
  },
  'rabano_halcon': {
    id: 'rabano_halcon',
    nombre: 'Rábano Halcón',
    icono: '🫜',
    tipo: 'Alimento',
    subtipo: 'Vegetal',
    sacia: 1,
    acumulable: true,
    desc: 'Sacia 1 ranura de comida y otorga +5 a un atributo (modo descriptivo).'
  },
  
   // ALIMENTOS - TIPO PAN
  'pan': {
  "id": "pan",
  "nombre": "Pan",
  "icono": "🥖",
  "tipo": "Alimento",
  "subtipo": "Pan",
  "sacia": 1,
  "acumulable": true,
  "desc": "Sacia 1 de comida"
},
  
    // ALIMENTOS - TIPO POSTRE
  'pastel': {
  "id": "pastel",
  "nombre": "Pastel",
  "icono": "🎂",
  "tipo": "Alimento",
  "subtipo": "Postre",
  "sacia": 1,
  "acumulable": true,
  "desc": "Una porción de pastel que le agrada a todos. Sacía 1 de comida."
},

  // ALIMENTOS - TIPO FRUTA
  'banana': {
    id: 'banana',
    nombre: 'Banana',
    icono: '🍌',
    tipo: 'Alimento',
    subtipo: 'Fruta',
    sacia: 1,
    acumulable: true,
    desc: 'Sacia 1 ranura de comida (tipo fruta).'
  },
  'uva': {
    id: 'uva',
    nombre: 'Uva de cristal',
    icono: '🍇',
    tipo: 'Alimento',
    subtipo: 'Fruta',
    sacia: 2,
    acumulable: true,
    desc: 'Una uva de cristal difícil de encontrar en la nieve. Sacía 2 de comida y aplica congelación si el Digimon no estaba congelado.'
  },
  'manzana_azul': {
  "id": "manzana_azul",
  "nombre": "Manzana azul",
  "icono": "🍎",
  "tipo": "Alimento",
  "subtipo": "Fruta",
  "sacia": 1,
  "acumulable": true,
  "desc": "Un alimento que se puede transformar en una planta lluvia"
},

  // ALIMENTOS - TIPO PESCADO
  'pez_pequeno': {
    id: 'pez_pequeno',
    nombre: 'Pez Pequeño',
    icono: '🐟',
    tipo: 'Alimento',
    subtipo: 'Pescado',
    sacia: 1,
    acumulable: true,
    desc: 'Sacia 1 ranura de comida (tipo pescado).'
  },
  'pez_grande': {
    id: 'pez_grande',
    nombre: 'Pez Grande',
    icono: '🐠',
    tipo: 'Alimento',
    subtipo: 'Pescado',
    sacia: 2,
    acumulable: true,
    desc: 'Sacia 2 ranuras de comida (tipo pescado).'
  },

  // EQUIPAMIENTO Y HERRAMIENTAS
  'chatarra': {
    id: 'chatarra',
    nombre: 'Chatarra',
    icono: '⚙️',
    tipo: 'Material',
    subtipo: "Otro",
    acumulable: true,
    desc: 'Material de construcción u objeto común acumulable.'
  },
  'cana_vieja': {
    id: 'cana_vieja',
    nombre: 'Caña de Pesca Vieja',
    icono: '🎣',
    tipo: 'Herramienta',
    acumulable: false,
    desc: 'Permite pescar peces pequeños en zonas de agua.'
  },
  'cana_buena': {
    id: 'cana_buena',
    nombre: 'Caña de Pesca Buena',
    icono: '🎣✨',
    tipo: 'Herramienta',
    acumulable: false,
    desc: 'Permite pescar peces grandes y especies raras.'
  },
  'album_cartas': {
    id: 'album_cartas',
    nombre: 'Álbum de cartas',
    icono: '📔',
    tipo: 'Herramienta',
    acumulable: false,
    desc: 'Guarda todas tus cartas coleccionables. Haz clic para desplegar el álbum y ordenarlo por rareza.'
  },
  
  // GENERAL - OTROS  
  'alga_marina': {
  "id": "alga_marina",
  "nombre": "Alga marina",
  "icono": "🪸",
  "tipo": "Material",
  "subtipo": "Otro",
  "acumulable": true,
  "desc": "Sin descripción."
},
  
  'hierbas': {
  "id": "hierbas",
  "nombre": "Hierbas",
  "icono": "🌿",
  "tipo": "Material",
  "subtipo": "Otro",
  "acumulable": true,
  "desc": "Sin descripción."
},
  
  'caldero': {
  "id": "caldero",
  "nombre": "Caldero",
  "icono": "🍲",
  "tipo": "General",
  "subtipo": "Otro",
  "acumulable": true,
  "desc": "Utensillo de cocina"
},
  
  'pinturas': {
  "id": "pinturas",
  "nombre": "Pinturas",
  "icono": "🎨",
  "tipo": "General",
  "subtipo": "Otro",
  "acumulable": true,
  "desc": "Pinturas de colores"
},
  'polvo_picante': {
      "id": "polvo_picante",
      "nombre": "Polvo picante",
      "icono": "🧂",
      "tipo": "Material",
      "subtipo": "Otro",
      "acumulable": true,
      "desc": "Condimento picante para recetas"
    },
  
    'hueso': {
      "id": "hueso",
      "nombre": "Hueso",
      "icono": "🦴",
      "tipo": "Material",
      "subtipo": "Otro",
      "acumulable": true,
      "desc": "Hueso para sembrar"
    },
  
    'telaraña': {
      "id": "telaraña",
      "nombre": "Telaraña",
      "icono": "🕸️",
      "tipo": "Material",
      "subtipo": "Otro",
      "acumulable": true,
      "desc": "Telaraña pegajosa recogida en la selva."
    },
  'ramas': {
  "id": "ramas",
  "nombre": "Ramas",
  "icono": "🪵",
  "tipo": "Material",
  "subtipo": "Otro",
  "acumulable": true,
  "desc": "Sin descripción."
},
    // OBJETOS DE EVOLUCION
  'llama_de_meramon': {
  "id": "llama_de_meramon",
  "nombre": "Llama de Meramon",
  "icono": "🔥",
  "tipo": "Evolucion",
  "subtipo": "Evolucion",
  "acumulable": true,
  "evolucionTarget": "Meramon",
  "desc": "Desbloquea permanentemente la evolución a Meramon."
},
  'pluma_de_angemon': {
  "id": "pluma_de_angemon",
  "nombre": "Pluma de Angemon",
  "icono": "🪶",
  "tipo": "Evolucion",
  "subtipo": "Evolucion",
  "evolucionTarget": "Angemon",
  "acumulable": true,
  "desc": "Desbloquea permanentemente la evolución a Angemon"
},
};

/**
 * Retorna las cartas coleccionables dinámicas según la Prosperidad y los extras.
 */
function getCollectibleCardsCatalog() {
  const list = typeof prosperityDigimons !== 'undefined' ? [...prosperityDigimons] : [];
  extraCardDigimons.forEach(digi => {
    if (!list.includes(digi)) list.push(digi);
  });
  return list.map(name => ({
    id: `carta_${name.toLowerCase().replace(/ /g, '_')}`,
    nombre: `Carta: ${name}`,
    icono: '🎴',
    tipo: 'Carta',
    digimon: name,
    acumulable: true,
    imagen: typeof getCardImageUrl === 'function' ? getCardImageUrl(name) : '',
    desc: `Carta coleccionable oficial de ${name}.`
  }));
}