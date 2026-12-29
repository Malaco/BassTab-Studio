import './style.css';
import { BassScene } from './fretboard.js';

const $ = id => document.getElementById(id);
const TUNINGS = {
  4: { names: ['E','A','D','G'], midi: [28,33,38,43] },
  5: { names: ['B','E','A','D','G'], midi: [23,28,33,38,43] },
  6: { names: ['B','E','A','D','G','C'], midi: [23,28,33,38,43,48] }
};
const NOTE_NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const SCALE_DATA = {
  major: { title: 'Escala mayor', formula: '1 · 2 · 3 · 4 · 5 · 6 · 7', intervals: [0,2,4,5,7,9,11] },
  minor: { title: 'Menor natural', formula: '1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7', intervals: [0,2,3,5,7,8,10] },
  pmajor: { title: 'Pentatónica mayor', formula: '1 · 2 · 3 · 5 · 6', intervals: [0,2,4,7,9] },
  pminor: { title: 'Pentatónica menor', formula: '1 · ♭3 · 4 · 5 · ♭7', intervals: [0,3,5,7,10] },
  blues: { title: 'Blues', formula: '1 · ♭3 · 4 · ♭5 · 5 · ♭7', intervals: [0,3,5,6,7,10] },
  dorian: { title: 'Dórica', formula: '1 · 2 · ♭3 · 4 · 5 · 6 · ♭7', intervals: [0,2,3,5,7,9,10] },
  mixolydian: { title: 'Mixolidia', formula: '1 · 2 · 3 · 4 · 5 · 6 · ♭7', intervals: [0,2,4,5,7,9,10] },
  harmonic: { title: 'Menor armónica', formula: '1 · 2 · ♭3 · 4 · 5 · ♭6 · 7', intervals: [0,2,3,5,7,8,11] }
};

