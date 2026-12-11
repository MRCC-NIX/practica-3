// Clases POO principales de TUTORIZA

class Tutor {
    constructor(codigo, nombre, especialidad, modalidad, costoHora, calificacion, disponible) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.especialidad = especialidad;
        this.modalidad = modalidad;
        this.costoHora = costoHora;
        this.calificacion = calificacion;
        this.disponible = disponible;
    }

    verificarDisponibilidad() {
        return this.disponible;
    }

    obtenerEstadoTexto() {
        return this.disponible ? "Disponible" : "No disponible";
    }

    obtenerInformacion() {
        return {
            codigo: this.codigo,
            nombre: this.nombre,
            especialidad: this.especialidad,
            modalidad: this.modalidad,
            costoHora: this.costoHora,
            calificacion: this.calificacion,
            disponible: this.verificarDisponibilidad(),
            estadoTexto: this.obtenerEstadoTexto()
        };
    }
}

class Reserva {
    constructor(id, estudiante, correo, tutor, fecha, hora, modalidad, horas) {
        this.id = id;
        this.estudiante = estudiante;
        this.correo = correo;
        this.tutor = tutor;
        this.fecha = fecha;
        this.hora = hora;
        this.modalidad = modalidad;
        this.horas = horas;
        this.estado = "Pendiente";
        this.costoTotal = this.calcularCosto();
    }

    calcularCosto() {
        return this.tutor.costoHora * this.horas;
    }

    cambiarEstado(nuevoEstado) {
        this.estado = nuevoEstado;
    }
}

// Catálogo inicial de tutores (RF01: al menos 8 tutores en arreglo de objetos)
const tutores = [
    new Tutor("TUT-001", "Carlos Mendoza Rojas", "Programación Web", "Virtual", 45, 4.9, true),
    new Tutor("TUT-002", "Valeria Torrico Vargas", "Bases de Datos", "Presencial", 50, 4.8, true),
    new Tutor("TUT-003", "Andrés Paredes Claure", "Cálculo I", "Presencial", 40, 4.6, true),
    new Tutor("TUT-004", "Lucía Ferrufino Guzmán", "Estructuras de Datos", "Virtual", 55, 4.9, true),
    new Tutor("TUT-005", "Diego Salvatierra Quiroga", "Redes de Computadoras", "Presencial", 60, 4.7, false),
    new Tutor("TUT-006", "Sofía Arancibia Luján", "Programación Web", "Presencial", 42, 4.5, true),
    new Tutor("TUT-007", "Mateo Zambrana Siles", "Física General", "Virtual", 35, 4.4, true),
    new Tutor("TUT-008", "Camila Morales Justiniano", "Bases de Datos", "Virtual", 48, 4.8, true),
    new Tutor("TUT-009", "Javier Céspedes Romero", "Cálculo I", "Virtual", 38, 4.3, false),
    new Tutor("TUT-010", "Elena Villarroel Paz", "Estadística I", "Presencial", 46, 4.7, true)
];

const reservas = [];
let contadorReservaId = 1;
let codigoTutorSeleccionado = "";
let codigoTutorModal = "";

// Referencias al DOM para la busqueda y los filtros
const buscador = document.getElementById("buscador");
const filtroEspecialidad = document.getElementById("filtroEspecialidad");
const filtroModalidad = document.getElementById("filtroModalidad");
const filtroCosto = document.getElementById("filtroCosto");
const filtroDisponible = document.getElementById("filtroDisponible");
const btnLimpiarFiltros = document.getElementById("btnLimpiarFiltros");

// Referencias al DOM para catálogo, perfil y ventana modal
const listaTutores = document.getElementById("listaTutores");
const contadorTutores = document.getElementById("contadorTutores");
const mensajeSinTutores = document.getElementById("mensajeSinTutores");
const perfilContenido = document.getElementById("perfilContenido");
const selectTutor = document.getElementById("selectTutor");
const modalidadTutoria = document.getElementById("modalidadTutoria");

const modalPerfil = document.getElementById("modalPerfil");
const modalCuerpo = document.getElementById("modalCuerpo");
const btnCerrarModal = document.getElementById("btnCerrarModal");
const btnCerrarModalSec = document.getElementById("btnCerrarModalSec");
const btnElegirDesdeModal = document.getElementById("btnElegirDesdeModal");

function buscarTutorPorCodigo(codigo) {
    for (let i = 0; i < tutores.length; i++) {
        if (tutores[i].codigo === codigo) {
            return tutores[i];
        }
    }
    return null;
}

function cargarOpcionesSelectTutor() {
    selectTutor.innerHTML = '<option value="">-- Selecciona un tutor --</option>';

    for (let i = 0; i < tutores.length; i++) {
        const tutor = tutores[i];
        const opcion = document.createElement("option");
        opcion.value = tutor.codigo;
        opcion.textContent =
            tutor.nombre + " - " + tutor.especialidad + " (" + tutor.obtenerEstadoTexto() + ")";
        selectTutor.appendChild(opcion);
    }
}

