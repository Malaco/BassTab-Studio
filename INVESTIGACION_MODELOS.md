# Investigación de modelos y herramientas — BassTab Studio v0.3

Consulta realizada el 29 de diciembre de 2026.

## Songsterr
La ayuda pública de Songsterr dice que su AI Transcription recibe un enlace de YouTube o audio subido y puede generar pistas separadas para guitarra rítmica/líder, bajo, batería, voces, piano/teclados, cuerdas y vientos. También indica soporte de bajos de 4, 5 y 6 cuerdas y edición del resultado.

Songsterr no revela en esas páginas el nombre del modelo interno, arquitectura, pesos ni proveedor. Por eso este proyecto no afirma copiar su IA. La documentación pública describe la función, no su implementación.

## Spotify Basic Pitch TypeScript
El repositorio oficial `spotify/basic-pitch-ts` describe Basic Pitch como una red neuronal ligera de transcripción automática de música a MIDI, mantenida como librería TypeScript y Python. Tiene soporte multipitch y pitch bends, y el proyecto dice que funciona mejor cuando se analiza un instrumento a la vez. La licencia publicada es Apache 2.0.

Es el primer candidato para evaluar como motor neuronal de BassTab Studio, idealmente después de aislar el bajo. No está integrado en el APK v0.3; la integración se hará solo después de medir el tamaño y el rendimiento real en Android de 4 GB de RAM.

## YIN para el modo ligero
La documentación de Essentia describe PitchYin como un estimador de frecuencia fundamental para señales musicales monofónicas y devuelve un valor de confianza 0–1. BassTab v0.3 incorpora una implementación ligera inspirada en YIN para afinador y borrador de línea monofónica. No es un reemplazo de un modelo polifónico y puede confundir armónicos o notas solapadas.

## Separación de instrumentos
Los modelos de separación de fuentes pueden mejorar la transcripción al entregar una pista de bajo aislada, pero algunos pesan varios GB y requieren mucha memoria/GPU. No es sensato asumir que funcionarán en un Redmi Note 11 con 4 GB de RAM. Mantener esta etapa como opción condicionada a pruebas y hardware.

## Referencias oficiales
- Songsterr Help: https://www.songsterr.com/help
- Songsterr AI transcription: https://www.songsterr.com/new
- Spotify Basic Pitch TypeScript: https://github.com/spotify/basic-pitch-ts
- Spotify Basic Pitch Python: https://github.com/spotify/basic-pitch
- Essentia PitchYin: https://essentia.upf.edu/reference/std_PitchYin.html
- Essentia.js: https://mtg.github.io/essentia.js/
- Three.js: https://threejs.org/docs/
