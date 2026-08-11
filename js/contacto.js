// Validación del formulario de contacto (HTML5 + JS)
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('form-contacto');
  if (!form) return;

  const mensajeEnvio = document.getElementById('mensaje-envio');

  const reglas = {
    nombre: {
      validar: (v) => v.trim().length >= 3,
      error: 'Escribe tu nombre completo (mínimo 3 letras).'
    },
    correo: {
      validar: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      error: 'Escribe un correo válido, ej: nombre@correo.com'
    },
    telefono: {
      validar: (v) => v.trim() === '' || /^[0-9+\-\s()]{7,15}$/.test(v.trim()),
      error: 'El teléfono solo puede tener números, espacios, + o -.'
    },
    servicio: {
      validar: (v) => v !== '',
      error: 'Selecciona el servicio que te interesa.'
    },
    mensaje: {
      validar: (v) => v.trim().length >= 10,
      error: 'Cuéntanos un poco más (mínimo 10 caracteres).'
    }
  };

  function validarCampo(input) {
    const regla = reglas[input.name];
    if (!regla) return true;

    const campoDiv = input.closest('.campo');
    const small = campoDiv.querySelector('small.error');
    const esValido = regla.validar(input.value);

    if (esValido) {
      campoDiv.classList.remove('invalido');
      campoDiv.classList.add('valido');
      small.textContent = '';
    } else {
      campoDiv.classList.add('invalido');
      campoDiv.classList.remove('valido');
      small.textContent = regla.error;
    }
    return esValido;
  }

  // Validar en tiempo real al salir del campo
  Object.keys(reglas).forEach(function (nombreCampo) {
    const input = form.elements[nombreCampo];
    if (input) {
      input.addEventListener('blur', function () {
        validarCampo(input);
      });
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let formValido = true;

    Object.keys(reglas).forEach(function (nombreCampo) {
      const input = form.elements[nombreCampo];
      if (input) {
        const ok = validarCampo(input);
        if (!ok) formValido = false;
      }
    });

    if (formValido) {
      mensajeEnvio.textContent = '¡Gracias! Tu mensaje fue recibido. Te contactaremos pronto para confirmar tu cita.';
      mensajeEnvio.classList.add('visible', 'ok');
      form.reset();
      form.querySelectorAll('.campo').forEach(function (c) {
        c.classList.remove('valido');
      });
    } else {
      mensajeEnvio.classList.remove('visible', 'ok');
      const primerInvalido = form.querySelector('.invalido input, .invalido select, .invalido textarea');
      if (primerInvalido) primerInvalido.focus();
    }
  });
});
