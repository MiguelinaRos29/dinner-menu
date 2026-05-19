// ============================================================
//  DINNER MENU — JavaScript Puro
//  Autor: Open Consultech Bootcamp
//  Descripción: Selección de menú según hora del día (prompt/alert)
// ============================================================

// ── 1. DATOS DE LOS MENÚS ───────────────────────────────────

const MENUS = {
  desayuno: {
    nombre: "DESAYUNO",
    emoji: "🌅",
    horario: "06:00 - 11:59",
    platos: {
      principal: [
        { nombre: "TOSTADAS",  precio: 2.0 },
        { nombre: "CEREALES",  precio: 1.5 },
        { nombre: "CROISSANT", precio: 2.5 }
      ],
      secundario: [
        { nombre: "ZUMO",  precio: 1.0 },
        { nombre: "CAFE",  precio: 1.5 },
        { nombre: "TE",    precio: 1.0 }
      ],
      postre: [
        { nombre: "FRUTA",     precio: 1.5 },
        { nombre: "YOGURT",    precio: 1.0 },
        { nombre: "BIZCOCHO",  precio: 2.0 }
      ]
    },
    extras: [
      { nombre: "MANTEQUILLA", precio: 0.5 },
      { nombre: "MERMELADA",   precio: 0.5 },
      { nombre: "ZUMO EXTRA",  precio: 1.0 }
    ]
  },

  comida: {
    nombre: "LUNCH",
    emoji: "☀️",
    horario: "12:00 - 16:59",
    platos: {
      principal: [
        { nombre: "PASTA",   precio: 3.0 },
        { nombre: "ARROZ",   precio: 2.0 },
        { nombre: "ALUBIAS", precio: 4.0 }
      ],
      secundario: [
        { nombre: "CARNE",        precio: 3.0 },
        { nombre: "PESCADO",      precio: 1.5 },
        { nombre: "HAMBURGUESA",  precio: 4.0 }
      ],
      postre: [
        { nombre: "CAFE",   precio: 1.0 },
        { nombre: "FRUTA",  precio: 1.5 },
        { nombre: "YOGURT", precio: 2.0 }
      ]
    },
    extras: [
      { nombre: "NACHOS",   precio: 1.0 },
      { nombre: "PAN",      precio: 0.5 },
      { nombre: "REFRESCO", precio: 1.5 }
    ]
  },

  cena: {
    nombre: "CENA",
    emoji: "🌙",
    horario: "17:00 - 23:59",
    platos: {
      principal: [
        { nombre: "SOPA",      precio: 3.0 },
        { nombre: "ENSALADA",  precio: 2.5 },
        { nombre: "SALMON",    precio: 6.0 }
      ],
      secundario: [
        { nombre: "POLLO",       precio: 4.0 },
        { nombre: "CORDERO",     precio: 5.0 },
        { nombre: "VEGETARIANO", precio: 3.5 }
      ],
      postre: [
        { nombre: "HELADO", precio: 2.0 },
        { nombre: "TARTA",  precio: 3.0 },
        { nombre: "FLAN",   precio: 2.5 }
      ]
    },
    extras: [
      { nombre: "VINO",  precio: 3.0 },
      { nombre: "AGUA",  precio: 0.5 },
      { nombre: "CAFE",  precio: 1.5 }
    ]
  }
};

// ── 2. MENSAJES ALEATORIOS DE CONFIRMACIÓN ──────────────────

const MENSAJES_ELECCION = [
  "¡Excelente elección! 👌",
  "¡Mmm, qué rico! 😋",
  "¡Un clásico irresistible! ✨",
  "¡Muy buen gusto! 🌟",
  "¡El chef lo aprueba! 👨‍🍳",
  "¡Fantástica decisión! 🎉",
  "¡Eso sí que sabe! 🔥",
  "¡Nuestra especialidad de la casa! ⭐",
  "¡Sabrosísimo! Seguro que te encanta 😍",
  "¡Apuntado! Vas a alucinar con ese plato 🤌"
];

/**
 * Devuelve un mensaje aleatorio del array MENSAJES_ELECCION.
 * @returns {string}
 */
function obtenerMensajeAleatorio() {
  const indice = Math.floor(Math.random() * MENSAJES_ELECCION.length);
  return MENSAJES_ELECCION[indice];
}

// ── 3. DETERMINAR MENÚ SEGÚN HORA ───────────────────────────

/**
 * Recibe hora (0-23) y minutos (0-59), devuelve el objeto de menú
 * correspondiente o null si está fuera de horario.
 * @param {number} hora
 * @param {number} minutos
 * @returns {object|null}
 */
