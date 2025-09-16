// 제품데이터

const STORAGE_KEY = 'products';
const BASE_PRODUCTS = [
  { category: "상의", brand: 'Supreme', product: '슈프림 박스로고 후드티', price: 390000 },
  { category: "하의", brand: 'DIESEL', product: '디젤 트랙 팬츠', price: 188000 },
  { category: "신발", brand: 'Nike', product: '에어포스 1', price: 137000 },
  { category: "패션잡화", brand: 'Music&Goods', product: '빵빵이 키링', price: 29000 },
  //...
];

 // 제품 테이블에 데이터 추가
const tableBody = document.getElementById('product_data_Table');
// 다크모드 토글
const darkModeToggle = document.getElementById('darkModeToggle');



function loadAdded() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function formatPrice(n) {
  return Number(n).toLocaleString() + '원';
}

function renderTable() {
  const allProducts = [...BASE_PRODUCTS, ...loadAdded()];
  tableBody.innerHTML = '';

  allProducts.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.category || ''}</td>
      <td>${item.brand || ''}</td>
      <td>${item.product || ''}</td>
      <td>${formatPrice(item.price)}</td>
    `;
    tableBody.appendChild(tr);
  });
}



let theme = localStorage.getItem('theme') || 'light';
setTheme(theme);

darkModeToggle.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    setTheme(theme);
    localStorage.setItem('theme', theme);
});

function setTheme(mode){
    document.body.setAttribute('data-bs-theme', mode);
    darkModeToggle.textContent = mode === 'dark' ? '라이트모드' : ' 다크모드';
}


renderTable();
