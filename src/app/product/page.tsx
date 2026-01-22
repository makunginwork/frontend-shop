'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios'; // ใช้ Axios แทน fetch 
import { Product } from '@/types/product';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [hoveredImageId, setHoveredImageId] = useState<string | null>(null);
  // URL ต้องชี้ไปที่ NestJS ของเรา
  const API_URL = 'http://localhost:3000/products';
  const UPLOADS_URL = 'http://localhost:3000/uploads'; 

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      // ใช้ axios.get จะได้ data ออกมาเลย ไม่ต้องรอ .json()
      const res = await axios.get(API_URL);
      setProducts(res.data); 
    } catch (error) {
      console.error('Error fetching:', error);
    }
  };

  const handleDelete = async (id: string) => { // รับ id เป็น string
    const confirmDelete = confirm('คุณต้องการลบสินค้านี้ใช่หรือไม่?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`); // ส่งคำสั่ง Delete ไปที่ Backend [cite: 62]
      fetchProducts(); // โหลดข้อมูลใหม่
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการลบ');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">รายการสินค้า</h1>
            <p className="text-slate-500">จัดการสินค้าของคุณอย่างเป็นระบบ</p>
          </div>
          <Link href="/product/create">
            <button className="mt-4 sm:mt-0 inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              + เพิ่มสินค้าใหม่
            </button>
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg shadow-sm border border-slate-200">
          <table className="w-full divide-y divide-slate-200 bg-white">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">รูป</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">ชื่อสินค้า</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">ราคา</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">รายละเอียด</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">ไม่มีสินค้า</td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-xs text-slate-600 font-mono relative">
                      <div
                        className="relative inline-block"
                        onMouseEnter={() => setHoveredImageId(p._id)}
                        onMouseLeave={() => setHoveredImageId(null)}
                      >
                        {p.imageUrl ? (
                          <img
                            src={`${UPLOADS_URL}/${p.imageUrl}`}
                            alt={p.name}
                            className="h-12 w-12 object-cover rounded cursor-pointer border border-slate-200"
                          />
                        ) : (
                          <div className="h-12 w-12 rounded border border-slate-200 bg-slate-100 flex items-center justify-center text-xs text-slate-500 font-medium">
                            N/A
                          </div>
                        )}
                        {hoveredImageId === p._id && p.imageUrl && (
                          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[9999] shadow-2xl rounded-lg overflow-hidden bg-white">
                            <img
                              src={`${UPLOADS_URL}/${p.imageUrl}`}
                              alt={p.name}
                              className="max-w-2xl max-h-screen w-auto h-auto object-cover"
                            />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-600 font-mono">{p._id.substring(0, 8)}...</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{p.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-700">฿{p.price}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate">{p.description}</td>
                    <td className="px-6 py-4 text-sm space-x-2 flex">
                      <Link href={`/product/${p._id}`}>
                        <button className="px-3 py-1 rounded bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors font-medium">แก้ไข</button>
                      </Link>
                      <button 
                        onClick={() => handleDelete(p._id)}
                        className="px-3 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200 transition-colors font-medium"
                      >
                        ลบ
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}