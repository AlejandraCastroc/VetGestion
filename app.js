// ====================================
// UTILIDADES
// ====================================

// Atajo para buscar un elemento por su id
const $ = id => document.getElementById(id);

// Evitar insertar directamente texto HTML ingresado por el usuario
function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, function(caracter) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[caracter];
    });
}

// Convertir una fecha a formato YYYY-MM-DD (hora local)
function formatoISO(fecha) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return `${anio}-${mes}-${dia}`;
}

function sumarDias(fecha, dias) {
    const nueva = new Date(fecha);
    nueva.setDate(nueva.getDate() + dias);
    return nueva;
}

function fechaActual() {
    return formatoISO(new Date());
}

// YYYY-MM-DD -> DD/MM/YYYY
function fechaCorta(texto) {
    return texto ? texto.split("-").reverse().join("/") : "No registrada";
}

// Leer y guardar en el navegador (localStorage)
function leer(clave, valorInicial) {
    return JSON.parse(localStorage.getItem(clave)) || valorInicial;
}

function guardar(clave, valor) {
    localStorage.setItem(clave, JSON.stringify(valor));
}

function mostrar(id) { $(id).classList.remove("d-none"); }
function ocultar(id) { $(id).classList.add("d-none"); }

// ====================================
// DATOS DE EJEMPLO
// ====================================

const enDias = dias => formatoISO(sumarDias(new Date(), dias));

let mascotas = leer("mascotas", [
    { id: 1, nombre: "Luna", especie: "Canina", raza: "Labrador", edad: 4, sexo: "Hembra", peso: 24, propietario: "Ana García", telefono: "300 123 4567", correo: "ana@ejemplo.com" },
    { id: 2, nombre: "Max", especie: "Canina", raza: "Beagle", edad: 3, sexo: "Macho", peso: 12, propietario: "Carlos Ruiz", telefono: "301 234 5678", correo: "carlos@ejemplo.com" },
    { id: 3, nombre: "Milo", especie: "Felina", raza: "Común europeo", edad: 2, sexo: "Macho", peso: 4.5, propietario: "Laura Díaz", telefono: "302 345 6789", correo: "laura@ejemplo.com" },
    { id: 4, nombre: "Toby", especie: "Canina", raza: "Criollo", edad: 6, sexo: "Macho", peso: 18, propietario: "Pedro Gómez", telefono: "310 456 7890", correo: "" },
    { id: 5, nombre: "Nala", especie: "Felina", raza: "Siamés", edad: 1, sexo: "Hembra", peso: 3.2, propietario: "Marta Rojas", telefono: "311 567 8901", correo: "" }
]);

function citaEjemplo(id, mascotaId, mascotaNombre, dias, hora, motivo) {
    return { id, mascotaId, mascotaNombre, fecha: enDias(dias), hora, motivo, observaciones: "", estado: "Pendiente" };
}

let citas = leer("citas", [
    citaEjemplo(1, 1, "Luna", 0, "09:00", "Consulta general"),
    citaEjemplo(2, 2, "Max", 0, "10:00", "Vacunación"),
    citaEjemplo(3, 3, "Milo", 0, "11:30", "Control médico"),
    citaEjemplo(4, 4, "Toby", 1, "10:00", "Desparasitación"),
    citaEjemplo(5, 5, "Nala", 2, "12:00", "Consulta general")
]);

let registrosClinicos = leer("registrosClinicos", {
    1: {
        historial: [{ fecha: enDias(-30), motivo: "Revisión general", observaciones: "Buen estado general. Control periódico.", profesional: "Dra. López" }],
        vacunas: [{ nombre: "Antirrábica", fecha: enDias(-360), proxima: enDias(5) }],
        desparasitacion: [{ producto: "Antiparasitario oral", fecha: enDias(-60), proxima: enDias(30) }]
    },
    2: {
        historial: [],
        vacunas: [{ nombre: "Múltiple canina", fecha: enDias(-362), proxima: enDias(3) }],
        desparasitacion: []
    }
});

