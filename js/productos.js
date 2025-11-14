function obtenerProductos() {
  return JSON.parse(localStorage.getItem("productos")) || [];
}

function guardarProductos(productos) {
  localStorage.setItem("productos", JSON.stringify(productos));
}

function obtenerCategorias() {
  return JSON.parse(localStorage.getItem("categorias")) || [];
}

function obtenerParametroId() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  return id !== null ? parseInt(id, 10) : null;
}

function cargarTablaProductos() {
  const tbody = document.getElementById("tablaProductos");
  if (!tbody) return;

  const productos = obtenerProductos();
  tbody.innerHTML = "";

  productos.forEach((prod, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${prod.nombre}</td>
        <td>Q ${Number(prod.precio).toFixed(2)}</td>
        <td>${prod.categoriaNombre || ""}</td>
        <td>${prod.descripcion || ""}</td>
        <td>
          <a href="editar_producto.html?id=${index}">Editar</a>
        </td>
      </tr>
    `;
  });
}

function cargarCategoriasSelect(selectElement, categoriaIdSeleccionada) {
  if (!selectElement) return;
  const categorias = obtenerCategorias();

  selectElement.innerHTML = "";
  categorias.forEach((cat, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = cat.nombre;
    if (categoriaIdSeleccionada !== undefined && categoriaIdSeleccionada === index) {
      option.selected = true;
    }
    selectElement.appendChild(option);
  });
}

function manejarFormularioProducto() {
  const form = document.getElementById("formProducto");
  if (!form) return;

  const inputNombre = document.getElementById("nombre");
  const inputPrecio = document.getElementById("precio");
  const selectCategoria = document.getElementById("categoria");
  const inputDescripcion = document.getElementById("descripcion");

  const productos = obtenerProductos();
  const categorias = obtenerCategorias();
  const id = obtenerParametroId();

  let productoActual = null;
  let categoriaIndexSeleccionada = undefined;

  if (id !== null && productos[id]) {
    productoActual = productos[id];
    inputNombre.value = productoActual.nombre;
    inputPrecio.value = productoActual.precio;
    inputDescripcion.value = productoActual.descripcion || "";
    categoriaIndexSeleccionada = productoActual.categoriaIndex;
  }

  cargarCategoriasSelect(selectCategoria, categoriaIndexSeleccionada);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = inputNombre.value.trim();
    const precio = inputPrecio.value;
    const categoriaIndex = parseInt(selectCategoria.value, 10);
    const descripcion = inputDescripcion.value.trim();

    if (!nombre || !precio || isNaN(categoriaIndex)) {
      alert("Debe completar todos los campos obligatorios.");
      return;
    }

    const categoria = categorias[categoriaIndex];

    const datosProducto = {
      nombre,
      precio: parseFloat(precio),
      categoriaIndex,
      categoriaNombre: categoria ? categoria.nombre : "",
      descripcion
    };

    if (id !== null && productos[id]) {
      productos[id] = datosProducto;
    } else {
      productos.push(datosProducto);
    }

    guardarProductos(productos);
    window.location.href = "productos.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  cargarTablaProductos();
  manejarFormularioProducto();
});
