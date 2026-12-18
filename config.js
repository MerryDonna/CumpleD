// ============================================================
//  CONFIGURACIÓN — edita este archivo con el Bloc de notas
//  Guarda y recarga index.html (F5) para ver los cambios.
//  Respeta las comillas "" y las comas.
// ============================================================
window.FIESTA = {

  // ---------- TEXTOS (deja "" para ocultar una línea) ----------
  textos: {
    script: "Cumpleaños de",              // letra cursiva (arriba)
    grande: "Dayanna",                // letras grandes con degradado
    sub:    "y despedida de ciclo",   // letras blancas finas
    horario: "A partir de las 3 pm · Sábado 19",   // fecha y hora
    lugar:  "Campoy",                 // letras blancas grandes
    encuentro: "Punto de encuentro: Santa Clara"   // letra pequeña debajo de Campoy
  },

  // ---------- IMAGEN DEL CUADRO ----------
  // Cambia la imagen reemplazando imagenes/fondo.jpg o escribe otro nombre.
  // El cuadro toma automáticamente la proporción de la imagen.
  imagen: "imagenes/fondo.jpg",

  // ---------- POSICIÓN Y TAMAÑO DE LOS TEXTOS ----------
  textoArriba: 24,     // % desde arriba donde empiezan los textos (0 a 100)
  tamano: {            // tamaño relativo (1 = normal)
    script: 1,
    grande: 1,
    sub:    1,
    horario: 1,
    lugar:  1,
    encuentro: 1
  },
  colores: {
    script: "#ffffff",
    sub:    "#ffffff",
    horario: "#ffd21a",
    lugar:  "#ffffff",
    encuentro: "#ffffff",
    degradadoGrande: ["#ff8a1a", "#ff4d4d", "#ff1f7d"]   // de arriba a abajo
  },

  // ---------- MOVIMIENTO DEL CUADRO ----------
  balanceo: {
    activo: true,
    grados: 2.4,       // cuánto se inclina (0.5 suave, 5 fuerte)
    segundos: 3.8      // duración de cada vaivén completo
  },
  temblor: {
    activo: true,
    fuerza: 1          // 0.5 suave, 2 fuerte
  },

  // ---------- CONFETI ----------
  confeti: {
    activo: true,
    despuesDe: 5,      // segundos desde que se abre la página
    cantidad: 1,       // 0.5 = poco, 1 = normal, 2 = mucho
    velocidad: 1,      // 0.5 = lento, 2 = rápido
    tamano: 1,         // tamaño de los papelitos
    colores: ["#ff2d7a", "#ff8a1a", "#ffd21a", "#2ed16b", "#19b5ff", "#7a4dff", "#ff4757", "#ffffff"]
  },

  // ---------- FONDO DE LA PÁGINA (detrás del cuadro) ----------
  fondoPagina: ["#f4f2e8", "#e4e2d3", "#cfcdbd"]   // centro, medio, borde
};