let inventario = leer("inventario", [
    { id: 1, nombre: "Vacuna antirrábica", categoria: "Vacunas", stock: 5, minimo: 10, vencimiento: enDias(200) },
    { id: 2, nombre: "Antiparasitario oral", categoria: "Medicamentos", stock: 3, minimo: 8, vencimiento: enDias(150) },
    { id: 3, nombre: "Jeringas de 5 ml", categoria: "Material clínico", stock: 12, minimo: 20, vencimiento: "" },
    { id: 4, nombre: "Suero fisiológico", categoria: "Medicamentos", stock: 4, minimo: 6, vencimiento: enDias(90) },
    { id: 5, nombre: "Vacuna múltiple canina", categoria: "Vacunas", stock: 15, minimo: 10, vencimiento: enDias(20) },
    { id: 6, nombre: "Concentrado gastrointestinal", categoria: "Alimentos", stock: 9, minimo: 4, vencimiento: enDias(300) }
]);

guardar("mascotas", mascotas);
guardar("citas", citas);
guardar("registrosClinicos", registrosClinicos);
guardar("inventario", inventario);

// ====================================
// NAVEGACIÓN E INICIO DE SESIÓN
// ====================================

const botonesMenu = document.querySelectorAll(".sidebar [data-vista]");

const titulos = {
    inicio: "Panel principal",
    citas: "Citas",
    mascotas: "Mascotas",
    ficha: "Ficha de la mascota",
    inventario: "Inventario"
};

function irA(vista) {
    document.querySelectorAll(".vista").forEach(v => v.classList.add("d-none"));
    mostrar(vista);

    // La ficha pertenece a la sección Mascotas
    const activa = vista === "ficha" ? "mascotas" : vista;
    botonesMenu.forEach(b => b.classList.toggle("active", b.dataset.vista === activa));

    $("tituloPagina").textContent = titulos[vista];
    window.scrollTo(0, 0);

    if (vista === "inicio") mostrarPanel();
}

botonesMenu.forEach(function(boton) {
    boton.addEventListener("click", () => irA(boton.dataset.vista));
});

$("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    // Credenciales de demostración
    if ($("usuario").value === "admin" && $("contrasena").value === "1234") {
        ocultar("login");
        mostrar("aplicacion");
        irA("inicio");
    } else {
        alert("Usuario o contraseña incorrectos.");
    }
});

$("cerrarSesion").addEventListener("click", function() {
    ocultar("aplicacion");
    mostrar("login");
    $("loginForm").reset();
});

// Botones que llevan a la ficha o a otra sección, desde cualquier pantalla
document.addEventListener("click", function(event) {
    const ficha = event.target.closest("[data-ficha]");
    if (ficha) abrirFicha(Number(ficha.dataset.ficha));

    const destino = event.target.closest("[data-ir]");
    if (destino) irA(destino.dataset.ir);
});

// ====================================
// PANEL PRINCIPAL
// ====================================

function mostrarPanel() {
    const hoy = fechaActual();
    const limite = enDias(7);

    $("fechaHoy").textContent = new Date().toLocaleDateString("es-CO", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
    });

    const deHoy = citas.filter(c => c.fecha === hoy && c.estado !== "Cancelada");
    $("panelCitasHoy").textContent = deHoy.length;
    $("panelPendientes").textContent =
        deHoy.filter(c => c.estado === "Pendiente").length + " pendientes de atención";

    const vacunas = Object.values(registrosClinicos)
        .flatMap(r => r.vacunas)
        .filter(v => v.proxima >= hoy && v.proxima <= limite);
    $("panelVacunas").textContent = vacunas.length;

    $("panelStockBajo").textContent = inventario.filter(p => p.stock < p.minimo).length;

    const proximas = ordenarCitas(
        citas.filter(c => c.fecha >= hoy && c.estado === "Pendiente")
    ).slice(0, 5);

    $("tablaProximas").innerHTML = proximas.map(function(cita) {
        const mascota = mascotas.find(m => m.id === cita.mascotaId);
        const dia = cita.fecha === hoy ? "Hoy" : fechaCorta(cita.fecha);

        return `
            <tr>
                <td>${dia} ${escaparHTML(cita.hora)}</td>
                <td>${escaparHTML(cita.mascotaNombre)} · ${escaparHTML(mascota ? mascota.propietario : "")}</td>
                <td>${escaparHTML(cita.motivo)}</td>
                <td><button class="btn-ficha" data-ficha="${cita.mascotaId}">Ver ficha</button></td>
            </tr>`;
    }).join("") || '<tr><td colspan="4">No hay citas pendientes.</td></tr>';
}

