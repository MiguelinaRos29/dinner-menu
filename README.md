# Dinner Menu — JavaScript Puro

Proyecto del Bootcamp Full Stack · Miguelina Rosario

---

## Descripcion

Aplicacion de seleccion de menu de restaurante en **JavaScript puro** (sin frameworks ni librerias externas). Basada en prompts y alerts nativos del navegador, determina el menu disponible segun la hora que introduce el cliente y le guia por la seleccion de platos.

---

## Como ejecutar

1. Clona el repositorio:
   ```bash
   git clone https://github.com/MiguelinaRos29/dinner-menu.git
   cd dinner-menu
   ```

2. Abre `index.html` directamente en el navegador (doble clic) o usa Live Server en VS Code.

3. Pulsa el boton **Iniciar pedido** y sigue las instrucciones.

> Tambien puedes copiar `dinner-menu.js` directamente en [CodePen](https://codepen.io) o cualquier sandbox JS.

---

## Logica de horarios

| Hora introducida | Menu asignado |
|---|---|
| 06:00 — 11:59 | DESAYUNO |
| 12:00 — 16:59 | LUNCH / COMIDA |
| 17:00 — 23:59 | CENA |

---

## Estructura de cada menu

Cada menu tiene **3 platos** con **3 opciones** y **precios**:

### Desayuno
| Plato | Opciones |
|---|---|
| Principal | TOSTADAS (2EUR) · CEREALES (1.5EUR) · CROISSANT (2.5EUR) |
| Secundario | ZUMO (1EUR) · CAFE (1.5EUR) · TE (1EUR) |
| Postre | FRUTA (1.5EUR) · YOGURT (1EUR) · BIZCOCHO (2EUR) |
| Extras | MANTEQUILLA · MERMELADA · ZUMO EXTRA |

### Comida / Lunch
| Plato | Opciones |
|---|---|
| Principal | PASTA (3EUR) · ARROZ (2EUR) · ALUBIAS (4EUR) |
| Secundario | CARNE (3EUR) · PESCADO (1.5EUR) · HAMBURGUESA (4EUR) |
| Postre | CAFE (1EUR) · FRUTA (1.5EUR) · YOGURT (2EUR) |
| Extras | NACHOS · PAN · REFRESCO |

### Cena
| Plato | Opciones |
|---|---|
| Principal | SOPA (3EUR) · ENSALADA (2.5EUR) · SALMON (6EUR) |
| Secundario | POLLO (4EUR) · CORDERO (5EUR) · VEGETARIANO (3.5EUR) |
| Postre | HELADO (2EUR) · TARTA (3EUR) · FLAN (2.5EUR) |
| Extras | VINO · AGUA · CAFE |

---

## Caracteristicas tecnicas

- JavaScript puro — sin dependencias externas
- Validacion con `while` — no avanza hasta input correcto
- Case-insensitive — `pasta`, `PASTA`, `Pasta` son equivalentes
- Mensajes aleatorios — feedback diferente en cada eleccion
- Gestion de errores — mensajes claros en cada paso
- Extras opcionales — el usuario puede anadir o saltar
- Factura final — muestra todos los platos, precios y total
- Cancelacion segura — el usuario puede salir en cualquier momento

---

## Estructura del proyecto

```
dinner-menu/
├── index.html       <- Pagina de inicio con boton para lanzar
├── dinner-menu.js   <- Toda la logica de la aplicacion
└── README.md        <- Este archivo
```

---

## Tecnologias

- HTML5
- CSS3
- JavaScript ES6+

---

## Autora

Miguelina Rosario — Bootcamp Full Stack
