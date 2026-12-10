/* ==========================================
   CONECTA EMPLEO
   ARCHIVO: script.js
========================================== */

"use strict";

/* ==========================================
   1. OFERTAS DE TRABAJO
========================================== */

const jobs = [
    {
        id: "a",
        name: "Trabajo A",
        salary: "S/ 2,200 mensuales",
        schedule: "Tiempo completo",
        category: "Tecnología",
        place: "Lima · Híbrido",
        mode: "Híbrido",
        experience: 1,
        requirements:
            "Conocimientos básicos de soporte y herramientas digitales."
    },

    {
        id: "b",
        name: "Trabajo B",
        salary: "S/ 1,500 mensuales",
        schedule: "Medio tiempo",
        category: "Administración",
        place: "Lima · Presencial",
        mode: "Presencial",
        experience: 0,
        requirements:
            "Organización, comunicación y manejo básico de documentos."
    },

    {
        id: "c",
        name: "Trabajo C",
        salary: "S/ 3,600 mensuales",
        schedule: "Tiempo completo",
        category: "Diseño",
        place: "Perú · Remoto",
        mode: "Remoto",
        experience: 3,
        requirements:
            "Portafolio demostrativo y experiencia en diseño visual."
    }
];


/* ==========================================
   2. VARIABLES GENERALES
========================================== */

const $ = (id) => document.getElementById(id);

let current = "access";

let previous = "access";

let selected = null;

let registered = false;

let pending = false;


/* ==========================================
   3. CAMBIAR ENTRE PANTALLAS
========================================== */

function show(id) {

    document.querySelectorAll(".screen").forEach((screen) => {

        const active = screen.id === id;

        screen.hidden = !active;

        screen.classList.toggle("active", active);

    });

    current = id;

    window.scrollTo(0, 0);

    const title = $(id).querySelector("h1");

    if (title) {
        title.setAttribute("tabindex", "-1");
        title.focus({ preventScroll: true });
    }

}


/* ==========================================
   4. MOSTRAR OFERTAS Y APLICAR FILTROS
========================================== */

function renderJobs() {

    const career = $("career").value;

    const exp = $("experience").value;

    const schedule = $("schedule").value;

    const mode = $("mode").value;

    const section = document.querySelector(
        'input[name="section"]:checked'
    ).value;


    const found = jobs.filter((job) => {

        const sectionMatch =
            section === "Invitado" ||
            (
                section === "Participantes"
                    ? job.experience <= 2
                    : job.experience >= 1
            );


        const careerMatch =
            !career || job.category === career;


        const experienceMatch =
            !exp ||
            (
                exp === "0"
                    ? job.experience === 0
                    : exp === "1"
                        ? job.experience >= 1 &&
                          job.experience <= 2
                        : job.experience >= 3
            );


        const scheduleMatch =
            !schedule || job.schedule === schedule;


        const modeMatch =
            !mode || job.mode === mode;


        return (
            sectionMatch &&
            careerMatch &&
            experienceMatch &&
            scheduleMatch &&
            modeMatch
        );

    });


    /* CONTADOR DE RESULTADOS */

    $("resultCount").textContent =
        `${found.length} resultado${found.length === 1 ? "" : "s"}`;


    /* MENSAJE DE FILTROS */

    $("filterStatus").textContent = found.length
        ? "Filtros aplicados. Selecciona Ver para revisar una oferta."
        : "No hay ofertas con esos filtros. Modifica los campos e intenta de nuevo.";


    /* LIMPIAR RESULTADOS ANTERIORES */

    const list = $("jobList");

    list.replaceChildren();


    /* CREAR TARJETAS DE TRABAJO */

    found.forEach((job) => {

        const card = document.createElement("article");

        card.className = "job";


        /* NOMBRE DEL TRABAJO */

        const title = document.createElement("h3");

        title.textContent = job.name;

        card.append(title);


        /* INFORMACIÓN DEL TRABAJO */

        const dl = document.createElement("dl");

        const information = [
            ["Sueldo", job.salary],
            ["Horario", job.schedule],
            ["Categoría", job.category]
        ];


        information.forEach(([label, value]) => {

            const container = document.createElement("div");

            const dt = document.createElement("dt");

            dt.textContent = label;

            const dd = document.createElement("dd");

            dd.textContent = value;

            container.append(dt, dd);

            dl.append(container);

        });


        card.append(dl);


        /* BOTÓN VER */

        const actions = document.createElement("div");

        actions.className = "actions";


        const button = document.createElement("button");

        button.type = "button";

        button.className = "primary";

        button.textContent = "Ver →";


        button.addEventListener("click", () => {

            openDetail(job);

        });


        actions.append(button);

        card.append(actions);

        list.append(card);

    });

}