$("accesoCita").addEventListener("click", function() {
    irA("citas");
    abrirFormularioCita();
});

$("accesoMascota").addEventListener("click", function() {
    irA("mascotas");
    mostrar("formularioMascota");
});

// ====================================
// MÓDULO DE MASCOTAS
// ====================================

function mostrarMascotas() {
    const busqueda = $("buscarMascota").value.toLowerCase();

    const lista = mascotas.filter(m =>
        m.nombre.toLowerCase().includes(busqueda) ||
        m.especie.toLowerCase().includes(busqueda) ||
        m.propietario.toLowerCase().includes(busqueda)
    );

    $("mensajeMascotas").textContent = lista.length
        ? lista.length + " mascota(s) encontrada(s)."
        : "No se encontraron mascotas registradas.";

    $("tablaMascotas").innerHTML = lista.map(m => `
        <tr class="fila" data-ficha="${m.id}">
            <td><strong>${escaparHTML(m.nombre)}</strong></td>
            <td>${escaparHTML(m.especie)}</td>
            <td>${escaparHTML(m.raza)}</td>
            <td>${escaparHTML(m.propietario)}</td>
            <td><button class="btn-ficha">Ver ficha</button></td>
        </tr>`).join("");
}

$("btnMostrarFormulario").addEventListener("click", () => mostrar("formularioMascota"));

$("btnCancelarMascota").addEventListener("click", function() {
    ocultar("formularioMascota");
    $("formMascota").reset();
});

$("formMascota").addEventListener("submit", function(event) {
    event.preventDefault();

    mascotas.push({
        id: Date.now(),
        nombre: $("nombreMascota").value.trim(),
        especie: $("especieMascota").value,
        raza: $("razaMascota").value.trim(),
        edad: $("edadMascota").value,
        sexo: $("sexoMascota").value,
        peso: $("pesoMascota").value,
        propietario: $("propietarioMascota").value.trim(),
        telefono: $("telefonoPropietario").value.trim(),
        correo: $("correoPropietario").value.trim()
    });

    guardar("mascotas", mascotas);
    this.reset();
    ocultar("formularioMascota");
    mostrarMascotas();
    alert("¡Mascota registrada correctamente!");
});

$("buscarMascota").addEventListener("input", mostrarMascotas);

// ====================================
// MÓDULO DE CITAS
// ====================================

let inicioSemana = lunesDe(new Date());

function lunesDe(fecha) {
    // getDay(): 0 = domingo, 1 = lunes...
    return sumarDias(fecha, -((fecha.getDay() + 6) % 7));
}

function ordenarCitas(lista) {
    return [...lista].sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
}

function botonesEstado(cita) {
    if (cita.estado !== "Pendiente") return "";
    return `
        <button class="btn-estado" data-estado="Atendida" data-cita="${cita.id}">Atendida</button>
        <button class="btn-estado" data-estado="Cancelada" data-cita="${cita.id}">Cancelar cita</button>`;
}

function etiquetaEstado(estado) {
    return `<span class="estado-cita estado-${estado.toLowerCase()}">${escaparHTML(estado)}</span>`;
}

function mostrarCalendario() {
    const dias = [0, 1, 2, 3, 4, 5, 6].map(i => sumarDias(inicioSemana, i));
    const nombres = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
    const hoy = fechaActual();
    const opciones = { day: "numeric", month: "short", year: "numeric" };

    $("rangoSemana").textContent =
        dias[0].toLocaleDateString("es-CO", opciones) + " – " +
        dias[6].toLocaleDateString("es-CO", opciones);

    let html = "<tr><th></th>" + dias.map((d, i) =>
        `<th class="${formatoISO(d) === hoy ? "hoy" : ""}">${nombres[i]} ${d.getDate()}</th>`
    ).join("") + "</tr>";

    for (let h = 8; h <= 18; h++) {
        const hora = String(h).padStart(2, "0");
        html += `<tr><td>${hora}:00</td>`;

        dias.forEach(function(d) {
            const bloques = ordenarCitas(citas.filter(c =>
                c.fecha === formatoISO(d) &&
                c.hora.startsWith(hora) &&
                c.estado !== "Cancelada"
            )).map(c => `
                <button class="bloque-cita" data-ficha="${c.mascotaId}">
                    <strong>${escaparHTML(c.mascotaNombre)}</strong><br>${escaparHTML(c.hora)}
                </button>`).join("");

            html += `<td>${bloques}</td>`;
        });

        html += "</tr>";
    }

    $("calendario").innerHTML = html;
}

