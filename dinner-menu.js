// ============================================================
//  DINNER MENU — JavaScript Puro
//  Autor: Open Consultech Bootcamp
//  Descripcion: Seleccion de menu segun hora del dia
// ============================================================

// ── 1. DATOS DE LOS MENUS ───────────────────────────────────

const MENUS = {
  desayuno: {
    nombre: "DESAYUNO",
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
        { nombre: "FRUTA",    precio: 1.5 },
        { nombre: "YOGURT",   precio: 1.0 },
        { nombre: "BIZCOCHO", precio: 2.0 }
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
    horario: "12:00 - 16:59",
    platos: {
      principal: [
        { nombre: "PASTA",   precio: 3.0 },
        { nombre: "ARROZ",   precio: 2.0 },
        { nombre: "ALUBIAS", precio: 4.0 }
      ],
      secundario: [
        { nombre: "CARNE",       precio: 3.0 },
        { nombre: "PESCADO",     precio: 1.5 },
        { nombre: "HAMBURGUESA", precio: 4.0 }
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
    horario: "17:00 - 23:59",
    platos: {
      principal: [
        { nombre: "SOPA",     precio: 3.0 },
        { nombre: "ENSALADA", precio: 2.5 },
        { nombre: "SALMON",   precio: 6.0 }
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

// ── 2. MENSAJES ALEATORIOS ───────────────────────────────────

const MENSAJES_ELECCION = [
  "Excelente eleccion!",
  "Muy buen gusto!",
  "El chef lo aprueba!",
  "Fantastica decision!",
  "Buena eleccion!",
  "Nuestra especialidad de la casa!",
  "Sin duda una gran opcion!",
  "Sabrosisimo, te va a encantar!"
];

function obtenerMensajeAleatorio() {
  const indice = Math.floor(Math.random() * MENSAJES_ELECCION.length);
  return MENSAJES_ELECCION[indice];
}

// ── 3. DETERMINAR MENU SEGUN HORA ────────────────────────────

function obtenerMenuPorHora(hora, minutos) {
  const totalMinutos = hora * 60 + minutos;
  if (totalMinutos >= 360  && totalMinutos < 720)  return MENUS.desayuno;
  if (totalMinutos >= 720  && totalMinutos < 1020) return MENUS.comida;
  if (totalMinutos >= 1020 && totalMinutos <= 1439) return MENUS.cena;
  return null;
}

// ── 4. PEDIR HORA ────────────────────────────────────────────

function pedirHora() {
  const FORMATO_REGEX = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;
  let horaValida = false;
  let hora, minutos;

  while (!horaValida) {
    const input = prompt(
      "Bienvenido/a! Por favor introduzca una hora con el formato hh:mm (24 horas)\n\n" +
      "Ejemplo: 08:30  |  13:00  |  20:45"
    );

    if (input === null) {
      alert("Has cancelado el proceso. Hasta pronto!");
      return null;
    }

    const inputLimpio = input.trim();

    if (!FORMATO_REGEX.test(inputLimpio)) {
      alert(
        "ERROR: Formato incorrecto.\n\n" +
        "Debes usar el formato hh:mm\n" +
        "Ejemplo correcto: 15:00"
      );
      continue;
    }

    const partes = inputLimpio.split(":");
    hora    = parseInt(partes[0], 10);
    minutos = parseInt(partes[1], 10);

    const menu = obtenerMenuPorHora(hora, minutos);
    if (!menu) {
      alert(
        "ERROR: Fuera de horario de servicio.\n\n" +
        "Horarios disponibles:\n" +
        "  DESAYUNO: 06:00 - 11:59\n" +
        "  COMIDA:   12:00 - 16:59\n" +
        "  CENA:     17:00 - 23:59"
      );
      continue;
    }

    horaValida = true;
  }

  return { hora, minutos };
}

// ── 5. MOSTRAR MENU DISPONIBLE ───────────────────────────────

function mostrarMenuDisponible(menu) {
  const { principal, secundario, postre } = menu.platos;

  const listaPrincipal  = principal.map(p  => p.nombre).join(" - ");
  const listaSecundario = secundario.map(p => p.nombre).join(" - ");
  const listaPostre     = postre.map(p     => p.nombre).join(" - ");

  alert(
    "Bienvenido/a! El menu que le corresponde es el MENU " + menu.nombre + "\n\n" +
    "PRINCIPAL:\n" + listaPrincipal + "\n\n" +
    "SECUNDARIO:\n" + listaSecundario + "\n\n" +
    "POSTRE:\n" + listaPostre
  );
}

// ── 6. ELEGIR UN PLATO ───────────────────────────────────────

function elegirPlato(tipoPlato, opciones) {
  const listaOpciones = opciones
    .map(p => "  " + p.nombre + " (" + p.precio.toFixed(2) + "EUR)")
    .join("\n");

  let platoElegido = null;

  while (!platoElegido) {
    const input = prompt(
      "Ahora toca elegir el plato " + tipoPlato + ". Diganos que prefiere:\n\n" +
      listaOpciones
    );

    if (input === null) {
      alert("Has cancelado la seleccion. Hasta pronto!");
      return null;
    }

    const inputNormalizado = input.trim().toUpperCase();
    platoElegido = opciones.find(p => p.nombre === inputNormalizado);

    if (!platoElegido) {
      alert(
        "ERROR: Ese plato no existe, pruebe de nuevo!!\n\n" +
        "Opciones disponibles:\n" + listaOpciones
      );
    } else {
      alert(
        obtenerMensajeAleatorio() + "\n\n" +
        "Has elegido: " + platoElegido.nombre + "  -->  " + platoElegido.precio.toFixed(2) + "EUR"
      );
    }
  }

  return platoElegido;
}

// ── 7. ELEGIR EXTRA ──────────────────────────────────────────

function elegirExtra(extras) {
  const quiereExtra = confirm("Deseas anadir algun extra a tu pedido?");
  if (!quiereExtra) return null;

  const listaExtras = extras
    .map(e => "  " + e.nombre + " (" + e.precio.toFixed(2) + "EUR)")
    .join("\n");

  let extraElegido = null;

  while (!extraElegido) {
    const input = prompt(
      "Elige tu extra:\n\n" + listaExtras + "\n\n" +
      "(Escribe NINGUNO para no anadir extra)"
    );

    if (input === null) return null;

    const inputNormalizado = input.trim().toUpperCase();
    if (inputNormalizado === "NINGUNO") return null;

    extraElegido = extras.find(e => e.nombre === inputNormalizado);

    if (!extraElegido) {
      alert(
        "ERROR: Ese extra no existe, prueba de nuevo!\n\n" +
        "Opciones disponibles:\n" + listaExtras + "\n\n" +
        "(O escribe NINGUNO para salir)"
      );
    } else {
      alert(
        obtenerMensajeAleatorio() + "\n\n" +
        "Has anadido: " + extraElegido.nombre + "  -->  " + extraElegido.precio.toFixed(2) + "EUR"
      );
    }
  }

  return extraElegido;
}

// ── 8. FACTURA FINAL ─────────────────────────────────────────

function mostrarFactura(menu, pedido) {
  let total =
    pedido.principal.precio +
    pedido.secundario.precio +
    pedido.postre.precio;

  let factura =
    "FACTURA — MENU " + menu.nombre + "\n" +
    "==============================\n" +
    "Estos son los platos del menu " + menu.nombre + " seleccionados:\n\n" +
    "PRINCIPAL:   " + pedido.principal.nombre  + "  -->  " + pedido.principal.precio.toFixed(2)  + "EUR\n" +
    "SECUNDARIO:  " + pedido.secundario.nombre + "  -->  " + pedido.secundario.precio.toFixed(2) + "EUR\n" +
    "POSTRE:      " + pedido.postre.nombre     + "  -->  " + pedido.postre.precio.toFixed(2)     + "EUR\n";

  if (pedido.extra) {
    total += pedido.extra.precio;
    factura += "\nExtras: " + pedido.extra.nombre + "  -->  " + pedido.extra.precio.toFixed(2) + "EUR\n";
  }

  factura +=
    "\n------------------------------\n" +
    "TOTAL:  " + total.toFixed(2) + "EUR\n" +
    "==============================";

  alert(factura);
}

// ── 9. FUNCION PRINCIPAL ─────────────────────────────────────

function iniciarAplicacion() {
  const tiempo = pedirHora();
  if (!tiempo) return;

  const menu = obtenerMenuPorHora(tiempo.hora, tiempo.minutos);

  mostrarMenuDisponible(menu);

  const platoPrincipal = elegirPlato("PRINCIPAL", menu.platos.principal);
  if (!platoPrincipal) return;

  const platoSecundario = elegirPlato("SECUNDARIO", menu.platos.secundario);
  if (!platoSecundario) return;

  const platoPostre = elegirPlato("POSTRE", menu.platos.postre);
  if (!platoPostre) return;

  const extra = elegirExtra(menu.extras);

  mostrarFactura(menu, {
    principal:  platoPrincipal,
    secundario: platoSecundario,
    postre:     platoPostre,
    extra:      extra
  });

  alert("Gracias por tu visita! Buen provecho!\n\nHasta pronto.");
}

// ── INICIO DE LA APLICACION ──────────────────────────────────
iniciarAplicacion();
