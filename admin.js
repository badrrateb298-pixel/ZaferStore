// وظيفة حفظ المنتج وإرساله للسيرفر
async function saveProduct() {
    const name = document.getElementById('pName').value;
    const price = document.getElementById('pPrice').value;
    const category = document.getElementById('pCat').value;
    const image = document.getElementById('pImg').value;

    if (!name || !price || !image) {
        alert('يرجى ملء جميع البيانات الأساسية');
        return;
    }

    const productData = {
        name: name,
        price: Number(price),
        category: category,
        image: image
    };

    try {
        const response = await fetch('https://zafer-backend-production.up.railway.app/add-product', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });

        const result = await response.json();

        if (response.ok) {
            alert('تم إضافة المنتج لـ MongoDB Atlas بنجاح! 🔥');
            document.getElementById('pName').value = '';
            document.getElementById('pPrice').value = '';
            document.getElementById('pImg').value = '';
        } else {
            alert('خطأ: ' + (result.error || 'فشلت عملية الحفظ'));
        }
    } catch (error) {
        console.error('Error:', error);
        alert('السيرفر غير متصل');
    }
} // <--- هنا قفلنا دالة الحفظ صح

// وظيفة المسح (دالة منفصلة تماماً)
async function deleteProduct(id) {
    if (confirm('هل أنت متأكد من مسح هذا المنتج؟')) {
        try {
            // ركز هنا: غيرنا الرابط ليكون مطابق للي في app.js
            const response = await fetch(`https://zafer-backend-production.up.railway.app/delete-product/${id}`, {
                method: 'DELETE'
            });

            const result = await response.json();
            
            if (response.ok) {
                alert(result.message);
                location.reload(); 
            } else {
                alert('فشل المسح من السيرفر');
            }
            
        } catch (error) {
            console.error('Fetch Error:', error);
            alert('تأكد من تشغيل السيرفر (node app.js)');
        }
    }

}
// دالة لجلب المنتجات وعرضها في لوحة التحكم
async function loadAdminProducts() {
    const listArea = document.getElementById('admin-products-list');
    if (!listArea) return;

    try {
        const response = await fetch('https://zafer-backend-production.up.railway.app/all-products');
        const products = await response.json();

        listArea.innerHTML = products.map(p => `
            <div style="background: #1a1a1a; padding: 15px; border-radius: 8px; display: flex; align-items: center; justify-content: space-between; border: 1px solid #333;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <img src="${p.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                    <div>
                        <h4 style="margin: 0; color: white;">${p.name}</h4>
                        <small style="color: #888;">${p.category}</small>
                    </div>
                </div>
                <button onclick="deleteProduct('${p._id}')" style="background: #ff4d4d; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">
                    <i class="fas fa-trash"></i> مسح المنتج
                </button>
            </div>
        `).join('');

    } catch (error) {
        console.error("خطأ في تحميل منتجات الداشبورد:", error);
    }
}

// دالة لجلب المنتجات وعرضها في لوحة التحكم
async function loadAdminProducts() {
    const listArea = document.getElementById('admin-products-list');
    if (!listArea) return;

    try {
        const response = await fetch('https://zafer-backend-production.up.railway.app/all-products');
        const products = await response.json();

        listArea.innerHTML = products.map(p => `
            <div style="background: #1a1a1a; padding: 15px; border-radius: 8px; display: flex; align-items: center; justify-content: space-between; border: 1px solid #333;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <img src="${p.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                    <div>
                        <h4 style="margin: 0; color: white;">${p.name}</h4>
                        <small style="color: #888;">${p.category}</small>
                    </div>
                </div>
                <button onclick="deleteProduct('${p._id}')" style="background: #ff4d4d; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">
                    <i class="fas fa-trash"></i> مسح المنتج
                </button>
            </div>
        `).join('');

    } catch (error) {
        console.error("خطأ في تحميل منتجات الداشبورد:", error);
    }
}
// دالة لجلب المنتجات وعرضها في لوحة التحكم
async function loadAdminProducts() {
    const listArea = document.getElementById('admin-products-list');
    if (!listArea) return;

    try {
        const response = await fetch('https://zafer-backend-production.up.railway.app/all-products');
        const products = await response.json();

        listArea.innerHTML = products.map(p => `
            <div style="background: #1a1a1a; padding: 15px; border-radius: 8px; display: flex; align-items: center; justify-content: space-between; border: 1px solid #333;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <img src="${p.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                    <div>
                        <h4 style="margin: 0; color: white;">${p.name}</h4>
                        <small style="color: #888;">${p.category}</small>
                    </div>
                </div>
                <button onclick="deleteProduct('${p._id}')" style="background: #ff4d4d; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">
                    <i class="fas fa-trash"></i> مسح المنتج
                </button>
            </div>
        `).join('');

    } catch (error) {
        console.error("خطأ في تحميل منتجات الداشبورد:", error);
    }
}

// دالة لجلب المنتجات وعرضها في لوحة التحكم
async function loadAdminProducts() {
    const listArea = document.getElementById('admin-products-list');
    if (!listArea) return;

    try {
        const response = await fetch('https://zafer-backend-production.up.railway.app/all-products');
        const products = await response.json();

        listArea.innerHTML = products.map(p => `
            <div style="background: #1a1a1a; padding: 15px; border-radius: 8px; display: flex; align-items: center; justify-content: space-between; border: 1px solid #333;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <img src="${p.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                    <div>
                        <h4 style="margin: 0; color: white;">${p.name}</h4>
                        <small style="color: #888;">${p.category}</small>
                    </div>
                </div>
                <button onclick="deleteProduct('${p._id}')" style="background: #ff4d4d; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;">
                    <i class="fas fa-trash"></i> مسح المنتج
                </button>
            </div>
        `).join('');

    } catch (error) {
        console.error("خطأ في تحميل منتجات الداشبورد:", error);
    }
}

// تشغيل الدالة أول ما الصفحة تفتح
async function deleteProduct(id) {
    if (confirm('هل أنت متأكد من مسح هذا المنتج؟')) {
        try {
            const response = await fetch(`https://zafer-backend-production.up.railway.app/delete-product/${id}`, {
                method: 'DELETE'
            });
            const result = await response.json();
            if (response.ok) {
                alert(result.message);
                loadAdminProducts(); // عشان القائمة تتحدث فوراً والمنتج يختفي
            }
        } catch (error) {
            console.error('Error:', error);
            alert('فشل الاتصال بالسيرفر');
        }
    }
}
async function loadAdminProducts() {
    const listArea = document.getElementById('admin-products-list');
    if (!listArea) return;

    try {
        const response = await fetch('https://zafer-backend-production.up.railway.app/all-products');
        const products = await response.json();

        listArea.innerHTML = products.map(p => `
            <div style="background: #222; padding: 10px; margin-bottom: 10px; border-radius: 5px; display: flex; justify-content: space-between; align-items: center; border: 1px solid #444;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="${p.image}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
                    <span style="color: white;">${p.name}</span>
                </div>
                <button onclick="deleteProduct('${p._id}')" style="background: #ff4444; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">
                    حذف
                </button>
            </div>
        `).join('');
    } catch (error) {
        console.error("خطأ في التحميل:", error);
    }
}
window.onload = loadAdminProducts;
