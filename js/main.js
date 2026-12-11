const PREGUNTAS_RESPALDO = [
  {
    pregunta: "¿Atienden emergencias?",
    respuesta:
      "Atendemos consultas y orientaciones en nuestro horario habitual en Chiclayo; ante cuadros graves o repentinos, acércate cuanto antes para evaluación clínica inmediata."
  },
  {
    pregunta: "¿Cada cuánto debo vacunar a mi mascota?",
    respuesta:
      "Los cachorros y gatitos siguen un cronograma inicial según edad y estado de salud, y los adultos reciben refuerzos periódicos definidos por el médico veterinario."
  },
  {
    pregunta: "¿Cuánto demora el baño?",
    respuesta:
      "Un baño estándar suele tomar entre 45 minutos y 1 hora y media según tamaño, tipo de pelaje y si incluye corte, deslanado o corte de uñas."
  },
  {
    pregunta: "¿Se necesita cita para la peluquería?",
    respuesta:
      "Coordinar cita previa ayuda a ordenar los turnos y reducir esperas, especialmente en fines de semana y para razas grandes o de pelaje abundante."
  },
  {
    pregunta: "¿Venden alimentos especiales?",
    respuesta:
      "Contamos con opciones de alimento balanceado y productos de tienda para perros y gatos; consulta disponibilidad y recomendaciones en clínica."
  },
  {
    pregunta: "¿Dónde está la veterinaria?",
    respuesta:
      "Veterinaria Mishi & Can opera en Chiclayo, Lambayeque, Perú, con atención de lunes a sábado de 9:00 a. m. a 7:00 p. m."
  }
];

const TESTIMONIOS_RESPALDO = [
  {
    autor: "Andrea R. (testimonio de ejemplo / ficticio)",
    mascota: "Perro mediano",
    texto:
      "Pude revisar las opciones de baño y coordinar con claridad antes de llevar a mi perro a la clínica en Chiclayo."
  },
  {
    autor: "Sr. Julio M. (testimonio de ejemplo / ficticio)",
    mascota: "Gato adulto",
    texto:
      "La información sobre vacunación y horarios me ayudó a organizar la visita de mi gato sin contratiempos."
  },
  {
    autor: "Fiorella C. (testimonio de ejemplo / ficticio)",
    mascota: "Perra pequeña",
    texto:
      "El trato fue amable y nos explicaron con calma los cuidados diarios y el aseo de pelaje."
  },
  {
    autor: "Marco V. (testimonio de ejemplo / ficticio)",
    mascota: "Gato joven",
    texto:
      "Encontré accesorios y orientación práctica para el bienestar cotidiano de mi mascota en casa."
  }
];

const GALERIA_RESPALDO = [
  {
    src: "img/galeria-consultorio.jpg",
    alt: "Consultorio veterinario de Veterinaria Mishi y Can en Chiclayo",
    titulo: "Consultorio"
  },
  {
    src: "img/galeria-peluqueria.jpg",
    alt: "Área de peluquería y aseo para mascotas",
    titulo: "Peluquería"
  },
  {
    src: "img/galeria-bano.jpg",
    alt: "Mascota durante el baño e higiene en clínica",
    titulo: "Baño de mascotas"
  },
  {
    src: "img/galeria-tienda.jpg",
    alt: "Tienda de alimentos y accesorios para mascotas",
    titulo: "Tienda"
  },
  {
    src: "img/galeria-limpio.jpg",
    alt: "Perro atendido y limpio tras el servicio de peluquería",
    titulo: "Perro después del baño"
  },
  {
    src: "img/galeria-gato.jpg",
    alt: "Gato en evaluación y atención veterinaria",
    titulo: "Gato en consulta"
  },
  {
    src: "img/galeria-espera.jpg",
    alt: "Mascotas esperando tranquilas en la sala de espera",
    titulo: "Sala de espera"
  },
  {
    src: "img/galeria-cuidado.jpg",
    alt: "Cuidado y bienestar diario de mascotas en Chiclayo",
    titulo: "Equipo y cuidado diario"
  }
];