const GENRES = {
  cumbia: { title:'Cumbia', family:'LATINO · TROPICAL', intro:'La línea de bajo suele ser repetitiva y bailable. Su misión es sostener el pulso y conversar con la percusión sin llenar todos los espacios.', build:'Empieza con la tónica bien firme. Contesta con quinta u octava y crea un motivo corto que puedas repetir. Cuando el acorde cambia, mueve la tónica al nuevo acorde.', rhythm:'Prueba corcheas constantes, anticipaciones y pequeños silencios. Mantén el patrón estable antes de agregar adornos.', exercise:'Con metrónomo lento: toca tónica en el pulso fuerte, quinta como respuesta y repite cuatro compases sin acelerar.', pattern:[[0,0,''],[4,7,''],[8,12,''],[12,7,'']] },
  tumbado: { title:'Corridos tumbados', family:'REGIONAL MEXICANO', intro:'El bajo acompaña la armonía y el fraseo vocal. Puede alternar notas largas con respuestas rítmicas y pequeños enlaces.', build:'Identifica la tónica de cada acorde. Alterna raíz y quinta; acerca el siguiente acorde con una nota de paso solo cuando escuches que encaja.', rhythm:'Trabaja el pulso con anticipaciones, silencios y figuras cortas. La precisión y el espacio son más importantes que tocar muchas notas.', exercise:'Toca raíz y quinta con negras; luego agrega una respuesta de dos notas al final de cada segundo compás.', pattern:[[0,0,''],[4,7,''],[8,12,''],[12,11,'']] },
  norteno: { title:'Norteño', family:'REGIONAL MEXICANO', intro:'La línea refuerza el movimiento armónico y se coordina con bajo sexto, acordeón, batería o tuba según el conjunto.', build:'Marca raíces en los cambios de acorde y usa quintas, octavas y notas de paso para conectar. Escucha el patrón del bombo.', rhythm:'Practica corcheas parejas y anticipaciones breves. Cuida que las notas coincidan con el empuje del conjunto.', exercise:'Toca una raíz por acorde y luego añade quinta y octava sin perder el pulso.', pattern:[[0,0,''],[4,7,''],[8,12,''],[12,7,'']] },
  banda: { title:'Banda sinaloense', family:'REGIONAL MEXICANO', intro:'El bajo eléctrico, la tuba y la sección de metales pueden compartir o repartir funciones según el arreglo.', build:'Escucha qué instrumento lleva el grave. Si la tuba ya marca una figura activa, crea una línea más sencilla; si no, refuerza la raíz y sus movimientos.', rhythm:'Ensaya negras, corcheas y acentos coordinados. No dupliques cada golpe de la tuba automáticamente.', exercise:'Alterna compases de raíces largas con respuestas de raíz-quinta-octava.', pattern:[[0,0,''],[4,7,''],[8,0,''],[12,12,'']] },
  quebradita: { title:'Quebradita', family:'REGIONAL MEXICANO · BAILABLE', intro:'La energía rítmica y el diálogo con la percusión son esenciales. La línea debe ser firme y repetible.', build:'Usa la raíz para dejar claro el acorde y añade quinta u octava para levantar el movimiento. Repite un motivo reconocible.', rhythm:'Practica corcheas y acentos, cuidando el rebote rítmico del arreglo.', exercise:'Toca un patrón de cuatro pulsos, grábalo y revisa si el tempo permanece estable.', pattern:[[0,0,''],[4,12,''],[8,7,''],[12,12,'']] },
  salsa: { title:'Salsa', family:'AFROCARIBEÑO', intro:'El bajo suele trabajar con el tumbao: una figura sincopada que encaja con clave, piano y percusión.', build:'Aprende primero la tónica y la quinta de cada acorde. Después coloca anticipaciones que conecten con el siguiente cambio armónico.', rhythm:'Escucha la clave y practica el patrón muy lento antes de tocar con la percusión completa.', exercise:'Toca solo tónica y quinta siguiendo una clave lenta; añade las anticipaciones cuando el pulso esté firme.', pattern:[[0,0,''],[6,7,''],[8,12,''],[14,7,'']] },
  merengue: { title:'Merengue', family:'CARIBEÑO', intro:'El bajo sostiene un pulso muy constante y suele reforzar el movimiento armónico.', build:'Parte de la raíz y practica patrones repetidos que sigan los cambios de acorde sin perder energía.', rhythm:'Trabaja corcheas parejas, articulación limpia y resistencia sin tensión.', exercise:'Mantén dos compases de patrón simple a tempo cómodo y aumenta poco a poco.', pattern:[[0,0,''],[2,0,''],[4,7,''],[6,7,''],[8,0,''],[10,0,''],[12,7,''],[14,7,'']] },
  bachata: { title:'Bachata', family:'CARIBEÑO', intro:'La línea se relaciona con guitarra, bongó y güira, alternando apoyo armónico y movimiento melódico.', build:'Sigue las raíces de los acordes y usa quintas u octavas para conectar los cambios.', rhythm:'Cuida el patrón repetitivo, los silencios y la sincronía con la percusión.', exercise:'Practica cuatro compases con raíces y quintas; después escucha dónde cabe una nota de enlace.', pattern:[[0,0,''],[4,7,''],[8,12,''],[12,7,'']] },
  reggae: { title:'Reggae', family:'JAMAICA · ROOTS', intro:'El bajo tiene un papel central. Las notas suelen ser profundas, redondas y muy colocadas en relación con el espacio del ritmo.', build:'Prioriza la raíz del acorde. Añade quinta, octava o una nota de paso con moderación.', rhythm:'Ensaya notas largas, silencios y entradas muy precisas. No llenes todos los huecos.', exercise:'Toca una raíz larga por compás; luego crea una versión con una respuesta corta al final.', pattern:[[0,0,''],[8,7,'']] },
  ska: { title:'Ska', family:'JAMAICA · 2 TONE', intro:'El bajo suele ser móvil y constante, empujando el ritmo junto a batería y guitarra a contratiempo.', build:'Une raíces y quintas con líneas de paso, sin perder la claridad armónica.', rhythm:'Practica corcheas o caminatas sencillas con articulación consistente.', exercise:'Alterna raíz-quinta y mantén el mismo volumen y duración de nota.', pattern:[[0,0,''],[2,7,''],[4,12,''],[6,7,''],[8,0,''],[10,7,''],[12,12,''],[14,7,'']] },
  funk: { title:'Funk', family:'GROOVE', intro:'El groove nace de la precisión, los acentos, silencios y notas fantasma. No es tocar muchas notas: es colocarlas exactamente.', build:'Usa la raíz como centro y agrega octava, quinta, notas apagadas y pequeñas frases rítmicas.', rhythm:'Empieza con semicorcheas lentas. Practica ghost notes con volumen controlado y acentos claros.', exercise:'Crea un compás de raíz y octava; luego intercala dos notas muertas manteniendo el metrónomo.', pattern:[[0,0,'S'],[2,12,''],[5,0,'x'],[8,7,''],[10,12,'P'],[14,0,'x']] },
  rock: { title:'Rock', family:'ROCK', intro:'La línea suele reforzar el riff y el pulso de la batería. La consistencia es esencial.', build:'Toca raíces junto al bombo. Añade quintas, octavas o el riff principal cuando el arreglo lo pida.', rhythm:'Ensaya corcheas con metrónomo y controla la duración de cada nota.', exercise:'Toca raíz en cada golpe de bombo y después crea una respuesta de quinta.', pattern:[[0,0,''],[4,7,''],[8,0,''],[12,12,'']] },
  metal: { title:'Metal', family:'ROCK · METAL', intro:'El bajo suele reforzar riffs de guitarra y bombo. La limpieza y el control de silencios son vitales.', build:'Empieza duplicando raíces del riff. Después trabaja quintas, octavas y notas de paso según la armonía.', rhythm:'Practica con metrónomo a velocidades progresivas. Prioriza mutear cuerdas que no deben sonar.', exercise:'Toca un riff rítmico lento y aumenta el tempo solo cuando cada ataque suene limpio.', pattern:[[0,0,''],[2,0,''],[4,7,''],[6,0,''],[8,12,''],[10,7,''],[12,0,''],[14,7,'']] },
  jazz: { title:'Jazz · walking bass', family:'JAZZ', intro:'El walking bass conecta los acordes con una línea de negras que hace sentir el movimiento armónico.', build:'En cada compás, apunta a raíz, tercera, quinta y séptima. Usa notas cromáticas de aproximación hacia el siguiente acorde.', rhythm:'Toca negras regulares y articula cada nota con duración uniforme.', exercise:'Camina raíz-tercera-quinta-séptima sobre un acorde de cuatro tiempos; luego conecta dos acordes.', pattern:[[0,0,''],[4,4,''],[8,7,''],[12,10,'']] },
  blues: { title:'Blues', family:'BLUES', intro:'Muchas líneas de blues giran alrededor de raíz, quinta y sexta, con sensación shuffle o straight según el estilo.', build:'Practica el patrón raíz-quinta-sexta-quinta y transpórtalo con los cambios de I, IV y V.', rhythm:'Distingue corchea recta de shuffle. Mantén el pulso con batería o metrónomo.', exercise:'Toca una vuelta de blues de 12 compases usando solo raíz y quinta; luego agrega sexta.', pattern:[[0,0,''],[4,7,''],[8,9,''],[12,7,'']] },
  pop: { title:'Pop', family:'POP', intro:'La línea debe apoyar la canción y dejar espacio a la voz. Las partes simples suelen ser muy efectivas.', build:'Sigue la progresión con raíces y añade octavas o notas de enlace para hacer más fluido el cambio de acorde.', rhythm:'Toca con dinámica uniforme y escucha el bombo.', exercise:'Haz una línea de raíz en negras y otra con octavas; elige la que mejor acompaña.', pattern:[[0,0,''],[8,12,'']] },
  disco: { title:'Disco', family:'DANCE · DISCO', intro:'El bajo sostiene un movimiento bailable y repetitivo con articulación consistente.', build:'Construye patrones con raíz, quinta y octava; mantén clara la relación con el bombo.', rhythm:'Practica corcheas constantes y control de duración de notas.', exercise:'Repite un motivo de un compás durante un minuto sin perder tiempo.', pattern:[[0,0,''],[2,7,''],[4,12,''],[6,7,''],[8,0,''],[10,7,''],[12,12,''],[14,7,'']] },
  rnb: { title:'R&B / Soul', family:'GROOVE', intro:'Las líneas combinan apoyo armónico, fraseo melódico y control de dinámica.', build:'Usa raíz y quinta como base; añade terceras, séptimas y pequeñas aproximaciones cuando la armonía lo permita.', rhythm:'Practica notas largas, anticipaciones suaves y silencios que dejen respirar al groove.', exercise:'Toca una progresión con raíces y agrega una nota de enlace antes de cada cambio.', pattern:[[0,0,''],[6,7,''],[8,10,''],[14,7,'']] },
  punk: { title:'Punk', family:'PUNK ROCK', intro:'La línea suele reforzar las raíces y seguir el empuje de la guitarra y la batería.', build:'Empieza duplicando las raíces del riff; usa quintas u octavas en los cambios.', rhythm:'Practica corcheas parejas y cambios rápidos de acorde con metrónomo.', exercise:'Toca una progresión de cuatro acordes con corcheas estables.', pattern:[[0,0,''],[2,0,''],[4,7,''],[6,7,''],[8,12,''],[10,12,''],[12,7,''],[14,7,'']] },
  country: { title:'Country', family:'COUNTRY', intro:'La línea conecta acordes con notas claras y movimientos que acompañan el patrón de la guitarra.', build:'Combina raíz, quinta y sexta; usa notas de paso para llegar a cada acorde.', rhythm:'Practica patrones de dos tiempos y notas anticipadas.', exercise:'Crea una línea con raíz y quinta y luego añade un paso cromático hacia el siguiente acorde.', pattern:[[0,0,''],[4,7,''],[8,9,''],[12,7,'']] },
  bluegrass: { title:'Bluegrass', family:'ACÚSTICO · ROOTS', intro:'El bajo suele marcar el pulso con raíces y quintas, especialmente en tiempos fuertes.', build:'Toca raíz en el primer tiempo y quinta en el siguiente tiempo fuerte; cambia con claridad siguiendo la armonía.', rhythm:'Trabaja negras precisas y notas cortas que no se empasten.', exercise:'Toca raíz-quinta sobre una progresión sencilla sin acelerar.', pattern:[[0,0,''],[8,7,'']] },
  bossa: { title:'Bossa nova', family:'BRASIL', intro:'El bajo acompaña una armonía rica y un pulso suave, coordinado con guitarra y percusión.', build:'Usa raíces, quintas y notas guía del acorde. Enlaza los acordes con movimientos suaves.', rhythm:'Trabaja control de volumen y anticipaciones pequeñas.', exercise:'Toca raíces largas con una quinta ligera antes del cambio de acorde.', pattern:[[0,0,''],[6,7,''],[8,0,''],[14,7,'']] },
  samba: { title:'Samba', family:'BRASIL', intro:'La línea se integra con una percusión activa y requiere precisión rítmica.', build:'Parte de las raíces y crea patrones repetibles que dialoguen con surdo y percusión.', rhythm:'Practica subdivisiones lentas antes de acelerar.', exercise:'Toca una figura de raíz y quinta y conserva el mismo acento por cuatro compases.', pattern:[[0,0,''],[3,7,''],[8,12,''],[11,7,'']] },
  afrobeat: { title:'Afrobeat', family:'AFRO', intro:'Los motivos repetitivos y el diálogo con la percusión construyen el groove.', build:'Crea una célula corta con raíz, quinta y notas de escala; repítela y cambia pequeños detalles.', rhythm:'Trabaja polirritmia escuchando el patrón de batería, sin perder el pulso principal.', exercise:'Repite un motivo de dos compases y acentúa solo una o dos notas.', pattern:[[0,0,''],[3,7,''],[8,12,''],[11,7,'']] },
  hiphop: { title:'Hip-hop', family:'URBANO', intro:'El bajo suele reforzar el kick y la armonía, con patrones profundos y espacios claros.', build:'Usa raíz y octava; añade una quinta o una nota de paso para responder al bombo.', rhythm:'Practica colocación exacta, notas largas y silencios.', exercise:'Crea un patrón de dos notas y alinea cada ataque con el kick.', pattern:[[0,0,''],[8,12,'']] },
  trap: { title:'Trap', family:'URBANO', intro:'Las líneas graves suelen ser sencillas y muy coordinadas con el kick y el subgrave.', build:'Empieza por la raíz y la octava. Deja huecos para que el kick y el subgrave no compitan.', rhythm:'Practica subdivisiones y silencios; no satures cada pulso.', exercise:'Marca la raíz en los ataques principales y deja espacios entre ellos.', pattern:[[0,0,''],[6,12,''],[12,7,'']] },
  house: { title:'House', family:'ELECTRÓNICA', intro:'El bajo acompaña el pulso constante y crea un patrón hipnótico y repetitivo.', build:'Usa raíz, octava y quinta, manteniendo un motivo que funcione en bucle.', rhythm:'Practica corcheas rectas y notas cortas sincronizadas con el bombo.', exercise:'Crea un bucle de un compás y repítelo con metrónomo.', pattern:[[0,0,''],[4,12,''],[8,7,''],[12,12,'']] },
  gospel: { title:'Gospel', family:'GOSPEL', intro:'Las líneas pueden ser melódicas y rítmicas, con movimientos que conectan acordes y apoyan al conjunto.', build:'Aprende raíz, tercera, quinta y séptima de cada acorde. Usa aproximaciones y fills entre frases.', rhythm:'Trabaja dinámica, anticipaciones y entradas con el grupo.', exercise:'Toca raíces y terceras; después añade un fill corto al final de cuatro compases.', pattern:[[0,0,''],[4,4,''],[8,7,''],[12,10,'']] },
  latinrock: { title:'Rock latino', family:'LATINO · ROCK', intro:'Combina la energía del rock con patrones rítmicos latinos, según el arreglo.', build:'Sigue la raíz del riff y usa síncopas, octavas y notas de paso con intención.', rhythm:'Practica el patrón lento y luego con percusión.', exercise:'Toca un riff de raíz y quinta, y mueve un acento para crear síncopa.', pattern:[[0,0,''],[3,7,''],[8,12,''],[11,7,'']] },
  sierreño: { title:'Sierreño', family:'REGIONAL MEXICANO', intro:'El bajo acompaña guitarras y requinto con una base armónica clara y espacio para los motivos melódicos.', build:'Sigue las raíces de los acordes y conecta con quintas, terceras o notas de paso suaves. Escucha el registro de las guitarras para no estorbar sus frases.', rhythm:'Prueba pulsos constantes y respuestas cortas al final de las frases.', exercise:'Toca raíces en los cambios y añade una quinta antes del siguiente acorde.', pattern:[[0,0,''],[6,7,''],[8,12,''],[14,7,'']] },
  huapango: { title:'Huapango', family:'FOLCLOR MEXICANO', intro:'El bajo debe respetar el carácter rítmico del conjunto y el movimiento de la melodía.', build:'Empieza por identificar el ciclo armónico y los acentos principales. Refuerza raíces y usa notas de paso para unir cambios.', rhythm:'Trabaja subdivisión y acentos con el patrón rítmico del conjunto; escucha antes de adornar.', exercise:'Practica un patrón sencillo con raíces y quintas, siguiendo el acento del acompañamiento.', pattern:[[0,0,''],[3,7,''],[8,12,''],[11,7,'']] },
  sonjarocho: { title:'Son jarocho', family:'FOLCLOR MEXICANO', intro:'El bajo eléctrico, cuando se usa, debe integrarse al patrón rítmico del son y dejar espacio a jarana, requinto y zapateado.', build:'Sigue la armonía y crea un ostinato corto con raíz y quinta; evita cubrir el patrón de los instrumentos tradicionales.', rhythm:'Escucha el rasgueo y el ciclo del son. Practica acentos y silencios antes de añadir síncopas.', exercise:'Toca un patrón de dos notas durante varios ciclos manteniendo el pulso estable.', pattern:[[0,0,''],[4,7,''],[8,0,''],[12,7,'']] },
  mariachi: { title:'Mariachi', family:'REGIONAL MEXICANO', intro:'El bajo debe seguir el arreglo y apoyar los cambios sin tapar guitarrón, vihuela y metales.', build:'Marca raíces en los cambios armónicos. Usa quintas y octavas con cuidado, observando cuándo el guitarrón ya cubre el registro grave.', rhythm:'Practica figuras claras y entradas coordinadas con el conjunto.', exercise:'Toca una versión simple solo con raíces y luego compara dónde conviene dejar espacio al guitarrón.', pattern:[[0,0,''],[8,7,'']] },
  duranguense: { title:'Duranguense', family:'REGIONAL MEXICANO', intro:'El bajo eléctrico sostiene una base rítmica constante junto a batería, teclados y metales.', build:'Combina raíces, quintas y octavas sobre la progresión. Mantén la línea firme y coordinada con el bombo.', rhythm:'Practica corcheas, acentos y cambios limpios en tempo moderado.', exercise:'Mantén un motivo de un compás y cambia únicamente la nota raíz con cada acorde.', pattern:[[0,0,''],[4,7,''],[8,12,''],[12,7,'']] },
  sonidera: { title:'Cumbia sonidera', family:'CUMBIA · SONIDERA', intro:'El groove repetitivo y el diálogo con percusiones y teclados son parte esencial del estilo.', build:'Elige una raíz, arma un patrón corto con quinta y octava y repítelo sin perder el pulso.', rhythm:'Prueba corcheas y síncopas ligeras; mantén una duración consistente de las notas.', exercise:'Crea dos versiones del mismo patrón: una simple y otra con una anticipación.', pattern:[[0,0,''],[4,7,''],[8,12,''],[12,7,'']] },
  vallenato: { title:'Vallenato', family:'COLOMBIA · TROPICAL', intro:'El bajo acompaña el paseo armónico y debe dialogar con el acordeón y la caja.', build:'Sostén las raíces y conecta acordes con quintas, octavas y notas de paso discretas.', rhythm:'Escucha el patrón de caja y la frase del acordeón antes de colocar adornos.', exercise:'Toca raíces y quintas durante una vuelta completa y agrega una respuesta al final de cada frase.', pattern:[[0,0,''],[4,7,''],[8,12,''],[12,7,'']] },
  reggaeton: { title:'Reggaetón', family:'URBANO LATINO', intro:'La línea de bajo suele coordinarse con el kick y el subgrave, dejando espacio al patrón rítmico.', build:'Empieza con la tónica y la octava. Añade una quinta o una nota de enlace solo si refuerza el groove.', rhythm:'Practica anticipaciones, silencios y subdivisiones con un patrón de batería lento.', exercise:'Crea un patrón minimalista de raíz y octava sincronizado con el bombo.', pattern:[[0,0,''],[6,12,''],[12,7,'']] },
  latinpop: { title:'Pop latino', family:'POP LATINO', intro:'La línea busca apoyar la melodía y el pulso, con un balance entre sencillez y movimiento.', build:'Sigue la progresión con raíces y añade octavas, quintas o notas de paso en los finales de frase.', rhythm:'Cuida la dinámica y la duración. No todas las secciones necesitan la misma densidad.', exercise:'Haz una línea de raíces y otra con pequeñas respuestas; escucha cuál sirve mejor a la canción.', pattern:[[0,0,''],[8,12,''],[12,7,'']] },
  indie: { title:'Indie / alternativo', family:'ROCK ALTERNATIVO', intro:'El bajo puede sostener una base minimalista o crear un motivo melódico independiente según el arreglo.', build:'Identifica si la canción necesita sostén armónico o una melodía repetitiva. Construye el motivo alrededor de notas del acorde.', rhythm:'Prueba notas largas, corcheas o patrones repetitivos; mantén la intención de la canción.', exercise:'Crea dos líneas distintas sobre la misma progresión y compara su función.', pattern:[[0,0,''],[6,7,''],[8,12,'']] },
  progmetal: { title:'Metal progresivo', family:'METAL · AVANZADO', intro:'Los cambios de compás, riffs y acentos requieren precisión y control rítmico.', build:'Descompón el riff en motivos pequeños. Refuerza notas objetivo y sigue los cambios de compás antes de añadir adornos.', rhythm:'Practica subdivisiones con metrónomo y acentos desplazados a velocidad lenta.', exercise:'Cuenta un compás irregular en voz alta mientras tocas una sola nota en sus acentos.', pattern:[[0,0,''],[3,7,''],[7,12,''],[11,7,'']] },
  techno: { title:'Techno', family:'ELECTRÓNICA', intro:'El bajo puede ser una secuencia repetitiva y precisa que convive con kick y sintetizadores.', build:'Elige una nota raíz y crea una secuencia corta. Añade una quinta u octava para variar sin perder el carácter hipnótico.', rhythm:'Trabaja subdivisión exacta, duración de nota y silencios sincronizados.', exercise:'Repite una secuencia de dos notas durante varios compases con un metrónomo constante.', pattern:[[0,0,''],[4,0,''],[8,7,''],[12,0,'']] },
  fusion: { title:'Jazz fusion', family:'FUSIÓN', intro:'Combina recursos de jazz, funk y rock, con armonías más ricas y libertad rítmica.', build:'Usa notas guía de los acordes, arpegios y motivos rítmicos; conecta armonías con aproximaciones.', rhythm:'Practica subdivisiones, síncopas y cambios de dinámica con backing tracks lentos.', exercise:'Improvisa usando solo raíz, tercera y séptima; después añade cromatismos de aproximación.', pattern:[[0,0,''],[4,4,''],[8,10,''],[12,7,'']] },
  custom: { title:'Género personalizado', family:'CREA TU PROPIO ESTILO', intro:'Escucha la batería, la armonía y el instrumento que lleva el grave. Identifica qué función necesita el bajo.', build:'Empieza con las raíces de los acordes. Después prueba quintas, octavas, terceras y notas de paso; conserva solo lo que apoye la canción.', rhythm:'Identifica el pulso, la subdivisión y dónde respira la música. Crea un patrón corto y repetible.', exercise:'Graba cuatro compases, escúchalos y elimina las notas que no ayuden al groove.', pattern:[[0,0,''],[8,7,'']] }
};

