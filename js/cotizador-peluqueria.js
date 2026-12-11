const TARIFAS_RESPALDO = {
  moneda: "S/",
  recargoPelajeLargoPorcentaje: 15,
  multiplicadorEspecie: {
    perro: 1.0,
    gato: 1.1,
    otra: 1.0
  },
  etiquetasServicios: {
    bano: "Baño",
    corte: "Corte",
    deslanado: "Deslanado",
    unas: "Corte de uñas"
  },
  tarifasPorTamano: {
    pequeno: {
      etiqueta: "Pequeño",
      bano: 25.0,
      corte: 20.0,
      deslanado: 15.0,
      unas: 10.0
    },
    mediano: {
      etiqueta: "Mediano",
      bano: 35.0,
      corte: 25.0,
      deslanado: 20.0,
      unas: 12.0
    },
    grande: {
      etiqueta: "Grande",
      bano: 50.0,
      corte: 35.0,
      deslanado: 25.0,
      unas: 15.0
    }
  }
};

function calcularCotizacionPeluqueria(config, { especie, tamano, servicios, pelajeLargo }) {
  const tablaTamano = config.tarifasPorTamano?.[tamano];
  if (!tablaTamano) {
    return { valido: false, error: "Selecciona un tamaño válido para la mascota." };
  }

  const serviciosSeleccionados = Array.isArray(servicios) ? servicios : [];
  if (serviciosSeleccionados.length === 0) {
    return { valido: false, error: "Selecciona al menos un servicio (baño, corte, deslanado o uñas)." };
  }

  const multEspecie = Number(config.multiplicadorEspecie?.[especie] ?? 1.0);
  const porcentajeRecargo = Number(config.recargoPelajeLargoPorcentaje ?? 0);
  const etiquetas = config.etiquetasServicios || TARIFAS_RESPALDO.etiquetasServicios;

  const items = serviciosSeleccionados.map((claveServicio) => {
    const tarifaBase = Number(tablaTamano[claveServicio] ?? 0);
    const montoServicio = Number((tarifaBase * multEspecie).toFixed(2));
    return {
      concepto: etiquetas[claveServicio] || claveServicio,
      detalle: `${tablaTamano.etiqueta} (${especie})`,
      monto: montoServicio
    };
  });

  const subtotalServicios = Number(
    items.reduce((acc, item) => acc + item.monto, 0).toFixed(2)
  );

  const recargoPelajeLargo = pelajeLargo
    ? Number(((subtotalServicios * porcentajeRecargo) / 100).toFixed(2))
    : 0;

  const totalEstimado = Number((subtotalServicios + recargoPelajeLargo).toFixed(2));

  return {
    valido: true,
    moneda: config.moneda || "S/",
    especie,
    tamanoEtiqueta: tablaTamano.etiqueta,
    pelajeLargo: Boolean(pelajeLargo),
    porcentajeRecargo,
    items,
    subtotalServicios,
    recargoPelajeLargo,
    totalEstimado
  };
}

function formatearMonto(moneda, valor) {
  return `${moneda} ${Number(valor).toFixed(2)}`;
}

