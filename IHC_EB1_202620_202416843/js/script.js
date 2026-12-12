document.addEventListener("DOMContentLoaded", () => {
  // =========================================================
  // 1. BARRA DE NAVEGACIÓN GIRATORIA SIN FLECHAS
  // =========================================================
  const barraGiro = document.getElementById("barraGiro");
  const opcionesGiro = Array.from(document.querySelectorAll(".opcion-giro"));
  const vistas = document.querySelectorAll(".vista");

  let indiceActual = 0;
  let inicioX = 0;
  let arrastrando = false;

  function cambiarVista(nuevoIndice) {
    if (nuevoIndice < 0) nuevoIndice = opcionesGiro.length - 1;
    if (nuevoIndice >= opcionesGiro.length) nuevoIndice = 0;

    indiceActual = nuevoIndice;

    // Mostrar solo la opción activa en la barra de giro
    opcionesGiro.forEach((opcion, idx) => {
      opcion.classList.toggle("activa", idx === indiceActual);
    });

    // Cambiar vista principal
    const vistaObjetivo = opcionesGiro[indiceActual].dataset.vista;
    vistas.forEach((vista) => {
      vista.classList.toggle("activa", vista.id === `vista-${vistaObjetivo}`);
    });

    hablar(`Sección ${opcionesGiro[indiceActual].textContent}`);
  }

  // Mover con rueda del ratón sobre la barra
  barraGiro.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (e.deltaY > 0 || e.deltaX > 0) {
      cambiarVista(indiceActual + 1);
    } else {
      cambiarVista(indiceActual - 1);
    }
  });

  // Mover arrastrando con el ratón (drag)
  barraGiro.addEventListener("mousedown", (e) => {
    arrastrando = true;
    inicioX = e.clientX;
  });

  window.addEventListener("mouseup", (e) => {
    if (!arrastrando) return;
    arrastrando = false;
    const diferencia = e.clientX - inicioX;
    if (Math.abs(diferencia) > 25) {
      if (diferencia < 0) cambiarVista(indiceActual + 1);
      else cambiarVista(indiceActual - 1);
    } else {
      cambiarVista(indiceActual + 1);
    }
  });

  // Mover deslizando en pantalla táctil (touch)
  barraGiro.addEventListener("touchstart", (e) => {
    inicioX = e.touches[0].clientX;
  }, { passive: true });

  barraGiro.addEventListener("touchend", (e) => {
    const finX = e.changedTouches[0].clientX;
    const diferencia = finX - inicioX;
    if (Math.abs(diferencia) > 25) {
      if (diferencia < 0) cambiarVista(indiceActual + 1);
      else cambiarVista(indiceActual - 1);
    } else {
      cambiarVista(indiceActual + 1);
    }
  });

  // Mover con flechas del teclado cuando la barra tiene foco
  barraGiro.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      cambiarVista(indiceActual + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      cambiarVista(indiceActual - 1);
    }
  });

  // =========================================================
  // 2. BOTÓN INGRESAR AL FORMULARIO (DESDE INICIO)
  // =========================================================
  const btnIngresarFormulario = document.getElementById("btnIngresarFormulario");
  btnIngresarFormulario.addEventListener("click", () => {
    cambiarVista(1); // Pasa a Formulario
  });

  // =========================================================
  // 3. BUSCAR HORARIO (SÍ / NO) EN INICIO
  // =========================================================
  const btnHorariosSi = document.getElementById("btnHorariosSi");
  const btnHorariosNo = document.getElementById("btnHorariosNo");
  const contenedorListaHorarios = document.getElementById("contenedorListaHorarios");
  const mensajeEstadoHorarios = document.getElementById("mensajeEstadoHorarios");

  btnHorariosSi.addEventListener("click", () => {
    btnHorariosSi.classList.add("seleccionado");
    btnHorariosNo.classList.remove("seleccionado");
    contenedorListaHorarios.classList.remove("oculto");
    mensajeEstadoHorarios.textContent = "Lista de horarios activa.";
    hablar("Lista de horarios activa.");
  });

  btnHorariosNo.addEventListener("click", () => {
    btnHorariosNo.classList.add("seleccionado");
    btnHorariosSi.classList.remove("seleccionado");
    contenedorListaHorarios.classList.add("oculto");
    mensajeEstadoHorarios.textContent = "Búsqueda de horarios desactivada.";
    hablar("Búsqueda de horarios desactivada.");
  });

  // =========================================================
  // 4. LISTA DE HORARIOS Y BOTÓN RECORDAR HORARIO (INICIO)
  // =========================================================
  const itemsHorario = document.querySelectorAll(".item-horario");
  const btnRecordarHorario = document.getElementById("btnRecordarHorario");
  const mensajeRecordatorio = document.getElementById("mensajeRecordatorio");
  let horarioSeleccionado = itemsHorario[0].dataset.horario;

  itemsHorario.forEach((item) => {
    item.addEventListener("click", () => {
      itemsHorario.forEach((el) => el.classList.remove("elegido"));
      item.classList.add("elegido");
      horarioSeleccionado = item.dataset.horario;
      hablar(`Horario seleccionado: ${horarioSeleccionado}`);
    });
  });

  btnRecordarHorario.addEventListener("click", () => {
    const texto = `Recordatorio activado para: ${horarioSeleccionado}`;
    mensajeRecordatorio.textContent = texto;
    hablar(texto);
  });

  // =========================================================
  // 5. FORMULARIO (VISTA 2): ENVÍO Y ACTUALIZACIÓN DE LISTA
  // =========================================================
  const formParticipacion = document.getElementById("formParticipacion");
  const inputNombre = document.getElementById("inputNombre");
  const inputApellido = document.getElementById("inputApellido");
  const inputDni = document.getElementById("inputDni");
  const inputSugerencia = document.getElementById("inputSugerencia");
  const mensajeFormulario = document.getElementById("mensajeFormulario");
  const listaParticipantes = document.getElementById("listaParticipantes");

  const btnNuevoCuestionarioSi = document.getElementById("btnNuevoCuestionarioSi");
  const btnNuevoCuestionarioNo = document.getElementById("btnNuevoCuestionarioNo");
  const mensajeNuevoCuestionario = document.getElementById("mensajeNuevoCuestionario");

  formParticipacion.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = inputNombre.value.trim();
    const apellido = inputApellido.value.trim();
    const dni = inputDni.value.trim();

    if (!nombre || !apellido || !dni) return;

    const nombreCompleto = `${nombre} ${apellido}`;
    const claveNormalizada = nombreCompleto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    // Buscar si el participante ya existe en Lista de Participación
    const existente = Array.from(listaParticipantes.querySelectorAll(".item-participante")).find(
      (item) => item.dataset.nombre === claveNormalizada
    );

    if (existente) {
      const contador = existente.querySelector(".cantidad-participacion");
      contador.textContent = parseInt(contador.textContent, 10) + 1;
    } else {
      const nuevoLi = document.createElement("li");
      nuevoLi.className = "item-participante";
      nuevoLi.dataset.nombre = claveNormalizada;
      nuevoLi.innerHTML = `
        <span class="nombre-participante">${nombreCompleto}</span>
        <span class="cantidad-participacion">1</span>
      `;
      listaParticipantes.appendChild(nuevoLi);
    }

    const textoConfirmacion = `Participación registrada para ${nombreCompleto}.`;
    mensajeFormulario.textContent = textoConfirmacion;
    hablar(textoConfirmacion);
  });

  // Pregunta ¿Realizar de nuevo el cuestionario? (Sí / No)
  btnNuevoCuestionarioSi.addEventListener("click", () => {
    btnNuevoCuestionarioSi.classList.add("seleccionado");
    btnNuevoCuestionarioNo.classList.remove("seleccionado");
    formParticipacion.reset();
    mensajeFormulario.textContent = "";
    mensajeNuevoCuestionario.textContent = "Formulario limpio para realizar de nuevo.";
    inputNombre.focus();
    hablar("Formulario listo para realizar de nuevo.");
  });

  btnNuevoCuestionarioNo.addEventListener("click", () => {
    btnNuevoCuestionarioNo.classList.add("seleccionado");
    btnNuevoCuestionarioSi.classList.remove("seleccionado");
    mensajeNuevoCuestionario.textContent = "Cuestionario finalizado.";
    hablar("Cuestionario finalizado.");
  });

  // =========================================================
  // 6. LISTA DE PARTICIPACIÓN: ¿HACER DE NUEVO EL FORMULARIO?
  // =========================================================
  const btnRehacerSi = document.getElementById("btnRehacerSi");
  const btnRehacerNo = document.getElementById("btnRehacerNo");
  const mensajeRehacer = document.getElementById("mensajeRehacer");

  btnRehacerSi.addEventListener("click", () => {
    btnRehacerSi.classList.add("seleccionado");
    btnRehacerNo.classList.remove("seleccionado");
    mensajeRehacer.textContent = "Abriendo formulario...";
    hablar("Abriendo formulario para realizarlo de nuevo.");
    cambiarVista(1);
  });

  btnRehacerNo.addEventListener("click", () => {
    btnRehacerNo.classList.add("seleccionado");
    btnRehacerSi.classList.remove("seleccionado");
    mensajeRehacer.textContent = "Has decidido mantener tu participación actual.";
    hablar("Has decidido mantener tu participación actual.");
  });

  // =========================================================
  // 7. MODO VOZ Y MODO VISTA (SINCRONIZADOS EN TODAS LAS VISTAS)
  // =========================================================
  const botonesVoz = document.querySelectorAll(".btn-voz");
  const botonesVista = document.querySelectorAll(".btn-vista");

  let modoVozActivo = false;
  let estadoVista = 0; // 0: Normal, 1: Letra Grande, 2: Alto Contraste

  function hablar(texto) {
    if (!modoVozActivo || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const mensaje = new SpeechSynthesisUtterance(texto);
    mensaje.lang = "es-ES";
    window.speechSynthesis.speak(mensaje);
  }

  botonesVoz.forEach((btn) => {
    btn.addEventListener("click", () => {
      modoVozActivo = !modoVozActivo;
      const etiqueta = modoVozActivo ? "Modo Voz: Activado" : "Modo Voz: Desactivado";
      botonesVoz.forEach((b) => (b.textContent = etiqueta));

      if (modoVozActivo) {
        hablar("Modo voz activado. Asistencia auditiva habilitada.");
      } else if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    });
  });

  botonesVista.forEach((btn) => {
    btn.addEventListener("click", () => {
      estadoVista = (estadoVista + 1) % 3;
      document.body.classList.remove("modo-vista-grande", "modo-vista-alto-contraste");

      let etiqueta = "Modo Vista: Normal";
      let mensajeVoz = "Modo vista normal";

      if (estadoVista === 1) {
        document.body.classList.add("modo-vista-grande");
        etiqueta = "Modo Vista: Letra Grande";
        mensajeVoz = "Modo vista letra grande activado";
      } else if (estadoVista === 2) {
        document.body.classList.add("modo-vista-grande", "modo-vista-alto-contraste");
        etiqueta = "Modo Vista: Alto Contraste";
        mensajeVoz = "Modo vista alto contraste activado";
      }

      botonesVista.forEach((b) => (b.textContent = etiqueta));
      hablar(mensajeVoz);
    });
  });
});