const PRODUCTOS_RESPALDO = [
  {
    id: "srv-consulta-general",
    nombre: "Consulta general",
    categoria: "Consultas y vacunas",
    precio: 40.0,
    unidad: "por consulta",
    especie: "Perros y gatos",
    imagen: "img/srv-consulta.jpg",
    alt: "Veterinario examinando a una mascota en consultorio",
    descripcion: "Evaluación clínica general, control preventivo y orientación médica en Chiclayo."
  },
  {
    id: "srv-vacuna-multiple",
    nombre: "Vacuna múltiple (perros)",
    categoria: "Consultas y vacunas",
    precio: 55.0,
    unidad: "por aplicación",
    especie: "Perros",
    imagen: "img/srv-vacuna.jpg",
    alt: "Aplicación de vacuna preventiva a un perro",
    descripcion: "Refuerzo preventivo dentro del calendario de inmunización canina."
  },
  {
    id: "srv-desparasitacion",
    nombre: "Desparasitación interna",
    categoria: "Consultas y vacunas",
    precio: 25.0,
    unidad: "por dosis",
    especie: "Perros y gatos",
    imagen: "img/srv-desparasitacion.jpg",
    alt: "Control preventivo de desparasitación para mascotas",
    descripcion: "Tratamiento preventivo según peso y edad de la mascota."
  },
  {
    id: "pel-bano-pequeno",
    nombre: "Baño perro pequeño",
    categoria: "Peluquería",
    precio: 35.0,
    unidad: "por sesión",
    especie: "Perros",
    imagen: "img/srv-peluqueria.jpg",
    alt: "Baño e higiene para perro de tamaño pequeño",
    descripcion: "Baño con shampoo acorde al tipo de piel, secado y cepillado suave."
  },
  {
    id: "pel-bano-mediano",
    nombre: "Baño perro mediano",
    categoria: "Peluquería",
    precio: 50.0,
    unidad: "por sesión",
    especie: "Perros",
    imagen: "img/gal-3.jpg",
    alt: "Perro mediano limpio tras el servicio de baño",
    descripcion: "Limpieza completa, secado controlado y cepillado para perros medianos."
  },
  {
    id: "pel-bano-corte-grande",
    nombre: "Baño y corte perro grande",
    categoria: "Peluquería",
    precio: 80.0,
    unidad: "por sesión",
    especie: "Perros",
    imagen: "img/gal-1.jpg",
    alt: "Perro grande arreglado en peluquería canina",
    descripcion: "Baño, secado, arreglo del manto y cuidado del pelaje para razas grandes."
  },
  {
    id: "ali-perro-adulto-15kg",
    nombre: "Alimento perro adulto 15 kg",
    categoria: "Alimentos",
    precio: 160.0,
    unidad: "bolsa 15 kg",
    especie: "Perros",
    imagen: "img/srv-tienda.jpg",
    alt: "Bolsa de alimento balanceado para perro adulto",
    descripcion: "Alimento seco balanceado para el mantenimiento diario de perros adultos."
  },
  {
    id: "ali-gato-adulto-8kg",
    nombre: "Alimento gato adulto 8 kg",
    categoria: "Alimentos",
    precio: 120.0,
    unidad: "bolsa 8 kg",
    especie: "Gatos",
    imagen: "img/gal-2.jpg",
    alt: "Gato adulto junto a alimento balanceado",
    descripcion: "Fórmula diaria pensada para las necesidades nutricionales de gatos adultos."
  },
  {
    id: "ali-premios-dentales",
    nombre: "Premios dentales (paquete)",
    categoria: "Alimentos",
    precio: 18.0,
    unidad: "paquete",
    especie: "Perros",
    imagen: "img/gal-4.jpg",
    alt: "Snacks y premios dentales para perros",
    descripcion: "Snacks de uso complementario como recompensa o apoyo de higiene oral."
  },
  {
    id: "acc-correa-reforzada",
    nombre: "Correa reforzada",
    categoria: "Accesorios",
    precio: 28.0,
    unidad: "unidad",
    especie: "Perros",
    imagen: "img/acc-correa.jpg",
    alt: "Correa reforzada para paseos diarios",
    descripcion: "Correa resistente con mosquetón seguro para paseos cotidianos."
  },
  {
    id: "acc-cama-mediana",
    nombre: "Cama mediana",
    categoria: "Accesorios",
    precio: 75.0,
    unidad: "unidad",
    especie: "Perros y gatos",
    imagen: "img/acc-cama.jpg",
    alt: "Cama mediana cómoda para descanso de mascota",
    descripcion: "Espacio de descanso acolchado y lavable para perros medianos o gatos."
  },
  {
    id: "acc-rascador-gatos",
    nombre: "Rascador para gatos",
    categoria: "Accesorios",
    precio: 90.0,
    unidad: "unidad",
    especie: "Gatos",
    imagen: "img/acc-rascador.jpg",
    alt: "Rascador para gatos en área de tienda",
    descripcion: "Accesorio para el rascado natural y el entretenimiento felino en casa."
  }
];

