# BassTab Studio v0.3 — afinador, entrenador de estilos y detector ligero

Aplicación gratuita en desarrollo para Android (Capacitor + Vite + Three.js).

## Funciones implementadas en esta vista previa
- Bajo real y tablatura configurables por separado en 4, 5 o 6 cuerdas.
- Afinaciones estándar, medio tono abajo, un tono abajo y Drop D (4 cuerdas).
- Afinador cromático local por micrófono, con selección de cuerda y desviación en cents.
- Vista solo TAB, diapasón 3D y bajo completo.
- Modelo 3D de bajo genérico con 20, 22 o 24 trastes.
- La cámara sigue suavemente la posición seleccionada a lo largo del diapasón.
- No se dibujan manos artificiales en esta versión. Se muestran puntos de pisada; el número de dedo solo aparece cuando el usuario lo asigna.
- Editor de TAB con técnicas, compases, deshacer y exportación TXT.
- Exportar/importar proyectos JSON y guardado local en el teléfono.
- Reproductor de audio local, bajo sintetizado sencillo, ajuste de velocidad y metrónomo.
- Maestro de estilos con introducción, guía para construir una línea, ritmo y ejercicio en más de 20 estilos, además de género personalizado.
- Herramienta de escalas mayores, menores, pentatónicas, blues, dórica, mixolidia y menor armónica, con posiciones disponibles según cuerdas y afinación.
- Detector experimental monofónico de tono basado en YIN para fragmentos de hasta 20 segundos. El borrador de tablatura marca las notas dudosas y descarta las señales con confianza muy baja.

## Precisión y límites que deben quedar claros
El detector de esta versión es un seguidor de tono ligero, no un transcriptor neuronal de canción completa. Funciona mejor en una línea de bajo aislada o claramente audible. Puede confundir armónicos con la fundamental, y la mezcla polifónica puede producir falsos positivos. Las notas marcadas con `!` deben revisarse.

Spotify Basic Pitch TypeScript es el candidato principal para una futura etapa neuronal: su documentación oficial describe una red ligera de transcripción audio-a-MIDI, con soporte multipitch y pitch bends; los autores recomiendan trabajar con un instrumento a la vez. Aún no está integrado en el APK v0.3: antes se deben medir tamaño real, memoria, consumo, precisión y latencia en el Redmi Note 11 y comparar resultados con líneas de bajo reales. No se promete que un modelo de separación/transcripción pesado corra bien en 4 GB de RAM.

Las manos anatómicas se han dejado fuera deliberadamente porque una representación de baja calidad enseñaría posturas engañosas. Las guías de posición no sustituyen la animación real de la técnica. El modelo 3D del instrumento sigue siendo una maqueta genérica, no una reproducción exacta de un modelo comercial.

## Construir APK desde teléfono usando GitHub Actions
1. Descarga y descomprime el ZIP.
2. Sube todos los archivos y carpetas a un repositorio nuevo de GitHub, manteniendo `.github/workflows`.
3. Abre la pestaña **Actions** y ejecuta **Build Android APK** (o espera a que la compilación se active con el push).
4. Descarga el artefacto **BassTab-Studio-v0.3-debug-apk**.
5. Instala `app-debug.apk` en Android.

Es un APK de depuración para pruebas, no una app publicada ni firmada para Play Store. GitHub Actions compila el proyecto; no necesitas Windows ni una PC local, pero GitHub aplica límites de uso.

## Privacidad y funcionamiento sin conexión
Los archivos de audio se leen localmente en el navegador de la app. El afinador usa el micrófono solo después de pulsar Iniciar y no transmite el sonido. El editor, afinador, escalas, metrónomo y módulos incluidos no requieren cuenta ni API de pago. Esta versión no procesa enlaces de YouTube.
