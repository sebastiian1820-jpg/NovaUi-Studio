# Arquitectura de NovaUI Studio

NovaUI Studio sigue una arquitectura modular en JavaScript puro (sin paso de compilación requerido) inspirada en los editores vectoriales y de UI modernos:

1. **`NovaState` (`js/state.js`)**  
   Fuente única de la verdad. Gestiona el árbol de pantallas (`screens[]`), elementos (`elements[]`), `tokens`, `devicePreset`, historial inmutable de `Undo`/`Redo` y persistencia en `localStorage`.

2. **`NovaComponents` (`js/components.js`)**  
   Define la paleta de componentes móviles y las plantillas de pantalla preconstruidas.

3. **`NovaRenderer` (`js/renderer.js`)**  
   Convierte el modelo de datos JSON en nodos DOM posicionados dentro del marco de dispositivo seleccionado, incluyendo manijas de redimensionamiento y guías inteligentes de alineación.

4. **`NovaInspector` (`js/inspector.js`)**  
   Genera dinámicamente los controles de edición según el elemento seleccionado (geometría, apariencia, tipografía e interactividad de prototipo).

5. **`NovaExporters` (`js/exporters.js`)**  
   Serializadores puros que transforman una pantalla o el proyecto completo a formatos legibles (`.novaui.json`, `.tokens.json`, `.dart`, `.jsx`, `.swift`, `.kt`, `.html`, `.svg`).

6. **`NovaImporters` (`js/importers.js`)**  
   Detecta el formato de entrada, valida su estructura y lo traduce de vuelta al esquema `novaui.project/1.0`.

7. **`NovaPrototype` (`js/prototype.js`)**  
   Ejecuta las transiciones `action.type === "navigate"` configuradas en el inspector para probar flujos reales de aplicación.
