# BassTab Studio — hoja de ruta técnica y educativa

## Principios de producto
- Gratis, sin anuncios obligatorios, suscripciones ni APIs de pago en las funciones esenciales.
- Offline primero: editor, afinador, escalas, metrónomo, reproductor local y lecciones descargadas deben funcionar sin conexión.
- Mejor mostrar “no estoy seguro” que inventar una nota o digitación.
- No mostrar manos 3D falsas: hasta contar con un rig anatómico correcto, enseñar puntos de pisada y puntos de ataque.
- Mantener un modo 2D para móviles que no puedan con WebGL.

## Funciones en v0.3
- Bajo real y TAB de salida independientes, cada uno con 4/5/6 cuerdas.
- Presets de afinación estándar, medio tono abajo, un tono abajo y Drop D de 4 cuerdas.
- Afinador cromático por micrófono con frecuencia, nota, cents y selección de cuerda.
- Vista 2D/3D con opción de auto-seguimiento de la posición y soporte de hasta 24 trastes.
- Puntos de pisada; dígito visible solo si el usuario lo asignó.
- Editor, audio local, sintetizador básico, metrónomo, tap tempo, velocidad de reproducción.
- Exportación TXT y JSON; recuperación local del proyecto.
- Detector YIN monofónico experimental, con confianza por evento y marcas de revisión.
- Maestros de géneros con ideas iniciales, ejercicios y líneas modelo editables.
- Escalas comunes con notas y primeras posiciones disponibles.

## IA / detección: arquitectura propuesta
1. Preprocesamiento local del audio: mono, nivel, ventana y estimación de ruido.
2. En teléfonos modestos: pitch tracking monofónico YIN/MPM con rango de bajo, detección de ataques y umbral de confianza.
3. Para transcripción polifónica: probar Spotify Basic Pitch TypeScript opcional/lazy-loaded, primero con audio de bajo aislado.
4. Separación de bajo: evaluar variantes pequeñas solo como experimento en Android; si el coste de memoria, calentamiento o batería es excesivo, dejarlo como análisis opcional en equipos más potentes. No requiere ni justifica una API de pago por defecto.
5. Postproceso musical: corrección de octavas, duración, onsets, silencios, compás, BPM y cuantización editable.
6. Mapeo MIDI a diapasón: buscar todas las posiciones posibles de la nota en el instrumento seleccionado; puntuar comodidad y continuidad; siempre permitir al usuario cambiar cuerda/traste.
7. Confianza calibrada con un conjunto de pruebas anotadas. Umbrales no deben llamarse “probabilidad de acierto” si no están calibrados.
8. Interfaz de revisión: alta confianza, revisar, no detectada. No insertar predicciones muy dudosas como hechos.

### Candidato neuronal principal: Spotify Basic Pitch TypeScript
- Documentado oficialmente como biblioteca TypeScript/Python de transcripción de audio a MIDI.
- Soporta polyphonic note transcription y pitch bends; trabaja mejor con un instrumento a la vez.
- Candidato abierto con licencia Apache 2.0 según el repositorio.
- No integrado aún en v0.3. Antes se medirá el peso real del modelo/runtime, memoria pico, latencia y precisión sobre bajos eléctricos/acústicos y mezclas densas.

### Separación de pistas
La separación de bajo sería un módulo opcional. Los modelos de separación con gigabytes de pesos no son apropiados para asumir que funcionarán bien con 4 GB de RAM total en el teléfono. La app no debe descargar ni ejecutar esos modelos sin mostrar antes el espacio y los requisitos.

## Visualizador 3D
- Próximo paso: mejorar cuerpo, puente, pastillas, perfil de mástil, trastes, cuerdas, marcadores e instrumentos acústicos.
- Auto-follow: interpolar target/cámara hasta el traste activo; usuario puede apagarlo y girar manualmente.
- Puntos de pisada por nota con cuerda, traste, dedo (si definido), técnica y duración.
- Guía mano de ataque con ubicación sugerida en cuerdas/puente, sin dibujar anatomía incorrecta.
- Modelos de manos futuros: rig de palma, falanges y articulaciones con proporciones realistas; diferentes animaciones para fingerstyle, slap, pop, tapping, hammer-on, pull-off, slide, bend, vibrato y chicoteo. No publicar hasta validar posturas y evitar que dedos atraviesen cuerdas/mástil.
- Calidad gráfica configurable: bajo consumo, equilibrada y alta; limitar DPR, luces y sombras según capacidad.

## Academia profesional
1. Preparación: postura, afinación, nombres de cuerdas, cuidado y técnica sin tensión.
2. Tiempo: subdivisión, lectura, metrónomo, compases, silencios y control de tempo.
3. Diapasón: notas, intervalos, tonos/semitonos, octavas, ubicación de notas y digitaciones.
4. Armonía: triadas, séptimas, escalas mayor/menor, pentatónicas, blues, modos, arpegios y progresiones.
5. Técnica: fingerstyle, alternancia, muting, hammer-on, pull-off, slide, bend, vibrato, armónicos, ghost notes, slap, pop, tapping.
6. Repertorio y géneros: regional mexicano (cumbia, norteño, banda, corrido, corrido tumbado, quebradita, sierreño, huapango), afrocaribeño (salsa, merengue, bachata, reggae, ska), rock, punk, metal, pop, funk, soul/R&B, disco, jazz, blues, country, bluegrass, gospel, bossa nova, samba, afrobeat, hip-hop, trap, house, techno, indie y fusión; más género personalizado.
7. Improvisación: escuchar la armonía, elegir notas objetivo, crear motivos, responder, llenar espacios, conectar acordes, transcribir de oído.
8. Competencias profesionales: lectura a primera vista, tocar con baterista/metrónomo, dinámica, articulación, consistencia, grabación y preparación de repertorio.

Cada género necesita lección propia con contexto, rol del bajo, armonía típica, patrón rítmico, audio original de ejemplo, ejercicios por tempo, errores comunes y variaciones. Los patrones modelo deben identificarse como ejercicios, no como reglas universales.

## Qué falta para una aplicación muy completa
- Afinador con calibración A4 (p. ej. 430–450 Hz), afinaciones personalizadas por cuerda y prueba de precisión con bajo real.
- Detector neuronal integrado, probado y calibrado; separación opcional, detección de tempo/compás, cuantización y duraciones.
- Sincronización robusta de tablatura con audio original, bucles A/B y control de velocidad sin cambiar tono.
- Reproductor polifónico/sintetizador de bajo de mayor calidad, sonidos fingerstyle/slap/pick y ajuste de tono.
- Exportación/importación MIDI, MusicXML y formatos Guitar Pro compatibles tras revisar bibliotecas y licencias.
- Editor de ritmos con duraciones, silencios, ligaduras, compases incompletos, swing y tresillos.
- Guardar bibliotecas de canciones, copia de seguridad, restauración y proyectos grandes.
- Lecciones completas, progresos, ejercicios personalizados y evaluación de ritmo/afinación.
- Grabación local del usuario y comparación temporal con el ejercicio (solo con permiso explícito de micrófono).
- Modo zurdo real (orden físico de cuerdas, espejo de mástil y orientación de mano), pruebas de accesibilidad y pruebas de batería/calor en Android.
- Pruebas automatizadas de afinaciones, mapeo de notas, reproducción, cámara 3D y recuperación de proyecto.

## Calidad del proyecto
Antes de llamar “terminada” a una función se necesita: prueba manual en Android, pruebas de dispositivos lentos, manejo de permisos/errores, control sin conexión, mediciones de memoria/temperatura y verificación de licencias.
