// Gestión de Ventas

function renderVentas() {
  let html = '';

  sales.forEach((v, i) => {
    const productosHtml = v.productos.map(p => 
      `<span class="bg-gray-100 px-2 py-1 rounded text-sm">${p.nombre} (x${p.cantidad})</span>`
    ).join('');

    html += `
      <div class="bg-white p-4 rounded-2xl shadow-sm border">
        <div class="flex justify-between items-start">
          <div>
            <p class="font-semibold">${formatDate(v.fecha)}</p>
            <div class="flex gap-2 mt-2 flex-wrap">${productosHtml}</div>
          </div>
          <div class="text-right">
            <p class="text-lg font-bold text-green-600">+$${v.totalIngreso.toFixed(0)}</p>
            <button onclick="eliminarVenta(${i})" class="text-red-500 text-sm">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>`;
  });

  document.getElementById('listaVentas').innerHTML = 
    html || `<p class="text-gray-400 text-center p-8">Aún no hay ventas</p>`;
}

function agregarVenta() {
  const nombre = document.getElementById('ventaProducto').value.trim();
  const cantidad = parseFloat(document.getElementById('ventaCantidad').value) || 1;
  const precio = parseFloat(document.getElementById('ventaPrecio').value);

  if (!nombre || isNaN(precio)) {
    return alert("Completa todos los campos");
  }

  const total = precio * cantidad;

  sales.push({
    id: generateId(),
    fecha: new Date().toISOString(),
    productos: [{ nombre, cantidad, precio }],
    totalIngreso: total
  });

  saveData();
  hideModal('modalVenta');
  renderAll();
}

function eliminarVenta(i) {
  if (confirm("¿Eliminar esta venta?")) {
    sales.splice(i, 1);
    saveData();
    renderAll();
  }
}