function mostrarCitasDia() {
    const delDia = ordenarCitas(citas.filter(c => c.fecha === $("filtroFechaCita").value));

    $("citasDia").innerHTML = delDia.map(c => `
        <div class="cita-dia">
            <strong>${escaparHTML(c.hora)} · ${escaparHTML(c.mascotaNombre)}</strong><br>
            ${escaparHTML(c.motivo)}<br>
            ${etiquetaEstado(c.estado)}<br>
            ${botonesEstado(c)}
        </div>`).join("") || '<p class="text-muted">No hay citas para este día.</p>';
}

function mostrarCitas() {
    mostrarCalendario();
    mostrarCitasDia();

    $("mensajeCitas").textContent = citas.length
        ? citas.length + " cita(s) registrada(s)."
        : "No hay citas registradas.";

    $("tablaCitas").innerHTML = ordenarCitas(citas).map(c => `
        <tr>
            <td>${fechaCorta(c.fecha)}</td>
            <td>${escaparHTML(c.hora)}</td>
            <td><strong>${escaparHTML(c.mascotaNombre)}</strong></td>
            <td>${escaparHTML(c.motivo)}</td>
            <td>${etiquetaEstado(c.estado)}</td>
            <td>${botonesEstado(c) || "-"}</td>
        </tr>`).join("");
}

function abrirFormularioCita() {
    if (mascotas.length === 0) {
        alert("Primero debes registrar una mascota.");
        return;
    }

    $("mascotaCita").innerHTML = '<option value="">Seleccionar mascota</option>' +
        mascotas.map(m => `<option value="${m.id}">${escaparHTML(m.nombre)}</option>`).join("");

    $("fechaCita").min = fechaActual();
    mostrar("formularioCita");
}

$("btnNuevaCita").addEventListener("click", abrirFormularioCita);

$("btnCancelarCita").addEventListener("click", function() {
    ocultar("formularioCita");
    $("formCita").reset();
});

$("formCita").addEventListener("submit", function(event) {
    event.preventDefault();

    const mascota = mascotas.find(m => m.id === Number($("mascotaCita").value));
    const fecha = $("fechaCita").value;
    const hora = $("horaCita").value;

    if (!mascota) {
        alert("Selecciona una mascota válida.");
        return;
    }

    if (fecha < fechaActual()) {
        alert("No puedes registrar citas en fechas anteriores.");
        return;
    }

    const ocupado = citas.some(c =>
        c.fecha === fecha && c.hora === hora && c.estado !== "Cancelada"
    );

    if (ocupado) {
        alert("Ya existe una cita registrada en ese horario.");
        return;
    }

    citas.push({
        id: Date.now(),
        mascotaId: mascota.id,
        mascotaNombre: mascota.nombre,
        fecha: fecha,
        hora: hora,
        motivo: $("motivoCita").value,
        observaciones: $("observacionesCita").value.trim(),
        estado: "Pendiente"
    });

    guardar("citas", citas);
    this.reset();
    ocultar("formularioCita");

    // Mostrar la semana y el día de la cita nueva
    inicioSemana = lunesDe(new Date(fecha + "T00:00"));
    $("filtroFechaCita").value = fecha;
    mostrarCitas();

    alert("¡Cita registrada correctamente!");
});

// Cambiar el estado de una cita (atendida o cancelada)
$("citas").addEventListener("click", function(event) {
    const boton = event.target.closest("[data-estado]");
    if (!boton) return;

    const cita = citas.find(c => c.id === Number(boton.dataset.cita));
    if (!cita) return;

    cita.estado = boton.dataset.estado;
    guardar("citas", citas);
    mostrarCitas();
});

$("filtroFechaCita").addEventListener("change", mostrarCitasDia);

$("semanaAnterior").addEventListener("click", function() {
    inicioSemana = sumarDias(inicioSemana, -7);
    mostrarCalendario();
});

$("semanaSiguiente").addEventListener("click", function() {
    inicioSemana = sumarDias(inicioSemana, 7);
    mostrarCalendario();
});

$("semanaHoy").addEventListener("click", function() {
    inicioSemana = lunesDe(new Date());
    $("filtroFechaCita").value = fechaActual();
    mostrarCitas();
});

