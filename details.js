const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

async function getProductDetails() {
    try {
        const response = await fetch('https://zafer-backend-production.up.railway.app/all-products');
        const allProducts = await response.json();

        const product = allProducts.find(p => p._id === productId);

        if (product) {
            document.getElementById('detail-img').src = product.image;
            document.getElementById('detail-name').innerText = product.name;
            document.getElementById('detail-price').innerText = product.price + " EGP";
            
            const orderBtn = document.getElementById('order-btn');
            if(orderBtn) {
                orderBtn.onclick = () => {
                    const msg = `أريد طلب: ${product.name} بسعر ${product.price}`;
                    window.open(`https://wa.me/201555444497?text=${encodeURIComponent(msg)}`);
                };
            }

            // إضافة زرار السلة هنا عشان الـ product يكون معرف
            const content = document.getElementById('product-content');
            if (content && !document.getElementById('add-to-wish')) {
                const wishBtn = document.createElement('button');
                wishBtn.id = 'add-to-wish';
                wishBtn.innerText = "إضافة للسلة 🛒";
                wishBtn.style = "margin-top:20px; padding:10px; background:#d4af37; border:none; cursor:pointer; color:white; border-radius:5px;";
                
                // هنا الـ product معرف تماماً
                wishBtn.onclick = () => addToWishlist(product._id, product.name, product.price, product.image);
                content.appendChild(wishBtn);
            }

        } else {
            document.body.innerHTML = "<h2>المنتج غير موجود</h2>";
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

// دالة السلة لازم تكون برا خالص
function addToWishlist(id, name, price, image) {
    let wishlist = JSON.parse(localStorage.getItem('zafer_wishlist')) || [];
    if (wishlist.find(item => item.id === id)) {
        alert('المنتج موجود بالفعل!');
        return;
    }
    wishlist.push({ id, name, price, image });
    localStorage.setItem('zafer_wishlist', JSON.stringify(wishlist));
    alert('تمت الإضافة للسلة! 🛒');
}

window.onload = getProductDetails;