# Guía de contribución

¡Gracias por contribuir a **NovaUI Studio**!

## Flujo de trabajo

1. Haz un fork del repositorio.
2. Crea una rama para tu mejora (`git checkout -b feat/nuevo-exportador`).
3. Realiza cambios enfocados y claros respetando la arquitectura sin dependencias externas.
4. Ejecuta las pruebas locales:
   ```bash
   python3 tests/smoke_test.py
   ```
5. Abre un Pull Request describiendo qué cambiaste y cómo probarlo.

## Ideas bienvenidas

- Nuevos componentes móviles (Bottom Sheet, Tab Bar, Carousel, Date Picker).
- Mejoras en generación de código Auto-Layout (`Column`/`Row`/`Flex`) para Flutter y Compose.
- Importación avanzada de estilos CSS y grupos anidados desde SVG.
