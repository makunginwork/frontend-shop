'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { useForm, SubmitHandler } from 'react-hook-form';

interface ProductFormInputs {
  name: string;
  price: number;
  description: string;
}

export default function CreateProduct() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormInputs>();

  const onSubmit: SubmitHandler<ProductFormInputs> = async (data) => {
    setServerError(null);
    try {
      // ส่งข้อมูลไปที่ NestJS (ซึ่งจะบันทึกลง MongoDB)
      await axios.post('http://localhost:3000/products', {
        ...data,
        price: Number(data.price) // แปลงเป็นตัวเลขให้ชัวร์ก่อนส่ง
      });
      
      router.push('/product'); // กลับไปหน้ารายการ
    } catch (error: any) {
      const msg = error.response?.data?.message;
      setServerError(Array.isArray(msg) ? msg.join(', ') : msg || 'Error connecting to server');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">เพิ่มสินค้าใหม่</h1>
          <p className="text-slate-500">สร้างสินค้าใหม่ในระบบ</p>
        </div>

        {serverError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 font-medium">⚠️ เกิดข้อผิดพลาด</p>
            <p className="text-red-600 text-sm mt-1">{serverError}</p>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">ชื่อสินค้า</label>
              <input 
                type="text" 
                {...register("name", { required: "กรุณากรอกชื่อสินค้า" })} 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="กรุณากรอกชื่อสินค้า"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                  ✕ {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">ราคา (บาท)</label>
              <input 
                type="number" 
                {...register("price", { required: "กรุณากรอกราคา", validate: { min: (v) => v >= 0 || "ราคาต้องมากกว่าหรือเท่ากับ 0" } })} 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="0"
              />
              {errors.price && (
                <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                  ✕ {errors.price.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">รายละเอียด</label>
              <textarea 
                {...register("description")} 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                rows={5}
                placeholder="กรุณากรอกรายละเอียดสินค้า"
              />
            </div>
            
            <div className="flex gap-4 pt-4">
              <button 
                type="submit" 
                className="flex-1 bg-blue-600 text-white font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                บันทึก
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