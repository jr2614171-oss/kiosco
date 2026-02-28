function showTab(tab) {

  document.querySelectorAll('.tab-content')
    .forEach(el => el.classList.remove('active'));

  document.getElementById(tab)
    .classList.add('active');

  renderAll();
}

function showModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function hideModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderAll() {
  renderProductos();
  renderCompras();
  renderVentas();
  renderDashboard();
}