/* ==========================================
   5. MOSTRAR DETALLES DEL TRABAJO
========================================== */

function openDetail(job) {

    selected = job;

    pending = false;


    $("detailJob").textContent = job.name;

    $("detailSalary").textContent = job.salary;

    $("detailSchedule").textContent = job.schedule;

    $("detailCategory").textContent = job.category;

    $("detailPlace").textContent = job.place;

    $("detailRequirements").textContent = job.requirements;


    $("confirmStatus").textContent = "";

    $("confirmBtn").disabled = false;


    show("detail");

}


/* ==========================================
   6. BOTÓN INVITADO
========================================== */

$("guestBtn").addEventListener("click", () => {

    registered = false;

    show("search");

});


/* ==========================================
   7. BOTÓN REGISTRAR
========================================== */

$("registerBtn").addEventListener("click", () => {

    previous = "access";

    pending = false;

    show("registration");

});


/* ==========================================
   8. BOTÓN REGRESAR DEL REGISTRO
========================================== */

document.querySelector("[data-back]").addEventListener("click", () => {

    if (pending) {

        pending = false;

        show("detail");

    } else {

        show(previous);

    }

});


/* ==========================================
   9. BOTÓN FILTRAR
========================================== */

$("filterForm").addEventListener("submit", (event) => {

    event.preventDefault();

    renderJobs();

});


/* ==========================================
   10. REGRESAR DESDE CONFIRMACIÓN
========================================== */

$("detailBack").addEventListener("click", () => {

    show("search");

});


/* ==========================================
   11. CONFIRMAR POSTULACIÓN
========================================== */

$("confirmBtn").addEventListener("click", () => {

    if (!selected) {
        return;
    }


    /* SI EL USUARIO NO ESTÁ REGISTRADO */

    if (!registered) {

        pending = true;

        previous = "detail";


        $("confirmStatus").textContent =
            "Para continuar, completa el registro ficticio. Tu oferta seguirá seleccionada.";


        show("registration");


        $("registerMessage").textContent =
            `Registro necesario para ${selected.name}. Puedes regresar sin perder la oferta.`;


        return;

    }


    /* CONFIRMACIÓN SIMULADA */

    $("confirmStatus").textContent =
        `Postulación a ${selected.name} confirmada como SIMULACIÓN. No se enviaron datos ni solicitudes a ninguna empresa.`;


    /* EVITAR CONFIRMACIONES REPETIDAS */

    $("confirmBtn").disabled = true;

});


/* ==========================================
   12. VALIDACIÓN DEL REGISTRO
========================================== */

$("registerForm").addEventListener("submit", (event) => {

    event.preventDefault();


    /* OBTENER DATOS */

    const values = {

        name: $("name").value.trim(),

        email: $("email").value.trim(),

        phone: $("phone").value.trim(),

        dni: $("dni").value.trim()

    };


    /* VALIDACIONES */

    const errors = {

        name:
            values.name.length < 2
                ? "Ingresa un nombre de al menos 2 caracteres."
                : "",


        email:
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
                ? ""
                : "Ingresa un correo válido.",


        phone:
            /^\d{9,15}$/.test(values.phone)
                ? ""
                : "Ingresa entre 9 y 15 dígitos.",


        dni:
            /^\d{8}$/.test(values.dni)
                ? ""
                : "Ingresa exactamente 8 dígitos."

    };


    /* MOSTRAR ERRORES */

    Object.keys(errors).forEach((key) => {

        $(key + "Error").textContent = errors[key];

        $(key).setAttribute(
            "aria-invalid",
            String(Boolean(errors[key]))
        );

    });


    /* COMPROBAR SI HAY ERRORES */

    const firstError = Object.keys(errors).find(
        (key) => errors[key]
    );


    if (firstError) {

        $("registerMessage").textContent =
            "Corrige los campos indicados para continuar.";

        $(firstError).focus();

        return;

    }


    /* REGISTRO CORRECTO */

    registered = true;

    $("registerMessage").textContent =
        "Registro ficticio completado.";


    /* LIMPIAR DATOS DEL FORMULARIO */
    /* NO SE GUARDAN DATOS PERSONALES */

    $("registerForm").reset();


    /* SI VENÍA DE UNA POSTULACIÓN */

    if (pending) {

        pending = false;

        show("detail");

        $("confirmStatus").textContent =
            "Registro ficticio listo. Revisa los datos y pulsa Confirmación para simular tu postulación.";

    } else {

        show("search");

    }

});


/* ==========================================
   13. CARGAR TRABAJOS AL INICIAR
========================================== */

renderJobs();