function iniciarMenuHamburguesa() {
  const boton = document.getElementById("btn-menu-hamburguesa");
  const navLista = document.getElementById("nav-menu-principal");

  if (!boton || !navLista) return;

  const cerrarMenu = () => {
    navLista.classList.remove("abierto");
    boton.setAttribute("aria-expanded", "false");
  };

  boton.addEventListener("click", () => {
    const estaAbierto = navLista.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", estaAbierto ? "true" : "false");
  });

  navLista.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", cerrarMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLista.classList.contains("abierto")) {
      cerrarMenu();
      boton.focus();
    }
  });
}

async function cargarJsonSeguro(ruta, respaldo, claveArreglo) {
  try {
    const resp = await fetch(ruta);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const lista = Array.isArray(data) ? data : data?.[claveArreglo];
    return Array.isArray(lista) && lista.length ? lista : respaldo;
  } catch {
    return respaldo;
  }
}

async function iniciarAcordeonFaq() {
  const contenedor = document.getElementById("faq-acordeon");
  if (!contenedor) return;

  const preguntas = await cargarJsonSeguro("data/faq.json", PREGUNTAS_RESPALDO, "preguntas");
  contenedor.textContent = "";

  preguntas.forEach((item, indice) => {
    const idPanel = `faq-panel-${indice}`;
    const idBoton = `faq-btn-${indice}`;

    const bloque = document.createElement("div");
    bloque.className = "faq-item";

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "faq-pregunta";
    boton.id = idBoton;
    boton.setAttribute("aria-expanded", "false");
    boton.setAttribute("aria-controls", idPanel);
    boton.textContent = item.pregunta;

    const panel = document.createElement("div");
    panel.className = "faq-respuesta";
    panel.id = idPanel;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", idBoton);
    panel.hidden = true;

    const parrafo = document.createElement("p");
    parrafo.textContent = item.respuesta;
    panel.appendChild(parrafo);

    boton.addEventListener("click", () => {
      const expandido = boton.getAttribute("aria-expanded") === "true";
      boton.setAttribute("aria-expanded", expandido ? "false" : "true");
      panel.hidden = expandido;
    });

    bloque.append(boton, panel);
    contenedor.appendChild(bloque);
  });
}

async function iniciarCarruselTestimonios() {
  const contenedor = document.getElementById("carrusel-testimonios");
  const btnPrev = document.getElementById("testimonio-anterior");
  const btnNext = document.getElementById("testimonio-siguiente");
  const indicador = document.getElementById("testimonio-indicador");
  const anuncioVivo = document.getElementById("testimonios-aria-live");

  if (!contenedor) return;

  const testimonios = await cargarJsonSeguro(
    "data/testimonios.json",
    TESTIMONIOS_RESPALDO,
    "testimonios"
  );
  let indiceActual = 0;

  const renderizarSlide = () => {
    const actual = testimonios[indiceActual];
    contenedor.textContent = "";

    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta testimonio-tarjeta";

    const rotulo = document.createElement("span");
    rotulo.className = "etiqueta-acento";
    rotulo.textContent = "Ejemplo ficticio con fines académicos";

    const cita = document.createElement("blockquote");
    cita.textContent = `“${actual.texto}”`;

    const pie = document.createElement("p");
    pie.className = "testimonio-autor";
    pie.textContent = `${actual.autor} — ${actual.mascota}`;

    tarjeta.append(rotulo, cita, pie);
    contenedor.appendChild(tarjeta);

    if (indicador) {
      indicador.textContent = `${indiceActual + 1} / ${testimonios.length}`;
    }
    if (anuncioVivo) {
      anuncioVivo.textContent = `Testimonio ${indiceActual + 1} de ${testimonios.length}: ${actual.autor}.`;
    }
  };

  btnPrev?.addEventListener("click", () => {
    indiceActual = (indiceActual - 1 + testimonios.length) % testimonios.length;
    renderizarSlide();
  });

  btnNext?.addEventListener("click", () => {
    indiceActual = (indiceActual + 1) % testimonios.length;
    renderizarSlide();
  });

  renderizarSlide();
}

