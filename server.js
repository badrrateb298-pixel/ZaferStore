const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// الربط بـ MongoDB Atlas
mongoose.connect('رابط_الاتصال_الخاص_بك_هنا');

// تعريف شكل المنتج (Schema)
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    image: String
});

const Product = mongoose.model('Product', productSchema);

// API لإضافة منتج جديد
app.post('/add-product', async (req, res) => {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.send({ message: "تم حفظ المنتج بنجاح في Atlas!" });
});

// API لجلب كل المنتجات
app.get('/products', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

app.listen(3000, () => console.log("Server is running on port 3000"));