function cargarOpcionesEspecialidad() {
    const especialidades = [];

    for (let i = 0; i < tutores.length; i++) {
        const esp = tutores[i].especialidad;
        if (!especialidades.includes(esp)) {
            especialidades.push(esp);
        }
    }

    for (let j = 0; j < especialidades.length; j++) {
        const opcionEsp = document.createElement("option");
        opcionEsp.value = especialidades[j];
        opcionEsp.textContent = especialidades[j];
        filtroEspecialidad.appendChild(opcionEsp);
    }
}

function construirDetallePerfilHTML(tutor) {
    const info = tutor.obtenerInformacion();
    const claseBadge = info.disponible ? "badge-disponible" : "badge-no-disponible";

    return (
        '<div class="tarjeta-top">' +
            '<span class="codigo-tutor">' + info.codigo + '</span>' +
            '<span class="badge ' + claseBadge + '">' + info.estadoTexto + '</span>' +
        '</div>' +
        '<ul class="perfil-lista">' +
            '<li><span>Nombre:</span><strong>' + info.nombre + '</strong></li>' +
            '<li><span>Especialidad:</span><strong>' + info.especialidad + '</strong></li>' +
            '<li><span>Modalidad:</span><strong>' + info.modalidad + '</strong></li>' +
            '<li><span>Costo por hora:</span><strong>Bs ' + info.costoHora + '</strong></li>' +
            '<li><span>Calificación:</span><strong>' + info.calificacion.toFixed(1) + ' / 5.0</strong></li>' +
            '<li><span>Disponibilidad:</span><strong>' + info.estadoTexto + '</strong></li>' +
        '</ul>'
    );
}

function mostrarPerfilSeleccionado(tutor) {
    if (!tutor) {
        perfilContenido.innerHTML =
            '<p class="texto-suave">Selecciona un tutor del catálogo para consultar sus datos completos aquí, o haz doble clic en una tarjeta para abrir la vista en ventana.</p>';
        return;
    }

    perfilContenido.innerHTML = construirDetallePerfilHTML(tutor);
}

function actualizarSeleccionVisualTarjetas() {
    const tarjetas = listaTutores.querySelectorAll(".tarjeta-tutor");
    for (let i = 0; i < tarjetas.length; i++) {
        const tarjeta = tarjetas[i];
        if (tarjeta.dataset.codigo === codigoTutorSeleccionado) {
            tarjeta.classList.add("tarjeta-seleccionada");
        } else {
            tarjeta.classList.remove("tarjeta-seleccionada");
        }
    }
}

function seleccionarTutor(codigo) {
    const tutor = buscarTutorPorCodigo(codigo);
    if (!tutor) {
        return;
    }

    codigoTutorSeleccionado = tutor.codigo;
    mostrarPerfilSeleccionado(tutor);
    selectTutor.value = tutor.codigo;
    modalidadTutoria.value = tutor.modalidad;
    actualizarSeleccionVisualTarjetas();
}

function abrirModalPerfil(codigo) {
    const tutor = buscarTutorPorCodigo(codigo);
    if (!tutor) {
        return;
    }

    codigoTutorModal = tutor.codigo;
    modalCuerpo.innerHTML = construirDetallePerfilHTML(tutor);
    btnElegirDesdeModal.disabled = !tutor.verificarDisponibilidad();
    modalPerfil.classList.remove("oculto");
}

function cerrarModalPerfil() {
    modalPerfil.classList.add("oculto");
    codigoTutorModal = "";
}

