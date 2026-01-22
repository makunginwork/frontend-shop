// สำคัญ: MongoDB ใช้ _id เป็น string ไม่ใช่ number
export interface Product {
    _id: string;
    name: string;
    price: number;
    description?: string; // ใส่ ? เพราะบางทีอาจไม่มีข้อมูล
    imgageUrl?: string;
}