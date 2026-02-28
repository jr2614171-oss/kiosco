function renderDashboard() {

  const totalGastos = purchases.reduce((sum, p) => sum + p.totalGasto, 0);
  const totalIngresos = sales.reduce((sum, s) => sum + s.totalIngreso, 0);
  const ganancia = totalIngresos - totalGastos;
  const valorInventario = products.reduce(
    (sum, p) => sum + (p.stock * p.precioCompra), 0
  );

  document.getElementById('totalGastos').textContent =
    '$' + totalGastos.toFixed(0);

  document.getElementById('totalIngresos').textContent =
    '$' + totalIngresos.toFixed(0);

  document.getElementById('ganancia').textContent =
    '$' + ganancia.toFixed(0);

  document.getElementById('valorInventario').textContent =
    '$' + valorInventario.toFixed(0);

  renderLowStock();
}

function renderLowStock() {
  const low = products.filter(p => p.stock < 5);

  let html = '';

  if (low.length === 0) {
    html = '<p class="text-emerald-600">¡Todo en orden! ✅</p>';
  } else {
    low.forEach(p => {
      html += `
        <div class="bg-red-50 p-4 rounded-2xl">
          <strong>${p.nombre}</strong><br>
          <span class="text-red-600">${p.stock} unidades</span>
        </div>`;
    });
  }

  document.getElementById('lowStock').innerHTML = html;
}