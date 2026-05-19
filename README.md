# 🍽️ Dinner Menu — JavaScript Puro

Proyecto del Bootcamp Full Stack · Open Consultech

---

## 📋 Descripción

Aplicación de selección de menú de restaurante en **JavaScript puro** (sin frameworks ni librerías externas). Basada en prompts y alerts nativos del navegador, determina el menú disponible según la hora que introduce el cliente y le guía por la selección de platos.

---

## 🚀 Cómo ejecutar

1. Clona el repositorio:
   ```bash
   git clone https://github.com/TU_USUARIO/dinner-menu.git
   cd dinner-menu
   ```

2. Abre `index.html` directamente en el navegador (doble clic) o usa Live Server en VS Code.

3. Pulsa el botón **▶ Iniciar pedido** y sigue las instrucciones.

> También puedes copiar `dinner-menu.js` directamente en [CodePen](https://codepen.io) o cualquier sandbox JS.

---

## 🕐 Lógica de horarios

| Hora introducida | Menú asignado |
|---|---|
| 06:00 — 11:59 | 🌅 **DESAYUNO** |
| 12:00 — 16:59 | ☀️ **LUNCH / COMIDA** |
| 17:00 — 23:59 | 🌙 **CENA** |

---

## 🍴 Estructura de cada menú

Cada menú tiene **3 platos** con **3 opciones** y **precios**:

### 🌅 Desayuno
| Plato | Opciones |
|---|---|
| Principal | TOSTADAS (2€) · CEREALES (1.5€) · CROISSANT (2.5€) |
| Secundario | ZUMO (1€) · CAFE (1.5€) · TE (1€) |
| Postre | FRUTA (1.5€) · YOGURT (1€) · BIZCOCHO (2€) |
| Extras | MANTEQUILLA · MERMELADA · ZUMO EXTRA |

### ☀️ Comida / Lunch
| Plato | Opciones |
|---|---|
| Principal | PASTA (3€) · ARROZ (2€) · ALUBIAS (4€) |
| Secundario | CARNE (3€) · PESCADO (1.5€) · HAMBURGUESA (4€) |
| Postre | CAFE (1€) · FRUTA (1.5€) · YOGURT (2€) |
| Extras | NACHOS · PAN · REFRESCO |

### 🌙 Cena
| Plato | Opciones |
|---|---|
| Principal | SOPA (3€) · ENSALADA (2.5€) · SALMON (6€) |
| Secundario | POLLO (4€) · CORDERO (5€) · VEGETARIANO (3.5€) |
| Postre | HELADO (2€) · TARTA (3€) · FLAN (2.5€) |
| Extras | VINO · AGUA · CAFE |

---

## ⚙️ Características técnicas

- ✅ **JavaScript puro** — sin dependencias externas
- ✅ **Validación con `while`** — no avanza hasta input correcto
- ✅ **Case-insensitive** — `pasta`, `PASTA`, `Pasta` son equivalentes
- ✅ **Mensajes aleatorios** — feedback diferente en cada elección
- ✅ **Gestión de errores** — mensajes claros en cada paso
- ✅ **Extras opcionales** — el usuario puede añadir o saltar
- ✅ **Factura final** — muestra todos los platos, precios y total
- ✅ **Cancelación segura** — el usuario puede salir en cualquier momento

---

## 📁 Estructura del proyecto

```
dinner-menu/
├── index.html       ← Página de inicio con botón para lanzar
├── dinner-menu.js   ← Toda la lógica de la aplicación
└── README.md        ← Este archivo
```

---

## 👩‍💻 Tecnologías

- HTML5
- CSS3
- JavaScript ES6+

---

## 📬 Contacto

Desarrollado como ejercicio del Bootcamp Full Stack · **Open Consultech**  
[www.openconsultech.net](https://www.openconsultech.net)
