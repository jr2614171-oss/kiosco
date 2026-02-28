// Gestión de Compras

function renderCompras() {
  let html = '';

  purchases.forEach((c, i) => {
    const productosHtml = c.productos.map(p => 
      `<span class="bg-gray-100 px-2 py-1 rounded text-sm">${p.nombre} (x${p.cantidad})</span>`
    ).join('');

    html += `
      <div class="bg-white p-4 rounded-2xl shadow-sm border">
        <div class="flex justify-between items-start">
          <div>
            <p class="font-semibold">${formatDate(c.fecha)}</p>
            <div class="flex gap-2 mt-2 flex-wrap">${productosHtml}</div>
          </div>
          <div class="text-right">
            <p class="text-lg font-bold text-red-600">-$${c.totalGasto.toFixed(0)}</p>
            <button onclick="eliminarCompra(${i})" class="text-red-500 text-sm">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>`;
  });

  document.getElementById('listaCompras').innerHTML = 
    html || `<p class="text-gray-400 text-center p-8">Aún no hay compras</p>`;
}

function agregarCompra() {
  const nombre = document.getElementById('compraProducto').value.trim();
  const cantidad = parseFloat(document.getElementById('compraCantidad').value) || 1;
  const precio = parseFloat(document.getElementById('compraPrecio').value);

  if (!nombre || isNaN(precio)) {
    return alert("Completa todos los campos");
  }

  const total = precio * cantidad;

  purchases.push({
    id: generateId(),
    fecha: new Date().toISOString(),
    productos: [{ nombre, cantidad, precio }],
    totalGasto: total
  });

  saveData();
  hideModal('modalCompra');
  renderAll();
}

function eliminarCompra(i) {
  if (confirm("¿Eliminar esta compra?")) {
    purchases.splice(i, 1);
    saveData();
    renderAll();
  }
}
