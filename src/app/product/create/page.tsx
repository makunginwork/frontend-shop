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
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormInputs>();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const onSubmit: SubmitHandler<ProductFormInputs> = async (data) => {
    setServerError(null);
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('price', String(data.price));
      formData.append('description', data.description);
      if (imageFile) {
        formData.append('image', imageFile);
      }

      await axios.post('http://localhost:3000/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      router.push('/product');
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
                style={{ color: '#1e293b' }}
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
                style={{ color: '#1e293b' }}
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
                style={{ color: '#1e293b' }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">รูปภาพสินค้า</label>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                {imagePreview ? (
                  <div className="space-y-4">
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="w-full px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium"
                    >
                      ลบรูป
                    </button>
                  </div>
                ) : (
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                      id="image-input"
                    />
                    <label htmlFor="image-input" className="cursor-pointer">
                      <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                        <path d="M28 8H12a4 4 0 00-4 4v20a4 4 0 004 4h24a4 4 0 004-4V20m-6-12l-3.172-3.172a2 2 0 00-2.828 0L28 8m0 0l6 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <p className="mt-2 text-sm text-slate-600">
                        <span className="font-medium text-blue-600 hover:text-blue-700">คลิกเพื่อเลือกรูป</span>
                      </p>
                      <p className="text-xs text-slate-500 mt-1">PNG, JPG, GIF (ไม่เกิน 5MB)</p>
                    </label>
                  </div>
                )}
              </div>
            </div>

            <div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                บันทึก
              </button>
              <Link href="/product" className="block mt-2">
                <button 
                  type="button"
                  className="w-full border border-slate-300 text-slate-700 font-medium py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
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