/* =================================================
   SISTEMA DE AGENDA AZ
================================================= */


/* Cargar actividades guardadas */

let actividades =
    JSON.parse(localStorage.getItem("actividadesAZ")) || [];


/* =================================================
   FECHA ACTUAL
================================================= */

const ahora = new Date();

document.getElementById("fechaHoy").textContent =
    ahora.toLocaleDateString("es-HN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });


/* =================================================
   FORMULARIO
================================================= */

const formulario =
    document.getElementById("formulario");


formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();


    /* Obtener información */

    const actividad = {

        titulo:
            document.getElementById("titulo").value,

        descripcion:
            document.getElementById("descripcion").value,

        tipo:
            document.getElementById("tipo").value,

        fecha:
            document.getElementById("fecha").value,

        hora:
            document.getElementById("hora").value

    };


    /* Guardar */

    actividades.push(actividad);


    localStorage.setItem(
        "actividadesAZ",
        JSON.stringify(actividades)
    );


    /* Limpiar formulario */

    formulario.reset();


    /* Actualizar */

    mostrarActividades();

    actualizarEstadisticas();


    alert("✓ Actividad guardada correctamente.");

});


/* =================================================
   MOSTRAR ACTIVIDADES
================================================= */

function mostrarActividades(lista = actividades) {

    const contenedor =
        document.getElementById("listaTareas");


    contenedor.innerHTML = "";


    /* Si no existen actividades */

    if (lista.length === 0) {

        contenedor.innerHTML = `
            <div class="tarjeta">

                <h3>
                    No hay actividades
                </h3>

                <p>
                    Registra una nueva tarea o cita
                    para comenzar.
                </p>

            </div>
        `;

        return;
    }


    /* Crear tarjetas */

    lista.forEach((actividad) => {

        let nombreTipo = "";


        if (actividad.tipo === "tarea") {

            nombreTipo = "📘 Tarea";

        }

        else if (actividad.tipo === "cita") {

            nombreTipo = "📅 Cita";

        }

        else {

            nombreTipo = "⭐ Importante";

        }


        contenedor.innerHTML += `

            <article class="tarjeta">

                <span class="tipo ${actividad.tipo}">
                    ${nombreTipo}
                </span>

                <h3>
                    ${actividad.titulo}
                </h3>

                <p>
                    ${actividad.descripcion || "Sin descripción"}
                </p>

                <div class="fecha">
                    📅 ${formatearFecha(actividad.fecha)}
                    ${actividad.hora
                        ? " · ⏰ " + actividad.hora
                        : ""}
                </div>

                <button
                    class="eliminar"
                    onclick="eliminarActividad('${actividad.fecha}', '${actividad.titulo}')">

                    🗑 Eliminar

                </button>

            </article>

        `;

    });

}


/* =================================================
   FORMATEAR FECHA
================================================= */

function formatearFecha(fecha) {

    const partes = fecha.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;

}


/* =================================================
   ELIMINAR ACTIVIDAD
================================================= */

function eliminarActividad(fecha, titulo) {

    actividades = actividades.filter(
        actividad =>
            !(actividad.fecha === fecha &&
              actividad.titulo === titulo)
    );


    localStorage.setItem(
        "actividadesAZ",
        JSON.stringify(actividades)
    );


    mostrarActividades();

    actualizarEstadisticas();

}


/* =================================================
   MOSTRAR TODAS
================================================= */

function mostrarTodas() {

    mostrarActividades();

}


/* =================================================
   MOSTRAR DÍA
================================================= */

function mostrarDia() {

    const hoy =
        new Date().toISOString().split("T")[0];


    const resultado =
        actividades.filter(
            actividad =>
                actividad.fecha === hoy
        );


    mostrarActividades(resultado);

}


/* =================================================
   MOSTRAR MES
================================================= */

function mostrarMes() {

    const fecha =
        new Date();


    const año =
        fecha.getFullYear();


    const mes =
        String(fecha.getMonth() + 1)
        .padStart(2, "0");


    const resultado =
        actividades.filter(
            actividad =>
                actividad.fecha.startsWith(
                    `${año}-${mes}`
                )
        );


    mostrarActividades(resultado);

}


/* =================================================
   MOSTRAR AÑO
================================================= */

function mostrarAno() {

    const año =
        new Date().getFullYear();


    const resultado =
        actividades.filter(
            actividad =>
                actividad.fecha.startsWith(
                    `${año}-`
                )
        );


    mostrarActividades(resultado);

}


/* =================================================
   FILTRAR POR FECHA
================================================= */

function filtrarFecha() {

    const fecha =
        document.getElementById(
            "fechaFiltro"
        ).value;


    if (!fecha) {

        mostrarActividades();

        return;
    }


    const resultado =
        actividades.filter(
            actividad =>
                actividad.fecha === fecha
        );


    mostrarActividades(resultado);

}


/* =================================================
   ESTADÍSTICAS
================================================= */

function actualizarEstadisticas() {

    const tareas =
        actividades.filter(
            actividad =>
                actividad.tipo === "tarea"
        ).length;


    const citas =
        actividades.filter(
            actividad =>
                actividad.tipo === "cita"
        ).length;


    const importantes =
        actividades.filter(
            actividad =>
                actividad.tipo === "importante"
        ).length;


    document.getElementById(
        "totalTareas"
    ).textContent = actividades.length;


    document.getElementById(
        "totalCitas"
    ).textContent = citas;


    document.getElementById(
        "totalImportantes"
    ).textContent = importantes;

}


/* =================================================
   INICIAR SISTEMA
================================================= */

mostrarActividades();

actualizarEstadisticas();

/* =================================================
   MODO OSCURO / CLARO
================================================= */

const modoBtn = document.getElementById("modoBtn");


function cambiarModo() {

    document.body.classList.toggle("dark-mode");


    if (document.body.classList.contains("dark-mode")) {

        modoBtn.textContent = "☀️";

        localStorage.setItem("modo", "oscuro");

    } else {

        modoBtn.textContent = "🌙";

        localStorage.setItem("modo", "claro");

    }

}


/* Mantener el modo elegido */

if (localStorage.getItem("modo") === "oscuro") {

    document.body.classList.add("dark-mode");

    modoBtn.textContent = "☀️";

} else {

    modoBtn.textContent = "🌙";

}