const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // تأكد من استدعاء المكتبة

const app = express();

// --- الترتيب هنا مهم جداً ---
app.use(cors()); // لازم يكون قبل الـ Routes والـ GET/POST
app.use(express.json());

// 1. الربط بـ MongoDB Atlas
// استبدل الرابط اللي تحت برابط الـ Connection String بتاعك من Atlas
const dbURI = 'mongodb+srv://badrrateb298_db_user:ZaferStore2026@cluster0.ea4vhaf.mongodb.net/?appName=Cluster0';

mongoose.connect(dbURI)
    .then(() => console.log('Connected to MongoDB Atlas ✅'))
    .catch((err) => console.log('Database Connection Error: ', err));

// 2. تعريف موديل المنتج (Product Model)
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    image: String,
    date: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

// 3. الـ Routes (الطلبات)

// إضافة منتج جديد
app.post('/add-product', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.status(201).json({ message: 'تم إضافة المنتج بنجاح! 🔥' });
    } catch (error) {
        res.status(500).json({ error: 'حصلت مشكلة في الحفظ' });
    }
});
// Route لمسح منتج معين باستخدام الـ ID
app.delete('/delete-product/:id', async (req, res) => {
    try {
        const productId = req.params.id;
        await Product.findByIdAndDelete(productId);
        res.json({ message: 'تم مسح المنتج بنجاح من MongoDB Atlas! 🗑️' });
    } catch (error) {
        res.status(500).json({ error: 'فشل المسح، تأكد من الـ ID' });
    }
});

// جلب كل المنتجات
app.get('/all-products', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'مشكلة في جلب البيانات' });
    }
});

// تشغيل السيرفر
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));