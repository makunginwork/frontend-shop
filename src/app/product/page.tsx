'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { Product } from '@/types/product';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [hoveredImageId, setHoveredImageId] = useState<string | null>(null);
  
  // --- [เพิ่ม State สำหรับ Filters] ---
  const [filters, setFilters] = useState({
    keyword: '',
    minPrice: '',
    maxPrice: '',
    sort: ''
  });

  const API_URL = 'http://localhost:3000/products';
  const UPLOADS_URL = 'http://localhost:3000/uploads';

  // ปรับฟังก์ชัน fetch ให้รองรับ Query Parameters
  const fetchProducts = useCallback(async () => {
    try {
      const res = await axios.get(API_URL, {
        params: {
          keyword: filters.keyword || undefined,
          minPrice: filters.minPrice || undefined,
          maxPrice: filters.maxPrice || undefined,
          sort: filters.sort || undefined,
        }
      });
      setProducts(res.data);
    } catch (error) {
      console.error('Error fetching:', error);
    }
  }, [filters]);

  // โหลดข้อมูลเมื่อ Filters เปลี่ยนแปลง
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 500); // Debounce 0.5 วินาที เพื่อไม่ให้ยิง API รัวเกินไปขณะพิมพ์

    return () => clearTimeout(delayDebounceFn);
  }, [fetchProducts]);

  const handleDelete = async (id: string) => {
    if (!confirm('คุณต้องการลบสินค้านี้ใช่หรือไม่?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการลบ');
    }
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">รายการสินค้า</h1>
            <p className="text-slate-500">จัดการสินค้าของคุณอย่างเป็นระบบ</p>
          </div>
          <Link href="/product/create">
            <button className="mt-4 sm:mt-0 inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-all">
              + เพิ่มสินค้าใหม่
            </button>
          </Link>
        </div>

        {/* --- [Search & Filter Section] --- */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200"
        style={{ color: '#1e293b' }}>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">ค้นหาชื่อสินค้า</label>
            <input
              type="text"
              name="keyword"
              placeholder="พิมพ์ชื่อสินค้า..."
              value={filters.keyword}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">ราคาต่ำสุด</label>
              <input
                type="number"
                name="minPrice"
                placeholder="0"
                value={filters.minPrice}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">ราคาสูงสุด</label>
              <input
                type="number"
                name="maxPrice"
                placeholder="99999"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">เรียงลำดับตาม</label>
            <select
              name="sort"
              value={filters.sort}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white"
            >
              <option value="">ล่าสุด</option>
              <option value="price_asc">ราคาน้อยไปมาก</option>
              <option value="price_desc">ราคามากไปน้อย</option>
            </select>
          </div>
          <div className="flex items-end">
            <button 
              onClick={() => setFilters({ keyword: '', minPrice: '', maxPrice: '', sort: '' })}
              className="w-full px-3 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
            >
              ล้างตัวกรอง
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto rounded-xl shadow-sm border border-slate-200">
          <table className="w-full divide-y divide-slate-200 bg-white">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">รูป</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">ชื่อสินค้า</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">ราคา</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">รายละเอียด</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center">
                      <span className="text-4xl mb-2">🔍</span>
                      <p>ไม่พบสินค้าที่ตรงตามเงื่อนไข</p>
                    </div>
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div 
                        className="relative h-12 w-12 group"
                        onMouseEnter={() => setHoveredImageId(p._id)}
                        onMouseLeave={() => setHoveredImageId(null)}
                      >
                        {p.imageUrl ? (
                          <img
                            src={`${UPLOADS_URL}/${p.imageUrl}`}
                            alt={p.name}
                            className="h-full w-full object-cover rounded-lg border border-slate-200 shadow-sm"
                          />
                        ) : (
                          <div className="h-full w-full rounded-lg border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-[10px] text-slate-400">
                            No Img
                          </div>
                        )}
                        {/* Preview Modal */}
                        {hoveredImageId === p._id && p.imageUrl && (
                          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 p-2 bg-white rounded-2xl shadow-2xl border border-slate-200">
                            <img
                              src={`${UPLOADS_URL}/${p.imageUrl}`}
                              alt={p.name}
                              className="max-w-[400px] max-h-[400px] rounded-xl object-contain"
                            />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">ID: {p._id.substring(0, 8)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">
                      ฿{Number(p.price).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate">
                      {p.description || '-'}
                    </td>
                    <td className="px-6 py-4 text-center space-x-2 whitespace-nowrap">
                      <Link href={`/product/${p._id}`}>
                        <button className="px-4 py-1.5 rounded-md bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all text-sm font-medium">
                          แก้ไข
                        </button>
                      </Link>
                      <button 
                        onClick={() => handleDelete(p._id)}
                        className="px-4 py-1.5 rounded-md bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all text-sm font-medium"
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