let bars = [Array.from({ length: 16 }, () => ({}))], history = [], selected = { bar: 0, step: 0, string: 0 };
let activeMode = 'tab', handed = 'right', flip = false, bassScene = null, audioUrl = null, synthTimer = null, synthCtx = null;
let tunerStream = null, tunerCtx = null, tunerAnalyser = null, tunerFrame = null, metronomeTimer = null, tapTimes = [];
const tabGrid = $('tabGrid');
try { bassScene = new BassScene($('bassCanvas')); }
catch (err) { $('sceneFallback').hidden = false; $('sceneFallback').style.display = 'grid'; console.warn('3D no disponible', err); }

function openMidiFor(strings = tabCount(), preset = $('tuning').value) {
  const base = [...TUNINGS[strings].midi];
  if (preset === 'dropd' && strings === 4) base[0] = 26;
  else if (preset === 'half') return base.map(n => n - 1);
  else if (preset === 'whole') return base.map(n => n - 2);
  return base;
}
function instrumentCount() { return Number($('stringCount').value); }
function tabCount() { return Number($('tabStringCount').value); }
function stepCount() { return ({ '4/4':16, '3/4':12, '6/8':12, '2/4':8, '5/4':20, '7/8':14 })[$('meter').value] || 16; }
function emptyBar() { return Array.from({ length: stepCount() }, () => ({})); }
function labels() { const names = [...TUNINGS[tabCount()].names]; if ($('tuning').value === 'dropd' && tabCount() === 4) names[0] = 'D'; return names; }
function midiBases() { return openMidiFor(tabCount()); }
function noteName(midi) { return NOTE_NAMES[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1); }
function midiToName(midi, preferFlat = false) {
  const flatMap = { 'C#':'Db', 'D#':'Eb', 'F#':'Gb', 'G#':'Ab', 'A#':'Bb' };
  const pc = NOTE_NAMES[((midi % 12) + 12) % 12];
  return (preferFlat ? (flatMap[pc] || pc) : pc) + (Math.floor(midi / 12) - 1);
}
function midiHz(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
function snapshot() { history.push(JSON.stringify(bars)); if (history.length > 40) history.shift(); }
function persist() {
  try { localStorage.setItem('basstab-project-v03', JSON.stringify({ bars, settings: { strings: $('stringCount').value, tabStrings: $('tabStringCount').value, tuning: $('tuning').value, meter: $('meter').value, bpm: $('bpm').value } })); }
  catch (e) { console.warn('No se pudo guardar el proyecto localmente', e); }
}
function noteKey(si) { return 's' + si; }
function showActiveNote(si, item) { bassScene?.showNote(si, item.fret, item.tech || '', item.finger || ''); }

function renderTab() {
  const names = labels(); const steps = bars[selected.bar]?.length || stepCount(); let html = '';
  for (let si = names.length - 1; si >= 0; si--) {
    html += `<div class="tab-row"><div class="string-name">${names[si]}</div>`;
    for (let i = 0; i < steps; i++) {
      const item = bars[selected.bar]?.[i]?.[noteKey(si)];
      const isSelected = selected.step === i && selected.string === si;
      const uncertain = item && typeof item.confidence === 'number' && item.confidence < .78;
      const val = item ? `${item.fret}${item.tech || ''}${uncertain ? '!' : ''}` : '·';
      html += `<div class="tab-cell ${isSelected ? 'selected' : ''} ${item ? 'filled' : ''} ${uncertain ? 'uncertain' : ''}" data-step="${i}" data-string="${si}" title="${uncertain ? 'Predicción para revisar' : 'Seleccionar'}"><span>${val}</span></div>`;
    }
    html += '</div>';
  }
  $('barInfo').textContent = `Compás ${selected.bar + 1} de ${bars.length}`;
  tabGrid.innerHTML = `<div class="tab-table">${html}</div>`;
  tabGrid.querySelectorAll('.tab-row').forEach(row => row.style.gridTemplateColumns = `28px repeat(${steps}, minmax(28px,1fr))`);
  tabGrid.querySelectorAll('.tab-cell').forEach(cell => cell.addEventListener('click', () => {
    selected = { bar: selected.bar, step: Number(cell.dataset.step), string: Number(cell.dataset.string) };
    renderTab();
    $('cellInfo').textContent = `Compás ${selected.bar + 1} · posición ${selected.step + 1} · cuerda ${labels()[selected.string]}`;
    const item = bars[selected.bar][selected.step][noteKey(selected.string)];
    if (item) {
      $('fretInput').value = item.fret; $('technique').value = item.tech || ''; $('finger').value = item.finger || '';
      showActiveNote(selected.string, item);
      if (item.confidence < .78) $('cellInfo').textContent += ` · revisar (${Math.round(item.confidence * 100)}% de confianza estimada)`;
    }
  }));
}
function tuneInfo() {
  const real = TUNINGS[instrumentCount()].names;
  $('tuningInfo').textContent = `Mi bajo: ${real.join(' · ')}. TAB de salida: ${labels().join(' · ')}. Afinación de TAB: ${$('tuning').selectedOptions[0].text}.`;
  renderTunerStrings();
}
function syncScene() {
  const full = activeMode === 'full';
  bassScene?.setInstrument({
    strings: tabCount(), style: $('bassStyle').value, instrumentType: $('instrumentType').value, full,
    showFretting: $('showFretting').checked, showPlucking: $('showPlucking').checked,
    showFingerNumbers: $('showFingerNumbers').checked, flip,
    autoFollow: $('autoFollow').checked, fretCount: Number($('fretRange').value)
  });
  $('sceneWrap').style.display = activeMode === 'tab' ? 'none' : 'block';
  $('tabCard').style.display = $('showTab').checked ? 'block' : 'none';
  $('sceneLabel').textContent = full ? 'Bajo completo · guía de pisada' : 'Diapasón 3D · cámara seguidora';
  document.querySelectorAll('.mode').forEach(b => b.classList.toggle('active', b.dataset.mode === activeMode));
}
function addTabNote() {
  if (!bars[selected.bar]) return;
  const maxFret = Number($('fretRange').value);
  const fret = Math.max(0, Math.min(maxFret, Number($('fretInput').value) || 0));
  snapshot();
  bars[selected.bar][selected.step][noteKey(selected.string)] = { fret, tech: $('technique').value, finger: $('finger').value || '' };
  renderTab(); showActiveNote(selected.string, bars[selected.bar][selected.step][noteKey(selected.string)]);
  $('cellInfo').textContent = `Nota ${labels()[selected.string]} · traste ${fret} · ${$('technique').selectedOptions[0].text}`;
  persist();
}
function deleteNote() { snapshot(); delete bars[selected.bar][selected.step][noteKey(selected.string)]; renderTab(); persist(); }

function playBassNote(frequency, duration = .28, tech = '') {
  if (!synthCtx) synthCtx = new (window.AudioContext || window.webkitAudioContext)();
  const now = synthCtx.currentTime, gain = synthCtx.createGain(), filter = synthCtx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = tech === 'P' ? 1900 : tech === 'S' ? 1100 : 750;
  gain.gain.setValueAtTime(.0001, now); const peak = tech === 'S' ? .28 : .2;
  gain.gain.exponentialRampToValueAtTime(peak, now + (tech === 'S' ? .004 : .012));
  gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
  if (tech === 'ch' || tech === 'x') {
    const buffer = synthCtx.createBuffer(1, Math.floor(synthCtx.sampleRate * .09), synthCtx.sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const noise = synthCtx.createBufferSource(); noise.buffer = buffer; noise.connect(filter); filter.connect(gain); noise.start(now); noise.stop(now + .09);
  } else {
    const osc = synthCtx.createOscillator(); osc.type = 'triangle'; osc.frequency.value = frequency; osc.connect(filter); filter.connect(gain); osc.start(now); osc.stop(now + duration + .03);
  }
  gain.connect(synthCtx.destination);
}
function playTab() {
  stopTab();
  if ($('soundMode').value === 'original') {
    if (!$('audioPlayer').src) { $('audioName').textContent = 'Selecciona primero un archivo de audio.'; return; }
    $('audioPlayer').play(); return;
  }
  const bpm = Math.max(40, Math.min(240, Number($('bpm').value) || 120));
  const bases = midiBases(), steps = bars[0]?.length || stepCount(); let cursor = 0;
  const interval = 60000 / bpm / (steps / 4);
  synthCtx?.resume();
  const tick = () => {
    const barIndex = Math.floor(cursor / steps), step = cursor % steps, slice = bars[barIndex]?.[step];
    if (slice) Object.keys(slice).forEach(key => {
      const si = Number(key.slice(1)), item = slice[key]; playBassNote(midiHz(bases[si] + item.fret), .22, item.tech || ''); showActiveNote(si, item);
    });
    cursor++;
    if (cursor >= bars.length * steps) { stopTab(); return; }
  };
  tick(); synthTimer = setInterval(tick, interval);
}
function stopTab() { if (synthTimer) { clearInterval(synthTimer); synthTimer = null; } $('audioPlayer').pause(); }

// Monophonic YIN pitch tracker, intentionally lightweight for the phone.
function estimateYin(frame, sampleRate, minHz = 27, maxHz = 300) {
  const factor = 4, length = Math.floor(frame.length / factor);
  if (length < 512) return null;
  const signal = new Float32Array(length); let rms = 0;
  for (let i = 0; i < length; i++) { const v = frame[i * factor]; signal[i] = v; rms += v * v; }
  rms = Math.sqrt(rms / length); if (rms < .008) return null;
  const sr = sampleRate / factor;
  const minLag = Math.max(2, Math.floor(sr / maxHz));
  const maxLag = Math.min(length - 3, Math.floor(sr / minHz));
  const diff = new Float32Array(maxLag + 1);
  for (let tau = minLag; tau <= maxLag; tau++) {
    let sum = 0;
    for (let i = 0; i < length - tau; i += 2) { const d = signal[i] - signal[i + tau]; sum += d * d; }
    diff[tau] = sum;
  }
  let running = 0; const cmnd = new Float32Array(maxLag + 1); cmnd[0] = 1;
  for (let tau = 1; tau <= maxLag; tau++) { running += diff[tau]; cmnd[tau] = running > 0 ? diff[tau] * tau / running : 1; }
  let chosen = -1;
  for (let tau = minLag; tau < maxLag; tau++) {
    if (cmnd[tau] < .18) { while (tau + 1 <= maxLag && cmnd[tau + 1] < cmnd[tau]) tau++; chosen = tau; break; }
  }
  if (chosen < 0) {
    let lowest = 1;
    for (let tau = minLag; tau <= maxLag; tau++) if (cmnd[tau] < lowest) { lowest = cmnd[tau]; chosen = tau; }
    if (chosen < 0 || lowest > .38) return null;
  }
  const left = cmnd[Math.max(minLag, chosen - 1)], mid = cmnd[chosen], right = cmnd[Math.min(maxLag, chosen + 1)];
  const denom = left - 2 * mid + right;
  const shift = Math.abs(denom) > 1e-9 ? .5 * (left - right) / denom : 0;
  const period = chosen + Math.max(-.5, Math.min(.5, shift));
  const hz = sr / period, confidence = Math.max(0, Math.min(1, 1 - cmnd[chosen]));
  if (!Number.isFinite(hz) || hz < minHz || hz > maxHz) return null;
  return { hz, confidence, rms };
}

async function analyzeAudio() {
  const file = $('audioFile').files?.[0];
  if (!file) { $('analysisResult').textContent = 'Primero selecciona un archivo de audio.'; return; }
  const startSec = Math.max(0, Number($('analysisStart').value) || 0);
  const duration = Math.min(20, Math.max(1, Number($('analysisDuration').value) || 10));
  $('analyzeAudio').disabled = true; $('analysisProgress').textContent = 'Cargando audio…';
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const decoded = await ctx.decodeAudioData(await file.arrayBuffer());
    if (startSec >= decoded.duration) throw new Error('El inicio está después del final de la canción.');
    const actualDuration = Math.min(duration, decoded.duration - startSec);
    const sampleRate = decoded.sampleRate, startSample = Math.floor(startSec * sampleRate), endSample = Math.min(decoded.length, startSample + Math.floor(actualDuration * sampleRate));
    const channels = Array.from({ length: decoded.numberOfChannels }, (_, i) => decoded.getChannelData(i));
    const mono = new Float32Array(endSample - startSample);
    for (let i = 0; i < mono.length; i++) { let sum = 0; for (const channel of channels) sum += channel[startSample + i] || 0; mono[i] = sum / channels.length; }
    await ctx.close();

    const windowSize = 8192, hop = 4096, rawEvents = [];
    let frameNo = 0;
    for (let offset = 0; offset + windowSize <= mono.length; offset += hop) {
      const estimate = estimateYin(mono.subarray(offset, offset + windowSize), sampleRate, 27, 300);
      if (estimate) {
        const midi = Math.round(69 + 12 * Math.log2(estimate.hz / 440));
        if (midi >= 23 && midi <= 65) rawEvents.push({ time: offset / sampleRate, midi, confidence: estimate.confidence, hz: estimate.hz });
      }
      frameNo++;
      if (frameNo % 12 === 0) { $('analysisProgress').textContent = `Analizando ${Math.min(actualDuration, offset / sampleRate).toFixed(1)} / ${actualDuration.toFixed(1)} s`; await new Promise(resolve => setTimeout(resolve, 0)); }
    }
    if (!rawEvents.length) { $('analysisResult').textContent = 'No encontré una nota grave suficientemente clara. Prueba un fragmento donde el bajo suene solo o más fuerte.'; $('analysisProgress').textContent = 'Sin notas detectadas'; return; }

    const events = [];
    for (const e of rawEvents) {
      const last = events[events.length - 1];
      if (last && last.midi === e.midi && e.time - last.lastTime <= .24) { last.lastTime = e.time; last.confidence = (last.confidence * last.frames + e.confidence) / (last.frames + 1); last.frames++; }
      else events.push({ ...e, lastTime: e.time, frames: 1 });
    }
    const bpm = Math.max(40, Math.min(240, Number($('bpm').value) || 120));
    const steps = stepCount(), stepDuration = 60 / bpm / 4;
    const newBars = [emptyBar()]; let previous = null, inserted = 0, review = 0, rejected = 0;
    for (const event of events) {
      if (event.confidence < .52) { rejected++; continue; }
      let stepAbsolute = Math.max(0, Math.round(event.time / stepDuration));
      const barIndex = Math.floor(stepAbsolute / steps), step = stepAbsolute % steps;
      while (newBars.length <= barIndex) newBars.push(emptyBar());
      const position = findPosition(event.midi, previous);
      if (!position) { rejected++; continue; }
      const confidence = Math.max(0, Math.min(1, event.confidence));
      const existing = newBars[barIndex][step][noteKey(position.string)];
      if (existing && existing.confidence >= confidence) continue;
      newBars[barIndex][step][noteKey(position.string)] = { fret: position.fret, tech: '', finger: '', confidence, source: 'yin' };
      previous = position; inserted++; if (confidence < .78) review++;
    }
    if (!inserted) { $('analysisResult').textContent = 'El análisis encontró señales, pero ninguna pudo convertirse en posiciones útiles de tu afinación actual. Prueba otro fragmento.'; $('analysisProgress').textContent = 'Borrador vacío'; return; }
    snapshot(); bars = newBars; selected = { bar: 0, step: 0, string: 0 }; renderTab(); persist();
    activeMode = 'tab'; syncScene();
    $('analysisResult').innerHTML = `<strong>${inserted} notas en borrador.</strong> ${review} requieren revisión y ${rejected} detecciones se descartaron por poca confianza o falta de posición. Cada celda con ! necesita que la escuches y confirmes.`;
    $('analysisProgress').textContent = `Listo · ${actualDuration.toFixed(1)} segundos analizados`;
  } catch (err) {
    $('analysisResult').textContent = `No se pudo analizar: ${err.message || 'error de audio'}`;
    $('analysisProgress').textContent = 'Error de análisis';
  } finally { $('analyzeAudio').disabled = false; }
}
function findPosition(midi, previous) {
  const bases = midiBases(), maxFret = Number($('fretRange').value); let best = null, bestScore = Infinity;
  for (let si = 0; si < bases.length; si++) for (let fret = 0; fret <= maxFret; fret++) {
    if (bases[si] + fret !== midi) continue;
    let score = fret * .22 + Math.abs(si - (previous?.string ?? si)) * .65;
    if (fret > 15) score += 1.8;
    if (score < bestScore) { bestScore = score; best = { string: si, fret }; }
  }
  return best;
}

// Live tuner using a local microphone stream and YIN pitch estimation.
function getTunerTargets() {
  const strings = instrumentCount();
  let preset = $('tunerPreset').value;
  if (preset === 'dropd' && strings !== 4) preset = 'standard';
  return openMidiFor(strings, preset);
}
function renderTunerStrings() {
  const select = $('tunerString'); if (!select) return;
  const current = select.value || 'all', names = TUNINGS[instrumentCount()].names;
  select.innerHTML = '<option value="all">Cromático · cualquier nota</option>' + names.map((name, i) => `<option value="${i}">${name} · cuerda ${i + 1} (grave → aguda)</option>`).join('');
  if ([...select.options].some(o => o.value === current)) select.value = current;
  const dropOption = [...$('tunerPreset').options].find(o => o.value === 'dropd');
  if (dropOption) dropOption.disabled = instrumentCount() !== 4;
  if (dropOption?.disabled && $('tunerPreset').value === 'dropd') $('tunerPreset').value = 'standard';
}
async function startTuner() {
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error('El micrófono no está disponible en este entorno.');
    tunerStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    tunerCtx = new (window.AudioContext || window.webkitAudioContext)(); tunerAnalyser = tunerCtx.createAnalyser(); tunerAnalyser.fftSize = 8192;
    const source = tunerCtx.createMediaStreamSource(tunerStream); source.connect(tunerAnalyser);
    $('startTuner').disabled = true; $('stopTuner').disabled = false; $('tunerStatus').textContent = 'Escuchando… toca una cuerda al aire.';
    const buffer = new Float32Array(tunerAnalyser.fftSize);
    const update = () => {
      if (!tunerAnalyser) return;
      tunerAnalyser.getFloatTimeDomainData(buffer);
      const pitch = estimateYin(buffer, tunerCtx.sampleRate, 27, 300);
      if (pitch && pitch.confidence >= .48) updateTunerReadout(pitch);
      else { $('tunerNote').textContent = '—'; $('tunerHz').textContent = 'Señal débil o poco clara'; $('tunerCents').textContent = '—'; $('tunerStatus').textContent = 'Toca una sola cuerda y deja que suene libremente.'; $('tunerNeedle').style.left = '50%'; }
      tunerFrame = requestAnimationFrame(update);
    };
    update();
  } catch (err) { $('tunerStatus').textContent = `No se pudo iniciar el micrófono: ${err.message || 'permiso denegado'}`; stopTuner(); }
}
function updateTunerReadout(pitch) {
  const midiFloat = 69 + 12 * Math.log2(pitch.hz / 440), midi = Math.round(midiFloat), nearest = midiHz(midi);
  let targetMidi = midi, targetLabel = 'Cromático';
  if ($('tunerString').value !== 'all') {
    const index = Number($('tunerString').value), targets = getTunerTargets(); targetMidi = targets[index]; targetLabel = `Objetivo ${noteName(targetMidi)} · ${pitchNoteFrequency(targetMidi).toFixed(1)} Hz`;
  }
  const cents = 1200 * Math.log2(pitch.hz / midiHz(targetMidi));
  $('tunerNote').textContent = noteName(midi);
  $('tunerHz').textContent = `${pitch.hz.toFixed(1)} Hz · señal ${Math.round(pitch.confidence * 100)}%`;
  $('tunerCents').textContent = `${cents > 0 ? '+' : ''}${cents.toFixed(0)} cents`;
  $('tunerTarget').textContent = targetLabel;
  $('tunerNeedle').style.left = `${Math.max(3, Math.min(97, 50 + cents))}%`;
  $('tunerCents').className = Math.abs(cents) <= 5 ? 'in-tune' : '';
  $('tunerStatus').textContent = Math.abs(cents) <= 5 ? '¡En tono! Mantén la cuerda estable.' : cents < 0 ? 'Está grave respecto al objetivo.' : 'Está aguda respecto al objetivo.';
}
function pitchNoteFrequency(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
async function stopTuner() {
  if (tunerFrame) cancelAnimationFrame(tunerFrame); tunerFrame = null; tunerAnalyser = null;
  if (tunerStream) tunerStream.getTracks().forEach(track => track.stop()); tunerStream = null;
  if (tunerCtx) { try { await tunerCtx.close(); } catch {} tunerCtx = null; }
  $('startTuner').disabled = false; $('stopTuner').disabled = true;
  if ($('tunerStatus')) $('tunerStatus').textContent = 'Afinador detenido.';
}

function populateGenres() {
  const select = $('genreSelect'); select.innerHTML = Object.entries(GENRES).map(([key, g]) => `<option value="${key}">${g.title}</option>`).join('');
  select.value = 'cumbia'; renderGenre();
}
function renderGenre() {
  const g = GENRES[$('genreSelect').value] || GENRES.custom;
  $('genreFamily').textContent = g.family; $('genreTitle').textContent = g.title;
  $('genreIntro').textContent = g.intro; $('genreBuild').textContent = g.build;
  $('genreRhythm').textContent = g.rhythm; $('genreExercise').textContent = g.exercise;
}
function pitchClassMidi(name) { return NOTE_NAMES.indexOf(name); }
function rootMidi(name) { const pc = pitchClassMidi(name); let midi = 36 + ((pc - (36 % 12) + 12) % 12); return midi; }
function renderScale() {
  const root = $('scaleRoot').value, scale = SCALE_DATA[$('scaleType').value], base = rootMidi(root);
  const notes = scale.intervals.map(i => NOTE_NAMES[(base + i) % 12]);
  $('scaleTitle').textContent = `${root} · ${scale.title}`; $('scaleFormula').textContent = `Fórmula: ${scale.formula}`;
  $('scaleNotes').innerHTML = notes.map(n => `<span class="scale-chip">${n}</span>`).join('');
  const names = TUNINGS[instrumentCount()].names.map((n, i) => $('tuning').value === 'dropd' && instrumentCount() === 4 && i === 0 ? 'D' : n), bases = openMidiFor(instrumentCount(), $('tuning').value), positionExamples = [];
  for (const note of notes) {
    const pc = pitchClassMidi(note); let found = null;
    for (let si = 0; si < bases.length && !found; si++) for (let f = 0; f <= 12; f++) if ((bases[si] + f) % 12 === pc) { found = `${names[si]} · traste ${f}`; break; }
    if (found) positionExamples.push(`${note}: ${found}`);
  }
  $('scalePositions').textContent = `Primeras posiciones disponibles en tu bajo: ${positionExamples.join(' · ')}.`;
}
function generatePattern(pattern, rootName) {
  const root = rootMidi(rootName), steps = stepCount(), maxFret = Number($('fretRange').value); snapshot();
  const bar = emptyBar(); let prev = null;
  for (const [fraction, semitones, tech = ''] of pattern) {
    const step = Math.min(steps - 1, Math.round(fraction / 16 * steps));
    const midi = root + semitones, pos = findPosition(midi, prev);
    if (!pos) continue;
    bar[step][noteKey(pos.string)] = { fret: pos.fret, tech, finger: '', source: 'lesson' };
    prev = pos;
  }
  bars.push(bar); selected = { bar: bars.length - 1, step: 0, string: 0 }; renderTab(); persist();
  activeMode = 'tab'; syncScene(); $('tabCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function makeGenreLine() { const g = GENRES[$('genreSelect').value] || GENRES.custom; generatePattern(g.pattern, $('genreRoot').value); $('cellInfo').textContent = `Ejercicio de ${g.title} creado. Es un punto de partida editable.`; }
function makeScaleLine() {
  const scale = SCALE_DATA[$('scaleType').value], base = rootMidi($('scaleRoot').value);
  const pattern = scale.intervals.slice(0, Math.min(8, scale.intervals.length)).map((int, i) => [i / 8 * 16, int, '']);
  generatePattern(pattern, $('scaleRoot').value); $('cellInfo').textContent = `Ejercicio de ${scale.title} creado. Practica lento y escucha cada grado.`;
}

function startMetronome() {
  stopMetronome();
  const bpm = Math.max(40, Math.min(240, Number($('bpm').value) || 120));
  if (!synthCtx) synthCtx = new (window.AudioContext || window.webkitAudioContext)(); synthCtx.resume();
  let count = 0;
  const tick = () => {
    const now = synthCtx.currentTime, osc = synthCtx.createOscillator(), gain = synthCtx.createGain();
    osc.type = 'sine'; osc.frequency.value = count % 4 === 0 ? 1300 : 850;
    gain.gain.setValueAtTime(.0001, now); gain.gain.exponentialRampToValueAtTime(.16, now + .003); gain.gain.exponentialRampToValueAtTime(.0001, now + .055);
    osc.connect(gain); gain.connect(synthCtx.destination); osc.start(now); osc.stop(now + .06); count++;
  };
  tick(); metronomeTimer = setInterval(tick, 60000 / bpm);
  $('metronome').textContent = '■ Detener metrónomo'; $('metronomeStatus').textContent = `${bpm} BPM · pulso 1 acentuado`;
}
function stopMetronome() { if (metronomeTimer) clearInterval(metronomeTimer); metronomeTimer = null; $('metronome').textContent = '▶ Metrónomo'; }
function tapTempo() {
  const now = Date.now(); tapTimes = tapTimes.filter(t => now - t < 6000); tapTimes.push(now);
  if (tapTimes.length >= 2) {
    const diffs = tapTimes.slice(1).map((t, i) => t - tapTimes[i]); const avg = diffs.reduce((a, b) => a + b, 0) / diffs.length;
    const bpm = Math.max(40, Math.min(240, Math.round(60000 / avg))); $('bpm').value = bpm; $('metronomeStatus').textContent = `${bpm} BPM detectados por toque`; persist();
  } else $('metronomeStatus').textContent = 'Sigue tocando al pulso…';
}

function exportTxt() {
  let out = `BassTab Studio\nTempo: ${$('bpm').value} BPM\nCompás: ${$('meter').value}\nCuerdas: ${labels().join(' ')}\nAfinación: ${$('tuning').value}\n\n`;
  bars.forEach((bar, bi) => {
    out += `Compás ${bi + 1}\n`;
    for (let si = labels().length - 1; si >= 0; si--) {
      out += labels()[si] + ' |';
      for (let i = 0; i < bar.length; i++) { const it = bar[i][noteKey(si)]; out += ' ' + (it ? `${it.fret}${it.tech || ''}${it.confidence < .78 ? '!' : ''}` : '--'); }
      out += ' |\n';
    }
    out += '\n';
  });
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([out], { type: 'text/plain' })); a.download = 'mi-tablatura.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function exportProject() {
  const project = { app: 'BassTab Studio', version: '0.3.0', bars, settings: { stringCount: $('stringCount').value, tabStringCount: $('tabStringCount').value, tuning: $('tuning').value, meter: $('meter').value, bpm: $('bpm').value } };
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' })); a.download = 'basstab-proyecto.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function importProject(file) {
  try {
    const data = JSON.parse(await file.text()); if (!Array.isArray(data.bars) || !data.settings) throw new Error('El archivo no parece un proyecto BassTab válido.');
    $('stringCount').value = ['4','5','6'].includes(String(data.settings.stringCount)) ? String(data.settings.stringCount) : '5';
    $('tabStringCount').value = ['4','5','6'].includes(String(data.settings.tabStringCount)) ? String(data.settings.tabStringCount) : '5';
    $('tuning').value = ['standard','half','whole','dropd'].includes(data.settings.tuning) ? data.settings.tuning : 'standard';
    $('meter').value = ['4/4','3/4','6/8','2/4','5/4','7/8'].includes(data.settings.meter) ? data.settings.meter : '4/4';
    $('bpm').value = Math.max(40, Math.min(240, Number(data.settings.bpm) || 120));
    bars = data.bars; selected = { bar: 0, step: 0, string: 0 }; history = [];
    tuneInfo(); renderTab(); syncScene(); persist(); $('cellInfo').textContent = 'Proyecto cargado correctamente.';
  } catch (err) { $('cellInfo').textContent = `No se pudo abrir: ${err.message}`; }
}

// Instrument and editor controls.
$('stringCount').addEventListener('change', () => { tuneInfo(); renderScale(); syncScene(); });
$('tabStringCount').addEventListener('change', () => {
  selected.string = Math.min(selected.string, tabCount() - 1);
  if ($('tuning').value === 'dropd' && tabCount() !== 4) $('tuning').value = 'standard';
  tuneInfo(); renderTab(); syncScene(); persist();
});
$('tuning').addEventListener('change', () => {
  if ($('tuning').value === 'dropd' && tabCount() !== 4) { $('tabStringCount').value = '4'; selected.string = Math.min(selected.string, 3); renderTab(); }
  tuneInfo(); renderScale(); persist();
});
$('fretRange').addEventListener('change', syncScene);
$('meter').addEventListener('change', () => {
  snapshot(); const count = stepCount(); bars = bars.map(bar => { const copy = bar.slice(0, count); while (copy.length < count) copy.push({}); return copy; });
  selected.step = Math.min(selected.step, count - 1); renderTab(); persist();
});
['bassStyle','instrumentType','showFretting','showPlucking','showFingerNumbers','autoFollow'].forEach(id => $(id).addEventListener('change', syncScene));
$('showTab').addEventListener('change', syncScene);
document.querySelectorAll('.mode').forEach(b => b.addEventListener('click', () => { activeMode = b.dataset.mode; syncScene(); }));
$('handedness').addEventListener('click', () => { handed = handed === 'right' ? 'left' : 'right'; flip = !flip; $('handedness').textContent = 'Mano dominante: ' + (handed === 'right' ? 'derecha' : 'izquierda'); syncScene(); });
$('flipCamera').addEventListener('click', () => { flip = !flip; syncScene(); });
$('putNote').addEventListener('click', addTabNote); $('deleteNote').addEventListener('click', deleteNote);
$('prevBar').addEventListener('click', () => { selected.bar = Math.max(0, selected.bar - 1); selected.step = Math.min(selected.step, (bars[selected.bar]?.length || 1) - 1); renderTab(); });
$('nextBar').addEventListener('click', () => { selected.bar = Math.min(bars.length - 1, selected.bar + 1); selected.step = Math.min(selected.step, (bars[selected.bar]?.length || 1) - 1); renderTab(); });
$('addBar').addEventListener('click', () => { snapshot(); bars.push(emptyBar()); selected.bar = bars.length - 1; renderTab(); persist(); });
$('undo').addEventListener('click', () => { if (history.length) { bars = JSON.parse(history.pop()); selected.bar = Math.min(selected.bar, bars.length - 1); renderTab(); persist(); } });
$('exportTxt').addEventListener('click', exportTxt); $('exportProject').addEventListener('click', exportProject);
$('importProject').addEventListener('change', e => { if (e.target.files?.[0]) importProject(e.target.files[0]); e.target.value = ''; });
$('audioFile').addEventListener('change', e => {
  const file = e.target.files?.[0]; if (!file) return; if (audioUrl) URL.revokeObjectURL(audioUrl);
  audioUrl = URL.createObjectURL(file); $('audioPlayer').src = audioUrl; $('audioName').textContent = `${file.name} · ${(file.size / 1048576).toFixed(1)} MB`;
});
$('audioSpeed').addEventListener('change', () => { $('audioPlayer').playbackRate = Number($('audioSpeed').value); });
$('playTab').addEventListener('click', playTab); $('stopTab').addEventListener('click', stopTab);
$('analyzeAudio').addEventListener('click', analyzeAudio);
$('startTuner').addEventListener('click', startTuner); $('stopTuner').addEventListener('click', stopTuner);
$('stringCount').addEventListener('change', renderTunerStrings); $('tunerPreset').addEventListener('change', () => { $('tunerTarget').textContent = 'Referencia: ' + $('tunerPreset').selectedOptions[0].text; });
$('tunerString').addEventListener('change', () => { $('tunerStatus').textContent = 'Toca la cuerda seleccionada al aire.'; });
$('genreSelect').addEventListener('change', renderGenre); $('makeGenreLine').addEventListener('click', makeGenreLine);
$('scaleRoot').addEventListener('change', renderScale); $('scaleType').addEventListener('change', renderScale); $('makeScaleLine').addEventListener('click', makeScaleLine);
$('metronome').addEventListener('click', () => metronomeTimer ? stopMetronome() : startMetronome());
$('tapTempo').addEventListener('click', tapTempo); $('bpm').addEventListener('change', () => { $('metronomeStatus').textContent = `${$('bpm').value} BPM`; persist(); });

// Restore the last local project without requiring an account or network connection.
try {
  const saved = localStorage.getItem('basstab-project-v03');
  if (saved) {
    const data = JSON.parse(saved);
    if (Array.isArray(data.bars) && data.bars.length && data.settings) {
      $('stringCount').value = ['4','5','6'].includes(String(data.settings.strings)) ? String(data.settings.strings) : '5';
      $('tabStringCount').value = ['4','5','6'].includes(String(data.settings.tabStrings)) ? String(data.settings.tabStrings) : '5';
      $('tuning').value = ['standard','half','whole','dropd'].includes(data.settings.tuning) ? data.settings.tuning : 'standard';
      $('meter').value = ['4/4','3/4','6/8','2/4','5/4','7/8'].includes(data.settings.meter) ? data.settings.meter : '4/4';
      $('bpm').value = Math.max(40, Math.min(240, Number(data.settings.bpm) || 120)); bars = data.bars;
    }
  }
} catch (e) { console.warn('No se pudo restaurar el proyecto guardado', e); }

renderTab(); tuneInfo(); syncScene(); populateGenres(); renderScale(); renderTunerStrings();
window.addEventListener('pagehide', () => { stopTab(); stopMetronome(); stopTuner(); });
