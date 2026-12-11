const REGEX_NOMBRE = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{2,80}$/;
const REGEX_CELULAR_PE = /^9\d{8}$/;
const ESPECIES_PERMITIDAS = new Set(["perro", "gato", "otra"]);

function obtenerFechaHoyISO() {
  const ahora = new Date();
  const anio = ahora.getFullYear();
  const mes = String(ahora.getMonth() + 1).padStart(2, "0");
  const dia = String(ahora.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
}

function esFechaNoAnteriorAHoy(fechaStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaStr)) return false;
  return fechaStr >= obtenerFechaHoyISO();
}

function establecerEstadoCampo(campo, mensajeError) {
  if (!campo) return;
  const idError = campo.getAttribute("aria-describedby");
  const nodoError = idError ? document.getElementById(idError) : null;

  if (mensajeError) {
    campo.setAttribute("aria-invalid", "true");
    campo.classList.add("campo-invalido");
    if (nodoError) {
      nodoError.textContent = mensajeError;
    }
  } else {
    campo.setAttribute("aria-invalid", "false");
    campo.classList.remove("campo-invalido");
    if (nodoError) {
      nodoError.textContent = "";
    }
  }
}

function validarCampo(campo) {
  if (!campo || !campo.name) return true;
  const valor = campo.value.trim();

  if (campo.hasAttribute("required") && !valor) {
    establecerEstadoCampo(campo, "Este campo es obligatorio.");
    return false;
  }

  switch (campo.name) {
    case "nombreDueno": {
      if (!REGEX_NOMBRE.test(valor)) {
        establecerEstadoCampo(
          campo,
          "Ingresa un nombre válido (mínimo 2 caracteres)."
        );
        return false;
      }
      break;
    }

    case "celular": {
      const limpio = valor.replace(/\s+/g, "");
      if (!REGEX_CELULAR_PE.test(limpio)) {
        establecerEstadoCampo(
          campo,
          "Ingresa un celular válido de 9 dígitos que empiece con 9."
        );
        return false;
      }
      break;
    }

    case "nombreMascota": {
      if (!REGEX_NOMBRE.test(valor)) {
        establecerEstadoCampo(
          campo,
          "Ingresa el nombre de la mascota (mínimo 2 caracteres)."
        );
        return false;
      }
      break;
    }

    case "especie": {
      if (!ESPECIES_PERMITIDAS.has(valor.toLowerCase())) {
        establecerEstadoCampo(
          campo,
          "Selecciona una especie válida: perro, gato u otra."
        );
        return false;
      }
      break;
    }

    case "servicio": {
      if (valor.length < 2) {
        establecerEstadoCampo(
          campo,
          "Selecciona o indica el servicio o consulta requerida."
        );
        return false;
      }
      break;
    }

    case "fechaDeseada": {
      if (!esFechaNoAnteriorAHoy(valor)) {
        establecerEstadoCampo(
          campo,
          "La fecha deseada no puede ser anterior a hoy."
        );
        return false;
      }
      break;
    }

    case "comentarios": {
      if (valor.length > 500) {
        establecerEstadoCampo(
          campo,
          "Los comentarios no deben superar los 500 caracteres."
        );
        return false;
      }
      break;
    }

    default:
      break;
  }

  establecerEstadoCampo(campo, "");
  return true;
}

function configurarLimiteFechaHoy(formulario) {
  const inputFecha = formulario.querySelector('[name="fechaDeseada"]');
  if (inputFecha) {
    inputFecha.min = obtenerFechaHoyISO();
  }
}

function iniciarValidacionFormulario() {
  const formulario = document.getElementById("form-cita-veterinaria");
  const estadoEnvio = document.getElementById("estado-formulario");

  if (!formulario) return;

  configurarLimiteFechaHoy(formulario);

  const campos = Array.from(
    formulario.querySelectorAll("input, select, textarea")
  );

  campos.forEach((campo) => {
    campo.addEventListener("blur", () => validarCampo(campo));
    campo.addEventListener("input", () => {
      if (campo.getAttribute("aria-invalid") === "true") {
        validarCampo(campo);
      }
    });
  });

  formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    let primerInvalido = null;
    let todoValido = true;

    campos.forEach((campo) => {
      const esValido = validarCampo(campo);
      if (!esValido && todoValido) {
        todoValido = false;
        primerInvalido = campo;
      }
    });

    if (!todoValido) {
      if (primerInvalido) {
        primerInvalido.focus();
      }
      if (estadoEnvio) {
        estadoEnvio.classList.remove("estado-formulario--exito");
        estadoEnvio.classList.add("estado-formulario--error");
        estadoEnvio.textContent =
          "Revisa los campos marcados antes de enviar tu solicitud de cita.";
      }
      return;
    }

    const nombreDueno = formulario.querySelector('[name="nombreDueno"]')?.value.trim() || "";
    const nombreMascota = formulario.querySelector('[name="nombreMascota"]')?.value.trim() || "";
    const fechaDeseada = formulario.querySelector('[name="fechaDeseada"]')?.value.trim() || "";

    formulario.reset();
    configurarLimiteFechaHoy(formulario);
    campos.forEach((campo) => establecerEstadoCampo(campo, ""));

    if (estadoEnvio) {
      estadoEnvio.classList.remove("estado-formulario--error");
      estadoEnvio.classList.add("estado-formulario--exito");
      estadoEnvio.textContent = `Solicitud registrada de forma simulada para ${nombreDueno} y su mascota ${nombreMascota} (${fechaDeseada}). En Veterinaria Mishi & Can (Chiclayo) te contactaremos para confirmar.`;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarValidacionFormulario();
});