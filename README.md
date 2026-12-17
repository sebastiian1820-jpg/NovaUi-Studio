# ◈ NovaUI Studio

**Diseñador visual avanzado de interfaces móviles** inspirado en herramientas líderes como **Figma**, **Penpot**, **FlutterFlow** y **Framer**. Funciona directamente en el navegador, sin dependencias obligatorias, y permite **exportar a formatos legibles y código listo para producción** (Flutter, React Native, SwiftUI, Jetpack Compose, HTML, SVG, W3C Design Tokens y JSON nativo) además de **importar archivos para continuar diseñándolos sin pérdida**.

![Estado](https://img.shields.io/badge/estado-v1.0.0-6366f1)
![Licencia](https://img.shields.io/badge/licencia-MIT-10b981)
![Dependencias](https://img.shields.io/badge/dependencias-0%20externas-0ea5e9)

## ✨ Características principales

- **Lienzo multipantalla de precisión**: crea, cambia y elimina pantallas dentro del mismo proyecto con vista de marco realista (`iPhone 16 Pro`, `iPhone SE`, `Pixel 9` y `Galaxy S24`).
- **Cuadrícula, snap y guías inteligentes**: alinea componentes al centro del dispositivo o a la grilla de 8px con redimensionamiento desde las esquinas.
- **Librería de componentes móviles**: AppBar, navegación inferior, tarjetas, contenedores, botones, inputs, interruptores, FAB, encabezados, párrafos, insignias, avatares, items de lista, imágenes, barras de progreso y gráficos.
- **Plantillas rápidas**: pantallas preconstruidas de Login Moderno y Producto E-Commerce listas para personalizar.
- **Árbol de capas**: reordenamiento (`z-index`), visibilidad (ojo), bloqueo contra edición accidental y selección sincronizada.
- **Inspector contextual**: posición/tamaño, relleno, borde, radio de esquina, opacidad, elevación/sombra, tipografía e interactividad (`onTap → Navegar a pantalla`).
- **Design Tokens globales**: paleta de colores, tipografía base y radio global editables y exportables en formato estándar W3C.
- **Reproductor de prototipos**: prueba la navegación entre pantallas con transiciones desde el botón **▶ Probar**.
- **Atajos de productividad**: `Ctrl+Z` / `Ctrl+Y` (Deshacer/Rehacer), `Ctrl+D` (Duplicar), `Supr` (Eliminar), flechas para mover (`Shift+Flecha` para saltos de 10px) y autoguardado en `localStorage`.

## ⤒ Formatos de exportación

| Formato | Extensión | Uso principal | Re-importable |
| :--- | :--- | :--- | :--- |
| **NovaUI Project JSON** | `.novaui.json` | Guardar/compartir el proyecto completo en Git | Sí (100% sin pérdida) |
| **W3C Design Tokens** | `.tokens.json` | Sistemas de diseño (Style Dictionary, Figma, Penpot) | Sí |
| **Flutter / Dart** | `.dart` | Widget `StatelessWidget` con `Stack`/`Positioned` | — |
| **React Native / Expo** | `.jsx` | Componente funcional con `StyleSheet.create` | — |
| **SwiftUI** | `.swift` | Vista declarativa nativa para iOS | — |
| **Jetpack Compose** | `.kt` | `@Composable` en Kotlin para Android | — |
| **HTML + CSS** | `.html` | Vista previa web independiente | Sí (básico) |
| **SVG Vectorial** | `.svg` | Edición en Figma, Penpot, Illustrator o Inkscape | Sí |

## ⤓ Importación para seguir diseñando

Desde el botón **⤓ Importar** puedes arrastrar un archivo o pegar el contenido directamente. El analizador detecta automáticamente el formato, muestra un resumen de validación y te permite elegir entre **reemplazar** o **añadir como pantallas nuevas**:

- `.novaui.json` (restaura pantallas, capas, tokens y enlaces de prototipo)
- `.tokens.json` (actualiza la paleta global de tokens)
- JSON simplificado de nodos (estilo Figma / Penpot)
- `.svg` y `.html` (convierte nodos en capas editables)

## 🚀 Inicio rápido

### Opción 1: Abrir directamente
Abre `index.html` en cualquier navegador moderno (Chrome, Edge, Firefox, Safari).

### Opción 2: Servidor local
```bash
npm start
# o con Python:
python3 -m http.server 8080
```
Luego visita `http://localhost:8080`.

## 🧪 Pruebas

```bash
python3 tests/smoke_test.py
```

## 📁 Estructura del repositorio

```text
novaui-studio/
├── index.html                  # Interfaz principal del estudio
├── css/styles.css              # Sistema visual oscuro del editor
├── js/
│   ├── state.js                # Estado multipantalla, tokens e historial Undo/Redo
│   ├── components.js           # Catálogo de componentes y plantillas
│   ├── renderer.js             # Renderizado del lienzo y guías inteligentes
│   ├── inspector.js            # Panel de propiedades e interactividad
│   ├── exporters.js            # Generadores JSON, Flutter, RN, SwiftUI, Compose, HTML, SVG
│   ├── importers.js            # Analizador universal de importación
│   ├── prototype.js            # Reproductor interactivo de prototipos
│   └── app.js                  # Controlador principal y atajos
├── examples/                   # Proyectos y tokens de ejemplo
├── docs/                       # Arquitectura y especificación de formatos
├── tests/smoke_test.py         # Pruebas automáticas de integridad
└── .github/                    # Workflows CI y plantillas de Issues/PR
```

## 🤝 Contribuciones

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para enviar mejoras, nuevos componentes o nuevos exportadores.

## 📄 Licencia

Distribuido bajo licencia **MIT**. Consulta [LICENSE](LICENSE).
