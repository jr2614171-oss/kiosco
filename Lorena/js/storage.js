let products = [];
let purchases = [];
let sales = [];

function loadData() {
  products = JSON.parse(localStorage.getItem('products') || '[]');
  purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
  sales = JSON.parse(localStorage.getItem('sales') || '[]');
}

function saveData() {
  localStorage.setItem('products', JSON.stringify(products));
  localStorage.setItem('purchases', JSON.stringify(purchases));
  localStorage.setItem('sales', JSON.stringify(sales));
}