function formatearPrecioSoles(precio) {
  const num = Number(precio);
  return Number.isFinite(num) ? `S/ ${num.toFixed(2)}` : "Consultar";
}

function filtrarProductosPorCategoria(productos, categoriaSeleccionada) {
  if (!Array.isArray(productos)) return [];
  if (!categoriaSeleccionada || categoriaSeleccionada === "Todas") {
    return productos;
  }
  return productos.filter((item) => item.categoria === categoriaSeleccionada);
}

function crearTarjetaProducto(producto) {
  const articulo = document.createElement("article");
  articulo.className = "tarjeta";

  if (producto.imagen) {
    const img = document.createElement("img");
    img.className = "foto-encuadre";
    img.src = producto.imagen;
    img.alt = producto.alt || producto.nombre || "Ítem de Veterinaria Mishi & Can";
    img.loading = "lazy";
    articulo.appendChild(img);
  }

  const cuerpo = document.createElement("div");
  cuerpo.className = "tarjeta-cuerpo";

  const categoria = document.createElement("span");
  categoria.className = "etiqueta-categoria";
  categoria.textContent = producto.categoria || "General";

  const titulo = document.createElement("h3");
  titulo.textContent = producto.nombre || "Servicio o producto";

  const descripcion = document.createElement("p");
  descripcion.textContent = producto.descripcion || "";

  const pie = document.createElement("div");
  pie.className = "tarjeta-pie";

  const precio = document.createElement("strong");
  precio.className = "precio-item";
  precio.textContent = formatearPrecioSoles(producto.precio);

  const unidad = document.createElement("span");
  unidad.className = "unidad-item";
  unidad.textContent = producto.unidad || "";

  pie.append(precio, unidad);
  cuerpo.append(categoria, titulo, descripcion, pie);
  articulo.appendChild(cuerpo);

  return articulo;
}

function renderizarCatalogo(productos, contenedor, anuncioVivo, usandoRespaldo) {
  if (!contenedor) return;
  contenedor.textContent = "";

  if (usandoRespaldo) {
    const aviso = document.createElement("p");
    aviso.className = "aviso-respaldo";
    aviso.textContent =
      "Mostrando catálogo local de respaldo (para leer data/productos.json vía fetch, abre el sitio con Live Server o un servidor local).";
    contenedor.appendChild(aviso);
  }

  if (!productos.length) {
    const vacio = document.createElement("p");
    vacio.textContent = "No hay ítems registrados en esta categoría.";
    contenedor.appendChild(vacio);
    if (anuncioVivo) {
      anuncioVivo.textContent = "No se encontraron ítems en la categoría seleccionada.";
    }
    return;
  }

  const fragmento = document.createDocumentFragment();
  productos.forEach((producto) => {
    fragmento.appendChild(crearTarjetaProducto(producto));
  });
  contenedor.appendChild(fragmento);

  if (anuncioVivo) {
    anuncioVivo.textContent = `Mostrando ${productos.length} ítems en el catálogo.`;
  }
}

async function obtenerProductosCatalogo() {
  try {
    const respuesta = await fetch("data/productos.json");
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }
    const datos = await respuesta.json();
    const lista = Array.isArray(datos) ? datos : datos.productos;
    if (!Array.isArray(lista) || lista.length === 0) {
      throw new Error("Formato de productos.json inválido");
    }
    return { productos: lista, usandoRespaldo: false };
  } catch {
    return { productos: PRODUCTOS_RESPALDO, usandoRespaldo: true };
  }
}

async function iniciarCatalogo() {
  const contenedor = document.getElementById("catalogo-contenedor");
  const botonesFiltro = Array.from(document.querySelectorAll("[data-filtro-categoria]"));
  const anuncioVivo = document.getElementById("catalogo-aria-live");

  if (!contenedor) return;

  const { productos, usandoRespaldo } = await obtenerProductosCatalogo();
  let categoriaActiva = "Todas";

  const actualizarVista = () => {
    const filtrados = filtrarProductosPorCategoria(productos, categoriaActiva);
    renderizarCatalogo(filtrados, contenedor, anuncioVivo, usandoRespaldo);

    botonesFiltro.forEach((boton) => {
      const esActiva = boton.dataset.filtroCategoria === categoriaActiva;
      boton.setAttribute("aria-pressed", esActiva ? "true" : "false");
      boton.classList.toggle("activo", esActiva);
    });
  };

  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      categoriaActiva = boton.dataset.filtroCategoria || "Todas";
      actualizarVista();
    });
  });

  actualizarVista();
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarCatalogo();
});