// ====================================
// FICHA CLÍNICA
// ====================================

let mascotaActual = null;

function abrirFicha(id) {
    const m = mascotas.find(item => item.id === id);
    if (!m) return;

    mascotaActual = m;

    const dato = valor => escaparHTML(valor || "No registrado");

    $("contenidoFicha").innerHTML = `
        <div class="row g-3">
            <div class="col-md-2">
                <div class="foto-marcador">X</div>
                <small class="text-muted">Foto de la mascota</small>
            </div>
            <div class="col-md-5">
                <h4>${escaparHTML(m.nombre)}</h4>
                <div>Especie: ${escaparHTML(m.especie)}</div>
                <div>Raza: ${escaparHTML(m.raza)}</div>
                <div>Sexo: ${dato(m.sexo)} · Edad: ${escaparHTML(m.edad)} años</div>
                <div>Peso: ${m.peso ? escaparHTML(m.peso) + " kg" : "No registrado"}</div>
            </div>
            <div class="col-md-5">
                <h5>Datos del propietario</h5>
                <div>${escaparHTML(m.propietario)}</div>
                <div>Teléfono: ${dato(m.telefono)}</div>
                <div>Correo: ${dato(m.correo)}</div>
            </div>
        </div>`;

    cerrarFormulariosFicha();
    cambiarPestana("historial");
    Object.keys(registrosFicha).forEach(mostrarRegistros);
    irA("ficha");
}

function cambiarPestana(nombre) {
    document.querySelectorAll(".contenido-pestana").forEach(p => p.classList.add("d-none"));
    mostrar(nombre);

    document.querySelectorAll("#pestanasFicha [data-tab]").forEach(b =>
        b.classList.toggle("active", b.dataset.tab === nombre)
    );
}

$("pestanasFicha").addEventListener("click", function(event) {
    const boton = event.target.closest("[data-tab]");
    if (boton) cambiarPestana(boton.dataset.tab);
});

$("btnCerrarFicha").addEventListener("click", () => irA("mascotas"));

// Las tres pestañas funcionan igual, así que se describen en un solo objeto
const registrosFicha = {
    historial: {
        nombre: "Consulta", tabla: "tablaHistorial",
        campos: { fecha: "fechaConsulta", motivo: "motivoConsulta", observaciones: "observacionConsulta", profesional: "profesionalConsulta" },
        columnas: ["fecha", "motivo", "observaciones", "profesional"]
    },
    vacunas: {
        nombre: "Vacuna", tabla: "tablaVacunas",
        campos: { nombre: "nombreVacuna", fecha: "fechaVacuna", proxima: "proximaVacuna" },
        columnas: ["nombre", "fecha", "proxima"]
    },
    desparasitacion: {
        nombre: "Desparasitacion", tabla: "tablaDesparasitacion",
        campos: { producto: "productoDesparasitacion", fecha: "fechaDesparasitacion", proxima: "proximaDesparasitacion" },
        columnas: ["producto", "fecha", "proxima"]
    }
};

// Obtener el historial de la mascota seleccionada
function obtenerRegistros(tipo) {
    const id = mascotaActual.id;

    if (!registrosClinicos[id]) {
        registrosClinicos[id] = { historial: [], vacunas: [], desparasitacion: [] };
    }

    return registrosClinicos[id][tipo];
}

function mostrarRegistros(tipo) {
    const { tabla, columnas } = registrosFicha[tipo];

    $(tabla).innerHTML = obtenerRegistros(tipo).map(registro =>
        "<tr>" + columnas.map(columna => {
            const valor = columna === "fecha" || columna === "proxima"
                ? fechaCorta(registro[columna])
                : registro[columna];
            return `<td>${escaparHTML(valor)}</td>`;
        }).join("") + "</tr>"
    ).join("") || `<tr><td colspan="${columnas.length}" class="text-muted">Sin registros.</td></tr>`;
}

function cerrarFormulariosFicha() {
    Object.values(registrosFicha).forEach(function({ nombre }) {
        $("form" + nombre).reset();
        ocultar("formulario" + nombre);
    });
}

