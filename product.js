// كود جلب المنتجات من السيرفر (MongoDB) وعرضها بناءً على القسم
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get('cat');
const catTitle = document.getElementById('cat-title');

if (catTitle) {
    catTitle.innerText = category;
}

async function loadProducts() {
    const displayArea = document.getElementById('products-display');
    if (!displayArea) return;

    try {
        const response = await fetch('https://zafer-backend-production.up.railway.app/all-products');
        if (!response.ok) throw new Error('Network response was not ok');

        const allProducts = await response.json();

        const filtered = allProducts.filter(p => 
            p.category && p.category.toLowerCase() === category.toLowerCase()
        );

        if (filtered.length === 0) {
            displayArea.innerHTML = `<p style="color:white; grid-column: 1/-1; text-align:center;">لا توجد منتجات حالياً.</p>`;
            return;
        }

        displayArea.innerHTML = filtered.map(p => `
            <div class="product-card">
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <span>${p.price} EGP</span>
                <button class="add-to-cart" onclick="viewDetails('${p._id}')" style="display:block; margin: 15px auto; padding: 5px 15px; background: #d4af37; border:none; cursor:pointer;">عرض التفاصيل</button>
            </div>
        `).join('');

    } catch (error) {
        console.error('Error fetching products:', error);
        displayArea.innerHTML = `<p style="color:red; grid-column: 1/-1; text-align:center;">فشل تحميل المنتجات.</p>`;
    }
}

// ركز هنا: الدالة دي لازم تكون برا الـ async function عشان الـ HTML يشوفها
function viewDetails(id) {
    console.log("الـ ID اللي هنبعته لصفحة التفاصيل هو:", id);
    window.location.href = `product-details.html?id=${id}`;
}
function addToWishlist(id, name, price, image) {
    // 1. نجيب القائمة الحالية من الـ LocalStorage أو نعمل واحدة فاضية
    let wishlist = JSON.parse(localStorage.getItem('zafer_wishlist')) || [];

    // 2. نجهز المنتج
    const product = { id, name, price, image };

    // 3. نتأكد إن المنتج مش موجود قبل كدة عشان ميتكررش
    const isExist = wishlist.find(item => item.id === id);
    if (isExist) {
        alert('المنتج موجود بالفعل في السلة!');
        return;
    }

    // 4. نضيف المنتج ونحفظ
    wishlist.push(product);
    localStorage.setItem('zafer_wishlist', JSON.stringify(wishlist));
    alert('تمت الإضافة للسلة بنجاح! 🛒');
}

window.onload = loadProducts;