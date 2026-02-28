function renderProductos() {
  const fechaActual = new Date().toLocaleDateString('es-ES');

  let html = '';

  products.forEach((p, i) => {
    const vendidosHoy = p.vendidosHoy || 0;

    html += `
      <tr class="border-t">
        <td class="p-4 font-medium">${p.nombre}</td>
        <td class="p-4 text-right">
          <input type="number" value="${p.stock}" min="0" 
                 onchange="actualizarStock(${i}, this.value)"
                 class="w-20 p-1 text-right border rounded ${p.stock < 5 ? 'border-red-500 text-red-600 font-bold' : 'border-gray-300'}">
        </td>
        <td class="p-4 text-right">
          <input type="number" value="${vendidosHoy}" min="0" 
                 onchange="actualizarVendidosHoy(${i}, this.value)"
                 class="w-20 p-1 text-right border rounded border-green-300 text-green-600 font-medium">
        </td>
        <td class="p-4 text-center text-gray-500">
          ${fechaActual}
        </td>
        <td class="p-4 text-center">
          <button onclick="eliminarProducto(${i})" class="text-red-600">
            <i class="fas fa-trash"></i>
          </button>
        </td>
      </tr>`;
  });

  document.getElementById('tablaProductos').innerHTML =
    html || `<tr>
      <td colspan="5" class="p-8 text-center text-gray-400">
        Aún no hay productos
      </td>
    </tr>`;
}

function actualizarStock(i, valor) {
  products[i].stock = parseInt(valor) || 0;
  saveData();
  renderAll();
}

function actualizarVendidosHoy(i, valor) {
  products[i].vendidosHoy = parseInt(valor) || 0;
  saveData();
  renderAll();
}

function agregarProducto() {
  const nombre = document.getElementById('prodNombre').value.trim();
  const stock = parseFloat(document.getElementById('prodStock').value) || 0;

  if (!nombre) {
    return alert("Completa el nombre del producto");
  }

  products.push({
    id: Date.now(),
    nombre: nombre,
    stock: stock
  });

  saveData();
  hideModal('modalProducto');
  renderAll();
}

function eliminarProducto(i) {
  if (confirm("¿Eliminar este producto?")) {
    products.splice(i, 1);
    saveData();
    renderAll();
  }
}