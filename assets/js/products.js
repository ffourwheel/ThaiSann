/* ========================================
   ThaiSann — Product Data
   ======================================== */

const products = [
    // --- Silverware ---
    {
        id: 1,
        name: "สร้อยคอเงินลายดอกบัว",
        nameEn: "Lotus Silver Necklace",
        price: 2450,
        category: "silverware",
        image: "silverware-icon",
        color: "#c0c0c0",
        badge: "New",
        description: "สร้อยคอเงินแท้ 925 ลายดอกบัว งานฝีมือช่างน่าน ละเอียดประณีต"
    },
    {
        id: 2,
        name: "ต่างหูเงินลายไทย",
        nameEn: "Thai Pattern Silver Earrings",
        price: 1280,
        category: "silverware",
        image: "silverware-icon",
        color: "#b8b8b8",
        description: "ต่างหูเงินดีไซน์ร่วมสมัย ผสานลวดลายกระหนกไทย"
    },
    {
        id: 3,
        name: "แหวนเงินแกะสลัก",
        nameEn: "Engraved Silver Ring",
        price: 1890,
        category: "silverware",
        image: "silverware-icon",
        color: "#d4d4d4",
        description: "แหวนเงินแท้ แกะสลักลายประจำยามรอบวง"
    },
    {
        id: 10,
        name: "จี้เงินรูปช้าง",
        nameEn: "Elephant Silver Pendant",
        price: 950,
        category: "silverware",
        image: "silverware-icon",
        color: "#cccccc",
        description: "จี้เงินรูปช้างมงคล สื่อถึงความแข็งแรงและบารมี"
    },
    {
        id: 12,
        name: "กำไลเงินชาวเขา",
        nameEn: "Hill Tribe Silver Bracelet",
        price: 3200,
        category: "silverware",
        image: "silverware-icon",
        color: "#bfbfbf",
        description: "กำไลเงินแท้ ตอกลายดั้งเดิมแบบฉบับชาวเขา"
    },
    {
        id: 14,
        name: "ต่างหูดอกมะลิ",
        nameEn: "Dok Mali Silver Earrings",
        price: 850,
        category: "silverware",
        image: "silverware-icon",
        color: "#e0e0e0",
        description: "ต่างหูเงินรูปดอกมะลิซ้อน อ่อนช้อยงดงาม"
    },

    // --- Textile ---
    {
        id: 4,
        name: "กระเป๋าทอมือลายขิด",
        nameEn: "Hand-Woven Khit Bag",
        price: 1650,
        category: "textile",
        image: "textile-icon",
        color: "#4a6741",
        badge: "Best Seller",
        description: "กระเป๋าผ้าฝ้ายทอลายขิด ทนทานและมีเอกลักษณ์"
    },
    {
        id: 5,
        name: "ผ้าพันคอไหมมัดหมี่",
        nameEn: "Mudmee Silk Scarf",
        price: 3200,
        category: "textile",
        image: "textile-icon",
        color: "#8b5e3c",
        description: "ผ้าพันคอไหมแท้ มัดหมี่ลายโบราณ สีธรรมชาติ"
    },
    {
        id: 8,
        name: "เสื้อคลุมย้อมคราม",
        nameEn: "Indigo Cotton Jacket",
        price: 2190,
        category: "textile",
        image: "textile-icon",
        color: "#5c6b8a",
        badge: "New",
        description: "เสื้อคลุมผ้าฝ้ายย้อมครามธรรมชาติ ดีไซน์สมัยใหม่"
    },
    {
        id: 11,
        name: "ผ้าคลุมไหล่ทอมือ",
        nameEn: "Handwoven Shawl",
        price: 1450,
        category: "textile",
        image: "textile-icon",
        color: "#a67c52",
        description: "ผ้าคลุมไหล่ฝ้ายเข็นมือ นุ่มสบาย ระบายอากาศดี"
    },
    {
        id: 13,
        name: "เนคไทผ้าไหม",
        nameEn: "Thai Silk Tie",
        price: 990,
        category: "textile",
        image: "textile-icon",
        color: "#800020",
        description: "เนคไทผ้าไหมไทย เรียบหรู เหมาะสำหรับออกงาน"
    },
    {
        id: 15,
        name: "ผ้าซิ่นตีนจก",
        nameEn: "Pha Sin Tin Jok",
        price: 4500,
        category: "textile",
        image: "textile-icon",
        color: "#c71585",
        description: "ผ้าซิ่นตีนจก ทอประณีต ลวดลายเป็นเอกลักษณ์เฉพาะถิ่น"
    },

    // --- Accessories ---
    {
        id: 6,
        name: "กำไลข้อมือทองเหลือง",
        nameEn: "Antique Brass Bangle",
        price: 890,
        category: "accessories",
        image: "accessories-icon",
        color: "#9e8c6c",
        description: "กำไลทองเหลืองรมดำ สไตล์วินเทจ"
    },
    {
        id: 7,
        name: "เข็มขัดเงินลายกนก",
        nameEn: "Kanok Pattern Silver Belt",
        price: 4500,
        category: "accessories",
        image: "accessories-icon",
        color: "#7a7a8c",
        description: "เข็มขัดเงินแท้ ลายกนกเปลว อ่อนช้อยวิจิตร"
    },
    {
        id: 9,
        name: "ปิ่นปักผมเงิน",
        nameEn: "Silver Hairpin",
        price: 1200,
        category: "accessories",
        image: "accessories-icon",
        color: "#a9a9a9",
        description: "ปิ่นปักผมเงินแท้ หัวปิ่นรูปดอกบัวตูม"
    },
    {
        id: 16,
        name: "สร้อยข้อเท้ากระดิ่ง",
        nameEn: "Brass Bell Anklet",
        price: 550,
        category: "accessories",
        image: "accessories-icon",
        color: "#cd7f32",
        description: "สร้อยข้อเท้าทองเหลือง ร้อยกระดิ่งเล็กๆ เสียงไพเราะ"
    }
];

// Helper to find product by ID
function getProductById(id) {
    return products.find(p => p.id == id);
}

// Helper to get products by category
function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
}