function renderizarTablaCotizacion(cotizacion, contenedor, anuncioVivo) {
  if (!contenedor) return;
  contenedor.textContent = "";

  if (!cotizacion.valido) {
    const aviso = document.createElement("p");
    aviso.className = "mensaje-error";
    aviso.textContent = cotizacion.error;
    contenedor.appendChild(aviso);
    if (anuncioVivo) {
      anuncioVivo.textContent = cotizacion.error;
    }
    return;
  }

  const tabla = document.createElement("table");
  tabla.className = "tabla-cotizacion";

  const caption = document.createElement("caption");
  caption.textContent = `Detalle estimado — ${cotizacion.tamanoEtiqueta} (${cotizacion.especie})`;
  tabla.appendChild(caption);

  const thead = document.createElement("thead");
  const trHead = document.createElement("tr");

  const thConcepto = document.createElement("th");
  thConcepto.scope = "col";
  thConcepto.textContent = "Concepto";

  const thDetalle = document.createElement("th");
  thDetalle.scope = "col";
  thDetalle.textContent = "Detalle";

  const thMonto = document.createElement("th");
  thMonto.scope = "col";
  thMonto.textContent = "Importe";

  trHead.append(thConcepto, thDetalle, thMonto);
  thead.appendChild(trHead);
  tabla.appendChild(thead);

  const tbody = document.createElement("tbody");

  cotizacion.items.forEach((item) => {
    const tr = document.createElement("tr");
    const tdConcepto = document.createElement("td");
    tdConcepto.textContent = item.concepto;

    const tdDetalle = document.createElement("td");
    tdDetalle.textContent = item.detalle;

    const tdMonto = document.createElement("td");
    tdMonto.textContent = formatearMonto(cotizacion.moneda, item.monto);

    tr.append(tdConcepto, tdDetalle, tdMonto);
    tbody.appendChild(tr);
  });

  if (cotizacion.pelajeLargo) {
    const trRecargo = document.createElement("tr");
    const tdRecargoLabel = document.createElement("td");
    tdRecargoLabel.textContent = `Recargo por pelaje largo (${cotizacion.porcentajeRecargo}%)`;

    const tdRecargoDetalle = document.createElement("td");
    tdRecargoDetalle.textContent = "Sobre subtotal de servicios";

    const tdRecargoMonto = document.createElement("td");
    tdRecargoMonto.textContent = formatearMonto(cotizacion.moneda, cotizacion.recargoPelajeLargo);

    trRecargo.append(tdRecargoLabel, tdRecargoDetalle, tdRecargoMonto);
    tbody.appendChild(trRecargo);
  }

  const trTotal = document.createElement("tr");
  const thTotal = document.createElement("th");
  thTotal.scope = "row";
  thTotal.colSpan = 2;
  thTotal.textContent = "Total estimado de peluquería";

  const tdTotalMonto = document.createElement("td");
  const fuerte = document.createElement("strong");
  fuerte.textContent = formatearMonto(cotizacion.moneda, cotizacion.totalEstimado);
  tdTotalMonto.appendChild(fuerte);

  trTotal.append(thTotal, tdTotalMonto);
  tbody.appendChild(trTotal);

  tabla.appendChild(tbody);
  contenedor.appendChild(tabla);

  const nota = document.createElement("p");
  nota.className = "nota-referencial";
  nota.textContent = "Tarifa referencial sujeta a evaluación de la mascota en clínica.";
  contenedor.appendChild(nota);

  if (anuncioVivo) {
    anuncioVivo.textContent = `Cotización actualizada. Total estimado: ${formatearMonto(
      cotizacion.moneda,
      cotizacion.totalEstimado
    )}.`;
  }
}

async function cargarConfiguracionPeluqueria() {
  try {
    const respuesta = await fetch("data/peluqueria.json");
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }
    const datos = await respuesta.json();
    return { ...TARIFAS_RESPALDO, ...datos };
  } catch {
    return TARIFAS_RESPALDO;
  }
}

async function iniciarCotizadorPeluqueria() {
  const form = document.getElementById("form-cotizador-peluqueria");
  const contenedorResultado = document.getElementById("resultado-cotizacion");
  const anuncioVivo = document.getElementById("cotizador-aria-live");

  if (!form || !contenedorResultado) return;

  const config = await cargarConfiguracionPeluqueria();

  const actualizar = () => {
    const especie = form.querySelector('[name="especie"]')?.value || "perro";
    const tamano = form.querySelector('[name="tamano"]')?.value || "mediano";
    const pelajeLargo = Boolean(form.querySelector('[name="pelajeLargo"]')?.checked);
    const servicios = Array.from(form.querySelectorAll('[name="servicio"]:checked')).map(
      (checkbox) => checkbox.value
    );

    const resultado = calcularCotizacionPeluqueria(config, {
      especie,
      tamano,
      servicios,
      pelajeLargo
    });

    renderizarTablaCotizacion(resultado, contenedorResultado, anuncioVivo);
  };

  form.addEventListener("change", actualizar);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    actualizar();
  });

  actualizar();
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarCotizadorPeluqueria();
});