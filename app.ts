interface Estudiante {
    id: number;
    nombre: string;
    apellido: string;
    pais: string;
    edad: number;
    email: string;
    telefono: string;
    carrera: string;
}

const API_URL = "/api/estudiantes";

const form = document.getElementById("studentForm") as HTMLFormElement;
const tableBody = document.getElementById("tableBody") as HTMLElement;

let editingId: number | null = null;

// ==================== CRUD ====================
async function cargarEstudiantes() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Error al cargar datos");
        const estudiantes: Estudiante[] = await res.json();
        mostrarEstudiantes(estudiantes);
    } catch (error) {
        console.error(error);
        tableBody.innerHTML = '<td colspan="6">Error al cargar datos<\/td>';
    }
}

function mostrarEstudiantes(estudiantes: Estudiante[]) {
    tableBody.innerHTML = "";
    if (estudiantes.length === 0) {
        tableBody.innerHTML = '<td colspan="6">No hay registros<\/td>';
        return;
    }
    estudiantes.forEach(e => {
        const row = `
            <tr>
                <td>${e.id}<\/td>
                <td>${e.nombre} ${e.apellido}<\/td>
                <td>${e.pais}<br><small>${e.edad} años<\/small><\/td>
                <td>${e.carrera}<\/td>
                <td>${e.email}<\/td>
                <td>
                    <button class="edit-btn" onclick="editarEstudiante(${e.id})">Editar</button>
                    <button class="delete-btn" onclick="eliminarEstudiante(${e.id})">Eliminar</button>
                <\/td>
             <\/tr>
        `;
        tableBody.innerHTML += row;
    });
}

