/**
 * problemas.js — las páginas de entrada por problema (/problema/<id>).
 *
 * Es dato puro. scripts/build-herramientas.mjs genera con esto una página por
 * problema: el problema dicho como lo diría el dueño, la herramienta que lo
 * resuelve, lo que pide y lo que entrega, la invitación al Panorama y una sola
 * petición (15 minutos). Cada correo, mensaje o anuncio enlaza a la página del
 * problema, no a la portada. Diseño: artefacto "Mapa de landings AVE" (08-12-2026).
 *
 * Reglas de texto: usted; la situación es el sujeto («la factura envejeció»),
 * nunca la persona; nada que la herramienta no haga (revisar contra su página).
 * `herramienta` es el id de lib/catalogo.js; `sigue`, la que se sugiere después.
 */
export const PROBLEMAS = [
  { id: "caja", herramienta: "flujo", sigue: "cobranza",
    titulo: "¿Cuánta plata voy a tener en tres meses?",
    bajada: "El saldo de hoy no avisa de la semana en que coinciden los sueldos, el arriendo y el IVA. Esta herramienta proyecta su caja semana a semana por 13 semanas y le muestra la más estrecha antes de que llegue.",
    boton: "Ver mi caja, gratis",
    necesita: ["Registro de Ventas del SII", "Registro de Compras del SII", "La cartola del banco (opcional: trae el saldo de hoy y descuenta lo ya pagado)"],
    recibe: ["Su caja semana a semana, por 13 semanas", "La semana más estrecha, a la vista", "La tabla en Excel o CSV"] },

  { id: "cobranza", herramienta: "cobranza", sigue: "flujo",
    titulo: "¿Quién me debe, y desde cuándo?",
    bajada: "En una planilla, una factura de 90 días se ve igual que una de 10. Esta herramienta ordena lo que le deben por cliente y por antigüedad, y deja redactado el correo de cobranza para que usted lo revise y lo envíe.",
    boton: "Ver mi cobranza, gratis",
    necesita: ["Registro de Ventas del SII", "La cartola del banco (opcional: descuenta lo que ya le pagaron)"],
    recibe: ["La deuda de cada cliente, por tramo de atraso", "Un correo de cobranza redactado para cada cliente", "La tabla en Excel o CSV"] },

  { id: "f29", herramienta: "f29", sigue: "radiografia",
    titulo: "¿Cuánto voy a pagar en el F29 este mes?",
    bajada: "El número suele aparecer recién cuando el contador lo calcula. Esta herramienta estima el IVA y el PPM del mes por separado, desde sus registros del SII, para que llegue a esa conversación sabiendo la cifra. Es una estimación: la declaración la sigue haciendo su contador.",
    boton: "Estimar mi F29, gratis",
    necesita: ["Registro de Ventas del SII", "Registro de Compras del SII", "Su régimen tributario (si no lo sabe, se lo dice su contador)"],
    recibe: ["El IVA del mes, con el detalle de débito y crédito", "El PPM según su régimen, por separado", "El detalle en Excel o CSV"] },

  { id: "gastos", herramienta: "gastos", sigue: "presupuesto",
    titulo: "¿En qué se nos va la plata?",
    bajada: "La cartola muestra cargos, no categorías. Esta herramienta clasifica cada movimiento —remuneraciones, impuestos, arriendo, proveedores— con reglas que usted ve y puede cambiar, y le muestra cuál pesa más. No usa IA: la misma regla da siempre el mismo resultado.",
    boton: "Clasificar mis gastos, gratis",
    necesita: ["La cartola del banco o el Registro de Compras del SII"],
    recibe: ["Cada movimiento con su categoría", "Cuánto pesa cada categoría en el gasto", "La tabla en Excel o CSV"] },

  { id: "dependencia", herramienta: "radiografia", sigue: "cobranza",
    titulo: "¿De cuántos clientes depende mi venta?",
    bajada: "Cuando un solo cliente pesa demasiado, una factura atrasada se siente en toda la empresa. Esta herramienta muestra sus principales clientes y proveedores, cuánto de la venta está en pocas manos y cómo vienen los últimos meses.",
    boton: "Ver de quién dependo, gratis",
    necesita: ["Registro de Ventas del SII", "Registro de Compras del SII"],
    recibe: ["Sus principales clientes y proveedores, con su participación", "La evolución mensual de ventas y compras", "Las tablas en Excel o CSV"] },

  { id: "presupuesto", herramienta: "presupuesto", sigue: "flujo",
    titulo: "¿Cuánto puedo gastar el próximo año?",
    bajada: "Un presupuesto armado desde cero es una apuesta; uno armado desde su propia historia es un punto de partida. Esta herramienta calcula su promedio mensual de ventas y de cada gasto y arma los 12 meses en un Excel con fórmulas.",
    boton: "Armar mi presupuesto, gratis",
    necesita: ["Registro de Ventas del SII", "La cartola del banco o el Registro de Compras del SII"],
    recibe: ["Un Excel de 12 meses con fórmulas", "El crecimiento se cambia por línea y todo se recalcula"] }
];