Object.entries(registrosFicha).forEach(function([tipo, { nombre, campos }]) {
    $("btnNueva" + nombre).addEventListener("click", () => mostrar("formulario" + nombre));
    $("btnCancelar" + nombre).addEventListener("click", cerrarFormulariosFicha);

    $("form" + nombre).addEventListener("submit", function(event) {
        event.preventDefault();

        const registro = {};
        for (const campo in campos) {
            registro[campo] = $(campos[campo]).value.trim();
        }

        obtenerRegistros(tipo).push(registro);
        guardar("registrosClinicos", registrosClinicos);
        mostrarRegistros(tipo);
        cerrarFormulariosFicha();
        alert("Registro guardado correctamente.");
    });
});

// ====================================
// INVENTARIO
// ====================================

// Id del producto que se está editando (null = producto nuevo)
let productoEditado = null;

function estadoProducto(p) {
    let estados = "";

    if (p.stock < p.minimo) {
        estados += '<span class="estado-cita estado-pendiente">Stock bajo</span> ';
    }

    if (p.vencimiento && p.vencimiento < fechaActual()) {
        estados += '<span class="estado-cita estado-cancelada">Vencido</span>';
    } else if (p.vencimiento && p.vencimiento <= enDias(30)) {
        estados += '<span class="estado-cita estado-cancelada">Por vencer</span>';
    }

    return estados || '<span class="estado-cita estado-atendida">Disponible</span>';
}

function mostrarInventario() {
    const busqueda = $("buscarProducto").value.toLowerCase();

    const lista = inventario.filter(p =>
        p.nombre.toLowerCase().includes(busqueda) ||
        p.categoria.toLowerCase().includes(busqueda)
    );

    $("avisoStock").textContent =
        inventario.filter(p => p.stock < p.minimo).length + " producto(s) por debajo del mínimo";

    $("mensajeInventario").textContent = lista.length ? "" : "No se encontraron productos.";

    $("tablaInventario").innerHTML = lista.map(p => `
        <tr>
            <td><strong>${escaparHTML(p.nombre)}</strong></td>
            <td>${escaparHTML(p.categoria)}</td>
            <td>${escaparHTML(p.stock)}</td>
            <td>${escaparHTML(p.minimo)}</td>
            <td>${p.vencimiento ? fechaCorta(p.vencimiento) : "No aplica"}</td>
            <td>${estadoProducto(p)}</td>
            <td><button class="btn-ficha" data-editar="${p.id}">Editar</button></td>
        </tr>`).join("");
}

function cerrarFormularioProducto() {
    productoEditado = null;
    $("formProducto").reset();
    ocultar("formularioProducto");
}

$("btnNuevoProducto").addEventListener("click", function() {
    cerrarFormularioProducto();
    $("tituloProducto").textContent = "Agregar producto";
    mostrar("formularioProducto");
});

$("btnCancelarProducto").addEventListener("click", cerrarFormularioProducto);

$("tablaInventario").addEventListener("click", function(event) {
    const boton = event.target.closest("[data-editar]");
    if (!boton) return;

    const p = inventario.find(item => item.id === Number(boton.dataset.editar));
    if (!p) return;

    productoEditado = p.id;
    $("tituloProducto").textContent = "Editar producto";
    $("nombreProducto").value = p.nombre;
    $("categoriaProducto").value = p.categoria;
    $("stockProducto").value = p.stock;
    $("minimoProducto").value = p.minimo;
    $("vencimientoProducto").value = p.vencimiento;
    mostrar("formularioProducto");
    window.scrollTo(0, 0);
});

$("formProducto").addEventListener("submit", function(event) {
    event.preventDefault();

    const producto = {
        id: productoEditado || Date.now(),
        nombre: $("nombreProducto").value.trim(),
        categoria: $("categoriaProducto").value,
        stock: Number($("stockProducto").value),
        minimo: Number($("minimoProducto").value),
        vencimiento: $("vencimientoProducto").value
    };

    const posicion = inventario.findIndex(p => p.id === producto.id);

    if (posicion >= 0) {
        inventario[posicion] = producto;
    } else {
        inventario.push(producto);
    }

    guardar("inventario", inventario);
    cerrarFormularioProducto();
    mostrarInventario();
});

$("buscarProducto").addEventListener("input", mostrarInventario);

// ====================================
// CARGA INICIAL
// ====================================

$("filtroFechaCita").value = fechaActual();
mostrarMascotas();
mostrarCitas();
mostrarInventario();
mostrarPanel();