function obtenerMenuPorHora(hora, minutos) {
  const totalMinutos = hora * 60 + minutos;
  if (totalMinutos >= 360  && totalMinutos < 720)  return MENUS.desayuno; // 06:00-11:59
  if (totalMinutos >= 720  && totalMinutos < 1020) return MENUS.comida;   // 12:00-16:59
  if (totalMinutos >= 1020 && totalMinutos <= 1439) return MENUS.cena;    // 17:00-23:59
  return null;
}

// ── 4. PEDIR HORA AL USUARIO ─────────────────────────────────

/**
 * Solicita la hora mediante prompt con validación en bucle while.
 * Devuelve { hora, minutos } o null si el usuario cancela.
 * @returns {{ hora: number, minutos: number }|null}
 */
function pedirHora() {
  const FORMATO_REGEX = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;
  let horaValida = false;
  let hora, minutos;

  while (!horaValida) {
    const input = prompt(
      "¡Bienvenido/a! Por favor introduzca una hora con el formato hh:mm (24 horas)\n\n" +
      "Ejemplo: 08:30 · 13:00 · 20:45"
    );

    // Usuario pulsó Cancelar
    if (input === null) {
      alert("Has cancelado el proceso. ¡Hasta pronto! 👋");
      return null;
    }

    const inputLimpio = input.trim();

    // Validar formato
    if (!FORMATO_REGEX.test(inputLimpio)) {
      alert("⚠️ Formato incorrecto.\nUsa el formato hh:mm — por ejemplo: 15:00");
      continue;
    }

    const partes = inputLimpio.split(":");
    hora    = parseInt(partes[0], 10);
    minutos = parseInt(partes[1], 10);

    // Validar que haya menú disponible para esa hora
    const menu = obtenerMenuPorHora(hora, minutos);
    if (!menu) {
      alert(
        "⚠️ Lo sentimos, fuera de horario de servicio.\n\n" +
        "🌅 Desayuno: 06:00 - 11:59\n" +
        "☀️ Comida:   12:00 - 16:59\n" +
        "🌙 Cena:     17:00 - 23:59"
      );
      continue;
    }

    horaValida = true;
  }

  return { hora, minutos };
}

// ── 5. MOSTRAR MENÚ DISPONIBLE ───────────────────────────────

/**
 * Muestra al usuario un alert con el menú completo asignado.
 * @param {object} menu
 */
function mostrarMenuDisponible(menu) {
  const { principal, secundario, postre } = menu.platos;

  const listaPrincipal  = principal.map(p  => p.nombre).join(" - ");
  const listaSecundario = secundario.map(p => p.nombre).join(" - ");
  const listaPostre     = postre.map(p     => p.nombre).join(" - ");

  alert(
    `${menu.emoji} ¡Bienvenido/a! El menú que le corresponde es el MENÚ ${menu.nombre}\n\n` +
    `PRINCIPAL:\n${listaPrincipal}\n\n` +
    `SECUNDARIO:\n${listaSecundario}\n\n` +
    `POSTRE:\n${listaPostre}`
  );
}

// ── 6. ELEGIR UN PLATO ───────────────────────────────────────

/**
 * Solicita al usuario que elija un plato del array de opciones.
 * Bucle while hasta que la elección sea válida.
 * No distingue mayúsculas/minúsculas.
 * @param {string} tipoPlato — "PRINCIPAL" | "SECUNDARIO" | "POSTRE"
 * @param {Array}  opciones  — array de { nombre, precio }
 * @returns {object|null}    — plato elegido o null si cancela
 */
function elegirPlato(tipoPlato, opciones) {
  const listaOpciones = opciones
    .map(p => `  • ${p.nombre} (${p.precio.toFixed(2)}€)`)
    .join("\n");

  let platoElegido = null;

  while (!platoElegido) {
    const input = prompt(
      `Ahora toca elegir el plato ${tipoPlato}. Díganos qué prefiere:\n\n` +
      `${listaOpciones}`
    );

    // Usuario pulsó Cancelar
    if (input === null) {
      alert("Has cancelado la selección. ¡Hasta pronto! 👋");
      return null;
    }

    // Normalizar: quitar espacios y convertir a mayúsculas
    const inputNormalizado = input.trim().toUpperCase();

    platoElegido = opciones.find(p => p.nombre === inputNormalizado);

    if (!platoElegido) {
      alert("¡Vaya...!! Ese plato no existe, ¡prueba de nuevo!! 🔄");
    } else {
      alert(`${obtenerMensajeAleatorio()}\n\nHas elegido: ${platoElegido.nombre} — ${platoElegido.precio.toFixed(2)}€`);
    }
  }

  return platoElegido;
}