function renderizarTutores(lista) {
    listaTutores.innerHTML = "";
    contadorTutores.textContent =
        lista.length + (lista.length === 1 ? " tutor encontrado" : " tutores encontrados");

    if (lista.length === 0) {
        mensajeSinTutores.classList.remove("oculto");
        return;
    }

    mensajeSinTutores.classList.add("oculto");

    for (let i = 0; i < lista.length; i++) {
        const tutor = lista[i];
        const info = tutor.obtenerInformacion();
        const claseBadge = info.disponible ? "badge-disponible" : "badge-no-disponible";

        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta-tutor";
        tarjeta.dataset.codigo = info.codigo;

        if (info.codigo === codigoTutorSeleccionado) {
            tarjeta.classList.add("tarjeta-seleccionada");
        }

        tarjeta.innerHTML =
            '<div>' +
                '<div class="tarjeta-top">' +
                    '<span class="codigo-tutor">' + info.codigo + '</span>' +
                    '<span class="badge ' + claseBadge + '">' + info.estadoTexto + '</span>' +
                '</div>' +
                '<h3>' + info.nombre + '</h3>' +
                '<p class="especialidad-tutor">' + info.especialidad + '</p>' +
            '</div>' +
            '<div class="datos-tarjeta">' +
                '<span>Modalidad: <strong>' + info.modalidad + '</strong></span>' +
                '<span>Costo por hora: <strong>Bs ' + info.costoHora + '</strong></span>' +
                '<span>Calificación: <strong>' + info.calificacion.toFixed(1) + ' / 5.0</strong></span>' +
            '</div>' +
            '<div class="acciones-tarjeta">' +
                '<button type="button" class="btn btn-primario btn-seleccionar">Seleccionar</button>' +
                '<button type="button" class="btn btn-secundario btn-ver-perfil">Ver perfil</button>' +
            '</div>';

        // Eventos mouseover y mouseout para resaltar tarjetas
        tarjeta.addEventListener("mouseover", function () {
            tarjeta.classList.add("tarjeta-resaltada");
        });

        tarjeta.addEventListener("mouseout", function () {
            tarjeta.classList.remove("tarjeta-resaltada");
        });

        // Evento click para seleccionar tutor
        tarjeta.addEventListener("click", function () {
            seleccionarTutor(info.codigo);
        });

        // Evento dblclick para abrir el perfil completo en ventana modal
        tarjeta.addEventListener("dblclick", function () {
            abrirModalPerfil(info.codigo);
        });

        const btnSeleccionar = tarjeta.querySelector(".btn-seleccionar");
        btnSeleccionar.addEventListener("click", function (evento) {
            evento.stopPropagation();
            seleccionarTutor(info.codigo);
        });

        const btnVerPerfil = tarjeta.querySelector(".btn-ver-perfil");
        btnVerPerfil.addEventListener("click", function (evento) {
            evento.stopPropagation();
            abrirModalPerfil(info.codigo);
        });

        listaTutores.appendChild(tarjeta);
    }
}

// Eventos de cierre y selección desde el modal de perfil
btnCerrarModal.addEventListener("click", function () {
    cerrarModalPerfil();
});

btnCerrarModalSec.addEventListener("click", function () {
    cerrarModalPerfil();
});

modalPerfil.addEventListener("click", function (evento) {
    if (evento.target === modalPerfil) {
        cerrarModalPerfil();
    }
});

btnElegirDesdeModal.addEventListener("click", function () {
    if (codigoTutorModal !== "") {
        seleccionarTutor(codigoTutorModal);
        cerrarModalPerfil();
    }
});

// en esta parte aplicamos la busqueda dinamica y los filtros combinados
function aplicarFiltros() {
    const texto = buscador.value.trim().toLowerCase();
    const especialidad = filtroEspecialidad.value;
    const modalidad = filtroModalidad.value;
    const costoMaximo = filtroCosto.value.trim();
    const soloDisponibles = filtroDisponible.checked;

    const resultado = [];

    for (let i = 0; i < tutores.length; i++) {
        const tutor = tutores[i];
        const coincideTexto =
            texto === "" ||
            tutor.nombre.toLowerCase().includes(texto) ||
            tutor.especialidad.toLowerCase().includes(texto);

        const coincideEspecialidad =
            especialidad === "" || tutor.especialidad === especialidad;

        const coincideModalidad =
            modalidad === "" || tutor.modalidad === modalidad;

        const coincideDisponible =
            !soloDisponibles || tutor.verificarDisponibilidad();

        const coincideCosto =
            costoMaximo === "" || tutor.costoHora <= Number(costoMaximo);

        if (
            coincideTexto &&
            coincideEspecialidad &&
            coincideModalidad &&
            coincideDisponible &&
            coincideCosto
        ) {
            resultado.push(tutor);
        }
    }

    renderizarTutores(resultado);
}

// Eventos de la busqueda y los filtros
buscador.addEventListener("keyup", function () {
    aplicarFiltros();
});

buscador.addEventListener("input", function () {
    aplicarFiltros();
});

filtroEspecialidad.addEventListener("change", function () {
    aplicarFiltros();
});

filtroModalidad.addEventListener("change", function () {
    aplicarFiltros();
});

filtroDisponible.addEventListener("change", function () {
    aplicarFiltros();
});

filtroCosto.addEventListener("change", function () {
    aplicarFiltros();
});

filtroCosto.addEventListener("input", function () {
    aplicarFiltros();
});

btnLimpiarFiltros.addEventListener("click", function () {
    buscador.value = "";
    filtroEspecialidad.value = "";
    filtroModalidad.value = "";
    filtroCosto.value = "";
    filtroDisponible.checked = false;
    aplicarFiltros();
});

// Atajos de teclado: Escape cierra el perfil o limpia la busqueda, "/" enfoca el buscador
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        if (!modalPerfil.classList.contains("oculto")) {
            cerrarModalPerfil();
        } else if (document.activeElement === buscador) {
            buscador.value = "";
            aplicarFiltros();
        }
    }

    if (event.key === "/") {
        const etiquetaActiva = document.activeElement.tagName;
        if (etiquetaActiva !== "INPUT" && etiquetaActiva !== "SELECT" && etiquetaActiva !== "TEXTAREA") {
            event.preventDefault();
            buscador.focus();
        }
    }
});

// Inicialización del catálogo base
cargarOpcionesSelectTutor();
cargarOpcionesEspecialidad();
aplicarFiltros();