async function iniciarGaleriaLightbox() {
  const grilla = document.getElementById("galeria-mosaico");
  if (!grilla) return;

  const fotos = await cargarJsonSeguro("data/galeria.json", GALERIA_RESPALDO, "galeria");
  grilla.textContent = "";

  let modal = document.getElementById("lightbox-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "lightbox-modal";
    modal.className = "lightbox-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Vista ampliada de imagen");
    modal.hidden = true;

    const caja = document.createElement("div");
    caja.className = "lightbox-caja";

    const barraSuperior = document.createElement("div");
    barraSuperior.className = "lightbox-controles";

    const btnAnterior = document.createElement("button");
    btnAnterior.type = "button";
    btnAnterior.id = "lightbox-prev";
    btnAnterior.className = "btn-secundario";
    btnAnterior.textContent = "← Anterior";

    const btnSiguiente = document.createElement("button");
    btnSiguiente.type = "button";
    btnSiguiente.id = "lightbox-next";
    btnSiguiente.className = "btn-secundario";
    btnSiguiente.textContent = "Siguiente →";

    const btnCerrar = document.createElement("button");
    btnCerrar.type = "button";
    btnCerrar.id = "lightbox-close";
    btnCerrar.className = "btn-primario";
    btnCerrar.textContent = "Cerrar (Esc)";

    barraSuperior.append(btnAnterior, btnSiguiente, btnCerrar);

    const imgAmpliada = document.createElement("img");
    imgAmpliada.id = "lightbox-img";
    imgAmpliada.className = "lightbox-img";

    const pieFoto = document.createElement("p");
    pieFoto.id = "lightbox-caption";
    pieFoto.className = "lightbox-caption";

    caja.append(barraSuperior, imgAmpliada, pieFoto);
    modal.appendChild(caja);
    document.body.appendChild(modal);
  }

  const imgModal = modal.querySelector("#lightbox-img");
  const captionModal = modal.querySelector("#lightbox-caption");
  const btnPrevModal = modal.querySelector("#lightbox-prev");
  const btnNextModal = modal.querySelector("#lightbox-next");
  const btnCloseModal = modal.querySelector("#lightbox-close");

  let fotoActiva = 0;
  let disparadorAnterior = null;

  const mostrarFoto = (idx) => {
    fotoActiva = (idx + fotos.length) % fotos.length;
    const foto = fotos[fotoActiva];
    if (imgModal) {
      imgModal.src = foto.src;
      imgModal.alt = foto.alt;
    }
    if (captionModal) {
      captionModal.textContent = `${foto.titulo} — ${foto.alt}`;
    }
  };

  const abrirLightbox = (idx, disparador) => {
    disparadorAnterior = disparador || document.activeElement;
    mostrarFoto(idx);
    modal.hidden = false;
    btnCloseModal?.focus();
  };

  const cerrarLightbox = () => {
    modal.hidden = true;
    if (disparadorAnterior && typeof disparadorAnterior.focus === "function") {
      disparadorAnterior.focus();
    }
  };

  fotos.forEach((foto, idx) => {
    const figura = document.createElement("figure");
    figura.className = "tarjeta galeria-figura";

    const botonFoto = document.createElement("button");
    botonFoto.type = "button";
    botonFoto.className = "galeria-btn";
    botonFoto.setAttribute("aria-label", `Ampliar imagen: ${foto.titulo}`);

    const img = document.createElement("img");
    img.src = foto.src;
    img.alt = foto.alt;
    img.className = "foto-encuadre";
    img.loading = "lazy";

    botonFoto.appendChild(img);
    botonFoto.addEventListener("click", () => abrirLightbox(idx, botonFoto));

    const figcaption = document.createElement("figcaption");
    figcaption.className = "galeria-pie";
    figcaption.textContent = foto.titulo;

    figura.append(botonFoto, figcaption);
    grilla.appendChild(figura);
  });

  btnPrevModal?.addEventListener("click", () => mostrarFoto(fotoActiva - 1));
  btnNextModal?.addEventListener("click", () => mostrarFoto(fotoActiva + 1));
  btnCloseModal?.addEventListener("click", cerrarLightbox);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      cerrarLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") cerrarLightbox();
    if (event.key === "ArrowLeft") mostrarFoto(fotoActiva - 1);
    if (event.key === "ArrowRight") mostrarFoto(fotoActiva + 1);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarMenuHamburguesa();
  iniciarAcordeonFaq();
  iniciarCarruselTestimonios();
  iniciarGaleriaLightbox();
});