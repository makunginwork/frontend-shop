'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { useRouter, useParams } from 'next/navigation'; // ใช้ useParams เพื่อดึง id จาก URL

export default function EditPage() {
  const { id } = useParams(); // ดึง id จาก URL (เช่น product/65a123...)
  const router = useRouter();
  const [form, setForm] = useState({ name: '', price: 0, description: '' });

  // ดึงข้อมูลเก่ามาโชว์ก่อน
  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:3000/products/${id}`)
        .then(res => setForm(res.data))
        .catch(err => console.error(err));
    }
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:3000/products/${id}`, {
        ...form,
        price: Number(form.price)
      });
      router.push('/product');
    } catch (error) {
      alert('แก้ไขไม่สำเร็จ');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">แก้ไขสินค้า</h1>
          <p className="text-slate-500">อัปเดตข้อมูลสินค้าของคุณ</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
          <form onSubmit={handleUpdate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">ชื่อสินค้า</label>
              <input 
                type="text" 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                value={form.name} 
                onChange={e => setForm({...form, name: e.target.value})}
                placeholder="กรุณากรอกชื่อสินค้า"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">ราคา (บาท)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                value={form.price} 
                onChange={e => setForm({...form, price: Number(e.target.value)})}
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">รายละเอียด</label>
              <textarea 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                rows={5}
                value={form.description} 
                onChange={e => setForm({...form, description: e.target.value})}
                placeholder="กรุณากรอกรายละเอียดสินค้า"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                type="submit" 
                className="flex-1 bg-blue-600 text-white font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                บันทึกการแก้ไข
              </button>
              <Link href="/product">
                <button 
                  type="button"
                  className="flex-1 border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  ยกเลิก
                </button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}