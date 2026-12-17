# Especificación de Exportación e Importación

## 1. Esquema nativo `novaui.project/1.0`

Es el formato recomendado para **guardar en Git** y **re-importar sin pérdida**.

```json
{
  "schema": "novaui.project/1.0",
  "name": "Nombre de App",
  "devicePreset": "iphone16pro",
  "tokens": {
    "colors": { "primary": "#4F46E5", "background": "#F8FAFC" },
    "typography": { "fontFamily": "Inter, sans-serif", "baseSize": 14, "headingWeight": "700" },
    "spacing": { "base": 8, "radius": 16 }
  },
  "screens": [
    {
      "id": "scr_home",
      "name": "Inicio",
      "backgroundColor": "#F8FAFC",
      "elements": [
        {
          "id": "el_1",
          "type": "button",
          "name": "Btn Principal",
          "x": 20, "y": 240, "width": 353, "height": 48,
          "text": "Continuar",
          "fill": "#4F46E5", "color": "#FFFFFF",
          "radius": 14, "fontSize": 15, "fontWeight": "700",
          "action": { "type": "navigate", "targetScreenId": "scr_detail", "transition": "slide" }
        }
      ]
    }
  ]
}
```

## 2. Exportación a código de programación móvil

- **Flutter (`.dart`)**: genera un `StatelessWidget` con `Scaffold`, `SafeArea`, `Stack` y widgets `Positioned`.
- **React Native (`.jsx`)**: genera un componente funcional con `SafeAreaView`, `TouchableOpacity`, `TextInput` y `StyleSheet.create`.
- **SwiftUI (`.swift`)**: genera una estructura `View` con `ZStack`, `RoundedRectangle`, `Button` y `.position()`.
- **Jetpack Compose (`.kt`)**: genera una función `@Composable` con `Box`, `Surface`, `Button` y `Modifier.offset().size()`.

## 3. Re-importación soportada

- `.novaui.json`: restaura proyecto completo o añade pantallas nuevas.
- `.tokens.json`: actualiza la paleta de colores global.
- JSON de nodos (tipo Figma/Penpot): convierte arreglos `nodes` / `children` / `elements` a capas editables.
- `.svg` y `.html`: extrae formas, textos, botones, campos e imágenes a capas editables dentro del lienzo.
