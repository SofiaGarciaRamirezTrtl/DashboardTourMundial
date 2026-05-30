// ETAPA 1
//elementos del formulario
const badgeName    = document.getElementById('badgeName');
const charCount    = document.getElementById('charCount');
const zoneSelect   = document.getElementById('zoneSelect');
const priceDisplay = document.getElementById('priceDisplay');
const ticketForm   = document.getElementById('ticketForm');
const successMsg   = document.getElementById('successMsg');

//evento input
badgeName.addEventListener('input', function () {
  const len = this.value.length;

  // actualizamos el texto del contador
  charCount.textContent = len + ' / 20 caracteres';

  // texto en rojo si pasa los 20 caracteres
  if (len > 20) {
    charCount.style.color = '#f87171';
  } else {
    charCount.style.color = 'var(--muted)';
  }
});

// evento change, se ejecuta cuando el usuario cambia la zona
zoneSelect.addEventListener('change', function () {
  // Actualizamos el precio con el valor del option seleccionado
  priceDisplay.textContent = '$' + this.value;
});

//evento submit, se ejecuta cuando el usuario hace click en el boton
ticketForm.addEventListener('submit', function (e) {
  e.preventDefault(); // Evitamos que la pagina se recargue

  const nombre = badgeName.value.trim();

  // si el nombre esta vacio, muestra  una alerta de error
  if (nombre === '') {
    alert('Por favor escribe el nombre que aparecera en tu gafete VIP.');
    return;
  }

  // si hay nombre, mostrar el mensaje de exito
  successMsg.style.display = 'block';
});

// ETAPA 2: SOUNDBOARD

// botones del soundboard y elementos de la pantalla
const soundBtns       = document.querySelectorAll('.sound-btn');
const soundScreen     = document.getElementById('soundScreen');
const distortionRange = document.getElementById('distortionRange');
const distortionVal   = document.getElementById('distortionVal');

// evento click, se ejecuta cuando el usuario presiona un boton de sonido
soundBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {

    soundBtns.forEach(function (b) {
      b.classList.remove('active');
    });

    this.classList.add('active');

    const nombreEfecto = this.getAttribute('data-sound');
    soundScreen.textContent = 'Reproduciendo: ' + nombreEfecto;
    soundScreen.style.color = 'var(--rose)';
  });
});

// evento input, se ejecuta mientras el usuario mueve el slider
distortionRange.addEventListener('input', function () {
  // actualización del texto con el porcentaje actual
  distortionVal.textContent = this.value + '%';
});


// ETAPA 3: INVENTARIO

//barra de busqueda y elementos del inventario
const searchInput    = document.getElementById('searchInput');
const inventoryItems = document.querySelectorAll('.inv-item');
const noResults      = document.getElementById('noResults');

// evento input, se ejecuta mientras el usuario escribe en la busqueda
searchInput.addEventListener('input', function () {
  const busqueda = this.value.toLowerCase().trim();
  let visible    = 0;

  inventoryItems.forEach(function (item) {
    const nombre = item.getAttribute('data-name').toLowerCase();

    // si el nombre es lo que se busca, se muestra
    if (nombre.includes(busqueda)) {
      item.style.display = 'flex';
      visible++;
    } else {
      // si no coincide, se oculta
      item.style.display = 'none';
    }
  });

  if (visible === 0) {
    noResults.classList.remove('hidden');
  } else {
    noResults.classList.add('hidden');
  }
});

// evento click, se ejecuta cuando el usuario hace click en un elemento
inventoryItems.forEach(function (item) {
  item.addEventListener('click', function () {
    // Alternamos la clase "loaded" para marcar o desmarcar el elemento
    this.classList.toggle('loaded');
  });
});