document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formulario-contacto");
    const mensajeDiv = document.getElementById("mensaje-confirmacion");
    const contadorCaracteres = document.getElementById("contador-caracteres");
    const mensajeTextarea = document.getElementById("mensaje");
    const progresoBar = document.getElementById("progreso-formulario");
    const submitBtn = formulario.querySelector('button[type="submit"]');
    const spinner = submitBtn.querySelector('.spinner-border');

    // Contador de caracteres para el mensaje formulario
    mensajeTextarea.addEventListener('input', function() {
        const caracteresActuales = this.value.length;
        contadorCaracteres.textContent = caracteresActuales;
        
        if (caracteresActuales > 800) {
            contadorCaracteres.style.color = '#ff6b6b';
        } else if (caracteresActuales > 500) {
            contadorCaracteres.style.color = '#ffd93d';
        } else {
            contadorCaracteres.style.color = '#6bcf7f';
        }
    });

    // Progreso del formulario
    function actualizarProgreso() {
        const campos = formulario.querySelectorAll('input[required], select[required], textarea[required]');
        let camposCompletos = 0;

        campos.forEach(campo => {
            if (campo.type === 'checkbox') {
                if (campo.checked) camposCompletos++;
            } else if (campo.value.trim() !== '') {
                camposCompletos++;
            }
        });

        const progreso = (camposCompletos / campos.length) * 100;
        progresoBar.style.width = progreso + '%';
    }

    // Escuchar cambios en todos los campos requeridos
    const camposRequeridos = formulario.querySelectorAll('input[required], select[required], textarea[required]');
    camposRequeridos.forEach(campo => {
        campo.addEventListener('input', actualizarProgreso);
        campo.addEventListener('change', actualizarProgreso);
    });

    // Bootstrap Comprobar 
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();

        if (formulario.checkValidity()) {
            // Mostrar spinner
            spinner.classList.remove('d-none');
            submitBtn.disabled = true;

            // Simular envío
            setTimeout(() => {
                // Ocultar spinner
                spinner.classList.add('d-none');
                submitBtn.disabled = false;

                // Mostrar mensaje de éxito
                mensajeDiv.innerHTML = `
                    <div class="alert alert-success alert-dismissible fade show" role="alert">
                        <i class="fas fa-check-circle me-2"></i>
                        <strong>¡Mensaje enviado exitosamente!</strong> 
                        Gracias por contactarnos. Te responderemos pronto.
                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                    </div>
                `;

                // Limpiar formulario
                formulario.reset();
                actualizarProgreso();
                contadorCaracteres.textContent = '0';
                contadorCaracteres.style.color = '#6bcf7f';

                // Scroll al mensaje
                mensajeDiv.scrollIntoView({ behavior: 'smooth' });
            }, 2000);
        }

        formulario.classList.add('was-validated');
    });

    // Limpiar validación al resetear
    formulario.addEventListener('reset', function() {
        this.classList.remove('was-validated');
        actualizarProgreso();
        contadorCaracteres.textContent = '0';
        contadorCaracteres.style.color = '#6bcf7f';
    });

    // Inicializar tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Progreso inicial
    actualizarProgreso();
});

function abrirModal(seccion) {
  const modal = document.getElementById("modal");
  const modalTexto = document.getElementById("modal-texto");
  const modalImagen = document.getElementById("modal-imagen");

  let contenido = "";
  let imagen = "";



  switch(seccion) {
    case 'mapas':
  contenido = `
  <div class="contenido-izquierda">
    <h3>🗺️ Mapas de Hallownest</h3><br>
    <p><strong>Hollow Knight</strong> es un juego de exploración que premia la curiosidad. No hay marcadores de misión ni flechas que te guíen: debes construir tu propio camino.</p>
    
    <p>Los mapas se desbloquean parcialmente cuando encuentras a <strong>Cornifer</strong>, el simpático cartógrafo que canta mientras trabaja. Luego puedes mejorar ese mapa comprando la pluma en la tienda de <strong>Iselda</strong>.</p>
    <br>
    <h3>🎮 Estilo Metroidvania:</h3><br>
    <ul>
      <li>Exploración no lineal.</li>
      <li>Habilidades como el doble salto o el dash desbloquean nuevos caminos 🌀.</li>
      <li>Tu progreso depende de observar, recordar y atreverte a volver sobre tus pasos 🧠.</li>
    </ul>
    
    <h3>🌍 Zonas destacadas de Hallownest:</h3><br>
    <ul>
      <li><strong>Greenpath:</strong> vegetación salvaje, agua ácida y enemigos que explotan 🍃.</li>
      <li><strong>Deepnest:</strong> un laberinto oscuro, con criaturas que se arrastran 🕷️.</li>
      <li><strong>City of Tears:</strong> una ciudad antigua que llora eternamente 🌧️.</li>
      <li><strong>Crystal Peak:</strong> cristales rosados, plataformas traicioneras y rayos láser 💎⚡.</li>
      <li><strong>Queen's Gardens:</strong> naturaleza salvaje y guardianes sigilosos 🌸.</li>
      <li><strong>Kingdom's Edge:</strong> borde del reino, lleno de cenizas y desafíos 🏔️.</li>
    </ul>
<br>
    <h3>📌 Tipos de mapas:</h3><br>
    <ul>
      <li><strong>Mapas regionales:</strong> se obtienen de Cornifer en cada área 🗺️.</li>
      <li><strong>Mapa completo:</strong> se va armando explorando bancos y salas visitadas 🪑.</li>
      <li><strong>Mapa de sueños:</strong> revela zonas oníricas e interiores escondidos 🌙.</li>
    </ul>
<br>
    <h3>🔍 Al explorar puedes encontrar:</h3><br>
    <ul>
      <li>Fragmentos de máscara ❤️ y recipiente de alma ✨ para mejorar tu resistencia.</li>
      <li>Amuletos con efectos únicos como doble curación o detección de enemigos 🔮.</li>
      <li>Jefes opcionales que dan acceso a finales secretos 🕵️‍♂️.</li>
      <li>NPCs que completan la historia y te ofrecen misiones escondidas 📖.</li>
    </ul>
<br>
    <p><strong>🧭 Recomendación:</strong> compra marcadores en la tienda de Iselda para señalar en tu mapa lugares importantes: bancos, capullos de larvas, entradas bloqueadas o zonas aún sin explorar.</p>
<br>
    <p>💡 <em>Explorar Hallownest es como armar un rompecabezas gigante:</em> cada rincón está conectado, y regresar a zonas antiguas con nuevas habilidades revela secretos escondidos. ¡Atrévete a perderte! 🌌</p>
    
    <div class="info-img">
      <img src="./img/Mapa.jpg" alt="Mapa de Hallownest">
    </div>
    </div>
  `;
  modalImagen.style.display = "none";
  break;
  }

 modalTexto.innerHTML = contenido;
  modalImagen.src = imagen;
  modal.style.display = "block";
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}
  function toggleOverlay() {
    const overlay = document.getElementById('jefesOverlay');
    overlay.classList.toggle('d-none');
  }
  function toggleOverlay2() {
    const overlay = document.getElementById('personajesOverlay');
    overlay.classList.toggle('d-none');
  }