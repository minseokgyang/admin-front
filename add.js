const STORAGE_KEY = 'products';

    document.getElementById('addProductForm').addEventListener('submit', e => {
        e.preventDefault();
        
        const category = document.getElementById('category').value;
        const brand = document.getElementById('brand').value.trim(); 
        const product = document.getElementById('productName').value.trim();
        
        // >>>>> /[^\d]/,g '' <<<< 이거 찾아내는데 꽤 오래걸렸네요.....
        const price = Number(document.getElementById('price'). value.replace(/[^\d]/g,''));

        const items = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        items.push({category, brand, product, price});
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

        location.href = 'index.html';
    })