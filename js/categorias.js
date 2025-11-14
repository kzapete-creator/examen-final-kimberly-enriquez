function obtenerCategorias() {
  return JSON.parse(localStorage.getItem("categorias")) || [];
}

function guardarCategorias(categorias) {
  localStorage.setItem("categorias", JSON.stringify(categorias));
}

function obtenerParametroId() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  return id !== null ? parseInt(id, 10) : null;
}

function cargarTablaCategorias() {
  const tbody = document.getElementById("tablaCategorias");
  if (!tbody) return;

  const categorias = obtenerCategorias();
  tbody.innerHTML = "";

  categorias.forEach((cat, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${cat.nombre}</td>
        <td>${cat.descripcion || ""}</td>
        <td>
          <a href="editar_categoria.html?id=${index}">Editar</a>
        </td>
      </tr>
    `;
  });
}

function manejarFormularioCategoria() {
  const form = document.getElementById("formCategoria");
  if (!form) return;

  const inputNombre = document.getElementById("nombre");
  const inputDescripcion = document.getElementById("descripcion");
  const id = obtenerParametroId();
  const categorias = obtenerCategorias();

  // Si hay id, es edición: llenar campos
  if (id !== null && categorias[id]) {
    inputNombre.value = categorias[id].nombre;
    inputDescripcion.value = categorias[id].descripcion || "";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = inputNombre.value.trim();
    const descripcion = inputDescripcion.value.trim();

    if (!nombre) {
      alert("El nombre es obligatorio");
      return;
    }

    if (id !== null && categorias[id]) {
      // Editar
      categorias[id].nombre = nombre;
      categorias[id].descripcion = descripcion;
    } else {
      // Crear
      categorias.push({ nombre, descripcion });
    }

    guardarCategorias(categorias);
    window.location.href = "categorias.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  cargarTablaCategorias();
  manejarFormularioCategoria();
});