// ── 7. ELEGIR EXTRA (OPCIONAL) ───────────────────────────────

/**
 * Pregunta si el usuario quiere un extra y, si acepta, le muestra
 * las opciones del menú. Devuelve el extra elegido o null.
 * @param {Array} extras — array de { nombre, precio }
 * @returns {object|null}
 */
function elegirExtra(extras) {
  const quiereExtra = confirm("¿Deseas añadir algún extra a tu pedido? 🍟");
  if (!quiereExtra) return null;

  const listaExtras = extras
    .map(e => `  • ${e.nombre} (${e.precio.toFixed(2)}€)`)
    .join("\n");

  let extraElegido = null;

  while (!extraElegido) {
    const input = prompt(
      `Elige tu extra:\n\n${listaExtras}\n\n` +
      `(Escribe NINGUNO para no añadir extra)`
    );

    // Usuario pulsó Cancelar
    if (input === null) return null;

    const inputNormalizado = input.trim().toUpperCase();

    if (inputNormalizado === "NINGUNO") return null;

    extraElegido = extras.find(e => e.nombre === inputNormalizado);

    if (!extraElegido) {
      alert("⚠️ Ese extra no existe. ¡Prueba de nuevo o escribe NINGUNO para salir! 🔄");
    } else {
      alert(`${obtenerMensajeAleatorio()}\n\n¡Perfecto! Has añadido: ${extraElegido.nombre} — ${extraElegido.precio.toFixed(2)}€`);
    }
  }

  return extraElegido;
}

// ── 8. MOSTRAR FACTURA FINAL ─────────────────────────────────

/**
 * Genera y muestra la factura completa en un alert.
 * @param {object} menu   — objeto de menú completo
 * @param {object} pedido — { principal, secundario, postre, extra }
 */
function mostrarFactura(menu, pedido) {
  const separador  = "══════════════════════════════";
  const lineaFina  = "──────────────────────────────";

  let total =
    pedido.principal.precio +
    pedido.secundario.precio +
    pedido.postre.precio;

  let factura =
    `🧾 FACTURA — MENÚ ${menu.nombre} ${menu.emoji}\n` +
    `${separador}\n` +
    `Estos son los platos del menú ${menu.nombre} seleccionados:\n\n` +
    `PRINCIPAL:   ${pedido.principal.nombre}  -->  ${pedido.principal.precio.toFixed(2)}€\n` +
    `SECUNDARIO:  ${pedido.secundario.nombre}  -->  ${pedido.secundario.precio.toFixed(2)}€\n` +
    `POSTRE:      ${pedido.postre.nombre}  -->  ${pedido.postre.precio.toFixed(2)}€\n`;

  if (pedido.extra) {
    total += pedido.extra.precio;
    factura += `\nExtras: ${pedido.extra.nombre}  -->  ${pedido.extra.precio.toFixed(2)}€\n`;
  }

  factura +=
    `\n${lineaFina}\n` +
    `TOTAL:  ${total.toFixed(2)}€\n` +
    `${separador}`;

  alert(factura);
}

// ── 9. FUNCIÓN PRINCIPAL ─────────────────────────────────────

/**
 * Orquesta todo el flujo de la aplicación:
 * 1) Pide hora → 2) Determina menú → 3) Muestra menú →
 * 4) Elige platos → 5) Extra → 6) Factura.
 */
function iniciarAplicacion() {
  // PASO 1 — Pedir hora
  const tiempo = pedirHora();
  if (!tiempo) return; // El usuario canceló

  // PASO 2 — Determinar menú
  const menu = obtenerMenuPorHora(tiempo.hora, tiempo.minutos);

  // PASO 3 — Mostrar opciones del menú
  mostrarMenuDisponible(menu);

  // PASO 4 — Elegir platos (con bucle while interno en cada función)
  const platoPrincipal = elegirPlato("PRINCIPAL", menu.platos.principal);
  if (!platoPrincipal) return;

  const platoSecundario = elegirPlato("SECUNDARIO", menu.platos.secundario);
  if (!platoSecundario) return;

  const platoPostre = elegirPlato("POSTRE", menu.platos.postre);
  if (!platoPostre) return;

  // PASO 5 — Extra opcional
  const extra = elegirExtra(menu.extras);

  // PASO 6 — Mostrar factura
  mostrarFactura(menu, {
    principal:  platoPrincipal,
    secundario: platoSecundario,
    postre:     platoPostre,
    extra:      extra
  });

  // Mensaje de despedida
  alert("¡Gracias por tu visita! ¡Buen provecho! 🍽️\n\nHasta pronto 👋");
}
