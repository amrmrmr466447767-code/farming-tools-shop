const products = [
    { id: 1, name: "مجرفة زراعية", price: 95, category: "tools", img: "imgs/shovel.jpg" },
    { id: 2, name: "بذور طماطم", price: 35, category: "seeds", img: "imgs/Tomato.jpg" },
    { id: 3, name: "رشاش زراعي", price: 180, category: "irrigation", img: "imgs/sprinkler.jpg" },
    { id: 4, name: "مقص تقليم", price: 75, category: "garden", img: "imgs/shears.jpg" },
    { id: 5, name: "قفازات", price: 28, category: "safety", img: "imgs/gloves.jpg" },
    { id: 6, name: "بذور جرجير", price: 25, category: "seeds", img: "imgs/Arugula.jpg" },
    { id: 7, name: "قالب كوكوبيت", price: 145, category: "seeds", img: "imgs/Cocopeat.jpg" },
    { id: 8, name: "بذور شبت", price: 22, category: "seeds", img: "imgs/Dill.jpg" }
];

let cart = [];
let selectedCategory = 'all';

// عرض المنتجات
function displayProducts() {
    const productList = document.getElementById('product-list');
    const filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter(product => product.category === selectedCategory);

    if (!filteredProducts.length) {
        productList.innerHTML = `<p class="no-products">لا توجد منتجات في هذا القسم حالياً.</p>`;
        return;
    }

    productList.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price} ج.م</p>
            <button class="add-btn" onclick="addToCart(${product.id})">أضف للسلة</button>
        </div>
    `).join('');
}

function filterCategory(category) {
    selectedCategory = category;
    document.querySelectorAll('#category-filters .cat-card').forEach(card => {
        card.classList.toggle('active', card.dataset.category === category);
    });
    displayProducts();
}

// إضافة للسلة
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartUI();
}

// تحديث الواجهة
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = cart.map(item => `
        <div style="border-bottom: 1px solid #ddd; padding: 10px 0;">
            <p>${item.name} - ${item.price} ج.م</p>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('total-price').innerText = total;
}

// فتح وإغلاق السلة
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

displayProducts();