// ==================== MANEJADOR PARA EL FORMULARIO ====================
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const estudiante = {
        nombre: (document.getElementById("nombre") as HTMLInputElement).value,
        apellido: (document.getElementById("apellido") as HTMLInputElement).value,
        pais: (document.getElementById("pais") as HTMLInputElement).value,
        edad: Number((document.getElementById("edad") as HTMLInputElement).value),
        email: (document.getElementById("email") as HTMLInputElement).value,
        telefono: (document.getElementById("telefono") as HTMLInputElement).value,
        carrera: (document.getElementById("carrera") as HTMLSelectElement).value
    };

    if (!estudiante.nombre || !estudiante.apellido || !estudiante.pais || !estudiante.edad || !estudiante.email || !estudiante.carrera) {
        alert("Todos los campos obligatorios deben estar llenos");
        return;
    }

    try {
        if (editingId !== null) {
            // Actualizar estudiante existente
            const res = await fetch(`${API_URL}/${editingId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(estudiante)
            });
            if (!res.ok) {
                const errorText = await res.text();
                throw new Error(`Error ${res.status}: ${errorText}`);
            }
            alert("✅ Registro actualizado correctamente");
            editingId = null;
            const submitBtn = form.querySelector("button[type='submit']") as HTMLButtonElement;
            submitBtn.textContent = "Registrar";
            const cancelBtn = document.getElementById("cancelBtn") as HTMLButtonElement;
            if (cancelBtn) cancelBtn.style.display = "none";
        } else {
            // Crear nuevo estudiante
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(estudiante)
            });
            if (!res.ok) {
                const errorText = await res.text();
                throw new Error(`Error ${res.status}: ${errorText}`);
            }
            alert("✅ Estudiante registrado correctamente");
        }
        await cargarEstudiantes();
        form.reset();
    } catch (error: any) {
        console.error(error);
        alert("❌ Error: " + (error.message || error));
    }
});

// Eliminar estudiante
(window as any).eliminarEstudiante = async (id: number) => {
    if (!confirm("¿Eliminar este registro?")) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!res.ok) {
            const errorText = await res.text();
            throw new Error(`Error ${res.status}: ${errorText}`);
        }
        await cargarEstudiantes();
        alert("✅ Registro eliminado correctamente");
    } catch (error: any) {
        console.error(error);
        alert("❌ Error al eliminar: " + (error.message || error));
    }
};

// Editar estudiante
(window as any).editarEstudiante = async (id: number) => {
    const res = await fetch(API_URL);
    const estudiantes: Estudiante[] = await res.json();
    const estudiante = estudiantes.find(e => e.id === id);
    if (!estudiante) return;

    editingId = id;

    (document.getElementById("nombre") as HTMLInputElement).value = estudiante.nombre;
    (document.getElementById("apellido") as HTMLInputElement).value = estudiante.apellido;
    (document.getElementById("pais") as HTMLInputElement).value = estudiante.pais;
    (document.getElementById("edad") as HTMLInputElement).value = String(estudiante.edad);
    (document.getElementById("email") as HTMLInputElement).value = estudiante.email;
    (document.getElementById("telefono") as HTMLInputElement).value = estudiante.telefono;
    (document.getElementById("carrera") as HTMLSelectElement).value = estudiante.carrera;

    const submitBtn = form.querySelector("button[type='submit']") as HTMLButtonElement;
    submitBtn.textContent = "Actualizar";

    const cancelBtn = document.getElementById("cancelBtn") as HTMLButtonElement;
    if (cancelBtn) cancelBtn.style.display = "block";
};

// Cancelar edición
(document.getElementById("cancelBtn") as HTMLButtonElement).onclick = () => {
    form.reset();
    editingId = null;
    const submitBtn = form.querySelector("button[type='submit']") as HTMLButtonElement;
    submitBtn.textContent = "Registrar";
    const cancelBtn = document.getElementById("cancelBtn") as HTMLButtonElement;
    if (cancelBtn) cancelBtn.style.display = "none";
};

// ==================== TARJETAS DE CARRERAS ====================

const carrerasLetras = [
  { nombre: "Lenguas Modernas", img: "/img/lenguasModernas.jpg", tag: "Comunicación", desc: "Domina idiomas y conecta culturas." },
  { nombre: "Psicología", img: "/img/psicologia.jpg", tag: "Ciencias sociales", desc: "Estudia la mente humana." },
  { nombre: "Educación", img: "/img/educacion.jpg", tag: "Formación", desc: "Forma a las nuevas generaciones." },
  { nombre: "Diseño Gráfico", img: "img/disenoGrafico.jpg", tag: "Creatividad", desc: "Comunica con imágenes." },
  { nombre: "Comunicación Social", img: "/img/comunicacionSocial.jpg", tag: "Medios", desc: "Periodismo y producción audiovisual." },
  { nombre: "Humanidades", img: "/img/humanidades.jpg", tag: "Filosofía", desc: "Filosofía, historia y arte." }
];
const carrerasCiencias = [
  { nombre: "Ingeniería de Sistemas", img: "/img/ingenieriaDeSistemas.jpg", tag: "Ingeniería", desc: "Construye el futuro digital." },
  { nombre: "Matemáticas Puras", img: "/img/matematicasPuras.jpg", tag: "Ciencias exactas", desc: "El lenguaje del universo." },
  { nombre: "Programación e IA", img: "/img/programacionEIA.jpg", tag: "Tecnología", desc: "Crea software e inteligencia artificial." },
  { nombre: "Física", img: "/img/física.jpg", tag: "Ciencias", desc: "Descubre las leyes de la naturaleza." },
  { nombre: "Estadística y Datos", img: "/img/estadisticaYDatos.jpg", tag: "Análisis", desc: "Interpreta el mundo con datos." },
  { nombre: "Tecnología e Innovación", img: "/img/tecnologiaEInnovacion.jpg", tag: "Innovación", desc: "Robótica y automatización." }
];

function cargarGrid(containerId: string, carreras: any[]) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = "";
    carreras.forEach(c => {
        const card = document.createElement("div");
        card.className = "carrera-card";
        card.innerHTML = `
            <img src="${c.img}" alt="${c.nombre}">
            <div class="overlay"></div>
            <div class="content">
                <span class="tag">${c.tag}</span>
                <h4>${c.nombre}</h4>
                <p>${c.desc}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
    cargarGrid("letrasGrid", carrerasLetras);
    cargarGrid("cienciasGrid", carrerasCiencias);
    cargarEstudiantes();
});