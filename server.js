const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const app = express();
const PORT = 3000;

// 1. SETUP MIDDLEWARE (First thing!)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.use(session({
    secret: 'thaisann-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

// 2. SETUP DATABASE (File-Based for Persistence)
const dbPath = path.join(__dirname, 'data', 'thaisann.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
console.log('✅ Connected to SQLite Database (File)');

// 3. INITIALIZE TABLES (Check & Create)
try {
    db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            firstName TEXT,
            lastName TEXT,
            email TEXT UNIQUE,
            password TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            nameEn TEXT,
            price INTEGER,
            category TEXT,
            image TEXT,
            color TEXT,
            badge TEXT,
            description TEXT,
            stock INTEGER DEFAULT 100,
            is_visible BOOLEAN DEFAULT 1
        );

        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT,
            customer_phone TEXT,
            customer_address TEXT,
            total_price INTEGER,
            status TEXT DEFAULT 'Pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER,
            product_name TEXT,
            quantity INTEGER,
            price INTEGER,
            FOREIGN KEY(order_id) REFERENCES orders(id)
        );
    `);
    console.log('✅ Tables Verified/Created');

    // 4. SEED DATA (Only if empty)
    const currentProducts = db.prepare('SELECT count(*) as count FROM products').get();

    if (currentProducts.count === 0) {
        const seedData = [
            { name: "สร้อยคอเงินลายดอกบัว", nameEn: "Lotus Silver Necklace", price: 2450, category: "silverware", image: "", color: "#c0c0c0", badge: "New", description: "สร้อยคอเงินแท้ 925 ลายดอกบัว งานฝีมือช่างน่าน ละเอียดประณีต" },
            { name: "ต่างหูเงินลายไทย", nameEn: "Thai Pattern Silver Earrings", price: 1280, category: "silverware", image: "", color: "#b8b8b8", badge: null, description: "ต่างหูเงินดีไซน์ร่วมสมัย ผสานลวดลายกระหนกไทย" },
            { name: "แหวนเงินแกะสลัก", nameEn: "Engraved Silver Ring", price: 1890, category: "silverware", image: "", color: "#d4d4d4", badge: null, description: "แหวนเงินแท้ แกะสลักลายประจำยามรอบวง" },
            { name: "กระเป๋าทอมือลายขิด", nameEn: "Hand-Woven Khit Bag", price: 1650, category: "textile", image: "textile-icon", color: "#4a6741", badge: "Best Seller", description: "กระเป๋าผ้าฝ้ายทอลายขิด ทนทานและมีเอกลักษณ์" },
            { name: "ผ้าพันคอไหมมัดหมี่", nameEn: "Mudmee Silk Scarf", price: 3200, category: "textile", image: "textile-icon", color: "#8b5e3c", badge: null, description: "ผ้าพันคอไหมแท้ มัดหมี่ลายโบราณ สีธรรมชาติ" },
            { name: "กำไลข้อมือทองเหลือง", nameEn: "Antique Brass Bangle", price: 890, category: "accessories", image: "accessories-icon", color: "#9e8c6c", badge: null, description: "กำไลทองเหลืองรมดำ สไตล์วินเทจ" },
            { name: "เข็มขัดเงินลายกนก", nameEn: "Kanok Pattern Silver Belt", price: 4500, category: "accessories", image: "accessories-icon", color: "#7a7a8c", badge: null, description: "เข็มขัดเงินแท้ ลายกนกเปลว อ่อนช้อยวิจิตร" },
            { name: "เสื้อคลุมย้อมคราม", nameEn: "Indigo Cotton Jacket", price: 2190, category: "textile", image: "textile-icon", color: "#5c6b8a", badge: "New", description: "เสื้อคลุมผ้าฝ้ายย้อมครามธรรมชาติ ดีไซน์สมัยใหม่" },
            { name: "ปิ่นปักผมเงิน", nameEn: "Silver Hairpin", price: 1200, category: "accessories", image: "accessories-icon", color: "#a9a9a9", badge: null, description: "ปิ่นปักผมเงินแท้ หัวปิ่นรูปดอกบัวตูม" },
            { name: "จี้เงินรูปช้าง", nameEn: "Elephant Silver Pendant", price: 950, category: "silverware", image: "silverware-icon", color: "#cccccc", badge: null, description: "จี้เงินรูปช้างมงคล สื่อถึงความแข็งแรงและบารมี" },
            { name: "ผ้าคลุมไหล่ทอมือ", nameEn: "Handwoven Shawl", price: 1450, category: "textile", image: "textile-icon", color: "#a67c52", badge: null, description: "ผ้าคลุมไหล่ฝ้ายเข็นมือ นุ่มสบาย ระบายอากาศดี" },
            { name: "กำไลเงินชาวเขา", nameEn: "Hill Tribe Silver Bracelet", price: 3200, category: "silverware", image: "silverware-icon", color: "#bfbfbf", badge: null, description: "กำไลเงินแท้ ตอกลายดั้งเดิมแบบฉบับชาวเขา" },
            { name: "เนคไทผ้าไหม", nameEn: "Thai Silk Tie", price: 990, category: "textile", image: "textile-icon", color: "#800020", badge: null, description: "เนคไทผ้าไหมไทย เรียบหรู เหมาะสำหรับออกงาน" },
            { name: "ต่างหูดอกมะลิ", nameEn: "Dok Mali Silver Earrings", price: 850, category: "silverware", image: "silverware-icon", color: "#e0e0e0", badge: null, description: "ต่างหูเงินรูปดอกมะลิซ้อน อ่อนช้อยงดงาม" },
            { name: "ผ้าซิ่นตีนจก", nameEn: "Pha Sin Tin Jok", price: 4500, category: "textile", image: "textile-icon", color: "#c71585", badge: null, description: "ผ้าซิ่นตีนจก ทอประณีต ลวดลายเป็นเอกลักษณ์เฉพาะถิ่น" },
            { name: "สร้อยข้อเท้ากระดิ่ง", nameEn: "Brass Bell Anklet", price: 550, category: "accessories", image: "accessories-icon", color: "#cd7f32", badge: null, description: "สร้อยข้อเท้าทองเหลือง ร้อยกระดิ่งเล็กๆ เสียงไพเราะ" },
            { name: "ย่ามทอมือ", nameEn: "Handwoven Shoulder Bag", price: 590, category: "textile", image: "textile-icon", color: "#8b4513", badge: null, description: "ย่ามสะพายไหล่ ทอมือจากฝ้ายธรรมชาติ สไตล์ล้านนา" },
            { name: "สร้อยข้อมือหินนำโชค", nameEn: "Lucky Stone Bracelet", price: 450, category: "accessories", image: "accessories-icon", color: "#2e8b57", badge: "Popular", description: "สร้อยข้อมือหินแท้ เสริมสิริมงคล ร้อยด้วยเชือกเทียน" },
            { name: "ชุดเครื่องเงินเชียงใหม่", nameEn: "Chiang Mai Silver Set", price: 5500, category: "silverware", image: "silverware-icon", color: "#c0c0c0", badge: "Premium", description: "ชุดเครื่องประดับเงินแท้ ประกอบด้วย สร้อยคอ ต่างหู และกำไล" },
            { name: "ผ้าถุงลายน้ำไหล", nameEn: "Lai Nam Lai Sarong", price: 2800, category: "textile", image: "textile-icon", color: "#1e90ff", badge: null, description: "ผ้าถุงทอลายน้ำไหล เอกลักษณ์เมืองน่าน สีสันสดใส" },
            { name: "แหวนนามสกุลลงยา", nameEn: "Custom Enamel Ring", price: 1500, category: "silverware", image: "silverware-icon", color: "#ffd700", badge: null, description: "แหวนเงินแท้ ลงยาสีราชาวดี สั่งทำตามชื่อนามสกุลได้" },
            { name: "ปิ่นปักผมไม้สัก", nameEn: "Teak Wood Hairpin", price: 350, category: "accessories", image: "accessories-icon", color: "#8b4513", badge: null, description: "ปิ่นปักผมชิ้นเดียว ทำจากไม้สักทอง เรียบง่ายแต่ดูดี" },
            { name: "เสื้อหม้อฮ่อม", nameEn: "Mo Hom Shirt", price: 450, category: "textile", image: "textile-icon", color: "#000080", badge: "Classic", description: "เสื้อม่อฮ่อมแขนสั้น เนื้อผ้าใส่สบาย ระบายอากาศดี" },
            { name: "กำไลนาคแท้", nameEn: "Pink Gold Bangle", price: 3900, category: "accessories", image: "accessories-icon", color: "#ffb6c1", badge: null, description: "กำไลนากแท้ สีชมพูทอง ขัดเงาแวววาว" },
            { name: "กระเป๋าเงินหนังตอกลาย", nameEn: "Leather Carved Wallet", price: 1200, category: "accessories", image: "accessories-icon", color: "#8b0000", badge: null, description: "กระเป๋าสตางค์หนังวัวแท้ ตอกลายไทยวิจิตรบรรจง" },
            { name: "ผ้าขาวม้าทอมือ", nameEn: "Pha Khao Ma", price: 250, category: "textile", image: "textile-icon", color: "#ff4500", badge: null, description: "ผ้าขาวม้าฝ้าย 100% ลายตาราง สีสันสดใส ใช้งานได้สารพัดประโยชน์" }
        ];

        const insert = db.prepare('INSERT INTO products (name, nameEn, price, category, image, color, badge, description) VALUES (@name, @nameEn, @price, @category, @image, @color, @badge, @description)');

        // Use transaction for speed and safety
        const insertMany = db.transaction((products) => {
            for (const p of products) insert.run(p);
        });
        insertMany(seedData);

        console.log(`✅ Seeded ${seedData.length} products`);
    } else {
        console.log(`ℹ️ Database already has ${currentProducts.count} products. Skipping seed.`);
    }

} catch (err) {
    console.error('❌ FATAL ERROR During Init:', err);
    process.exit(1);
}

// 5. UPLOAD CONFIG
const uploadDir = path.join(__dirname, 'assets', 'images', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// 6. ROUTES

// --- Auth ---
app.post('/api/register', async (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    try {
        const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
        if (existing) return res.status(400).json({ error: 'Email exists' });

        const hashed = await bcrypt.hash(password, 10);
        const result = db.prepare('INSERT INTO users (firstName, lastName, email, password) VALUES (?, ?, ?, ?)').run(firstName, lastName, email, hashed);

        req.session.userId = result.lastInsertRowid;
        req.session.userFile = { firstName, lastName, email, id: result.lastInsertRowid };
        res.json({ success: true, user: req.session.userFile });
    } catch (err) { res.status(500).json({ error: 'Error' }); }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    // Check for Admin Login first (Convenience)
    if (email === 'admin@thaisann.com' && password === 'ThaiSann01') {
        req.session.isAdmin = true;
        // Mock user object for frontend
        req.session.userFile = { firstName: 'Admin', lastName: 'User', email: email, isAdmin: true };
        return res.json({ success: true, user: req.session.userFile, isAdmin: true });
    }

    try {
        const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        req.session.userId = user.id;
        req.session.userFile = { firstName: user.firstName, lastName: user.lastName, email: user.email, id: user.id };
        res.json({ success: true, user: req.session.userFile });
    } catch (err) { res.status(500).json({ error: 'Error' }); }
});

app.post('/api/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true });
});

app.get('/api/me', (req, res) => {
    res.json({
        loggedIn: !!req.session.userId,
        user: req.session.userFile,
        isAdmin: !!req.session.isAdmin
    });
});

// --- Admin ---
const requireAdmin = (req, res, next) => {
    if (req.session.isAdmin) next();
    else res.status(401).json({ error: 'Unauthorized' });
};

app.post('/api/admin/login', (req, res) => {
    const { email, password } = req.body;
    console.log('Admin Login Attempt:', { email, password }); // DEBUG LOG

    if (email === 'admin@thaisann.com' && password === 'ThaiSann01') {
        req.session.isAdmin = true;
        console.log('Admin Login Success');
        res.json({ success: true });
    } else {
        console.log('Admin Login Failed: Invalid Credentials');
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

app.get('/api/admin/orders', requireAdmin, (req, res) => {
    const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
    for (const o of orders) {
        o.items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id);
    }
    res.json(orders);
});

app.post('/api/admin/upload', requireAdmin, upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file' });
    res.json({ success: true, imageUrl: `assets/images/uploads/${req.file.filename}` });
});

app.post('/api/admin/products', requireAdmin, (req, res) => {
    const { name, nameEn, price, category, description, badge, image } = req.body;
    const result = db.prepare('INSERT INTO products (name, nameEn, price, category, description, badge, image, color, is_visible) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)')
        .run(name, nameEn, price, category, description, badge, image || 'silverware-icon', '#cccccc');
    res.json({ success: true });
});

app.get('/api/admin/products', requireAdmin, (req, res) => {
    res.json(db.prepare('SELECT * FROM products').all());
});

app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
    db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
    res.json({ success: true });
});

app.put('/api/admin/products/:id/toggle', requireAdmin, (req, res) => {
    const current = db.prepare('SELECT is_visible FROM products WHERE id = ?').get(req.params.id);
    db.prepare('UPDATE products SET is_visible = ? WHERE id = ?').run(current.is_visible ? 0 : 1, req.params.id);
    res.json({ success: true });
});

// --- Public Shop ---
app.get('/api/products', (req, res) => {
    res.json(db.prepare('SELECT * FROM products WHERE is_visible = 1').all());
});

app.get('/api/products/:id', (req, res) => {
    const p = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
    res.json(p);
});

app.post('/api/orders', (req, res) => {
    const { customer, items, total } = req.body;
    const info = db.prepare('INSERT INTO orders (customer_name, customer_phone, customer_address, total_price) VALUES (?, ?, ?, ?)')
        .run(customer.name, customer.phone, customer.address, total);

    const stmt = db.prepare('INSERT INTO order_items (order_id, product_name, quantity, price) VALUES (?, ?, ?, ?)');
    for (const item of items) {
        stmt.run(info.lastInsertRowid, item.name, item.quantity, item.price);
    }
    res.json({ success: true, orderId: info.lastInsertRowid });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
