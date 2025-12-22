'use client'; 

 

import { useState } from 'react'; 

import { useRouter } from 'next/navigation'; 

import Link from 'next/link'; 

import axios from 'axios'; 

import { useForm, SubmitHandler } from 'react-hook-form'; 

 

// 1. Import Zod และ Resolver 

import { z } from 'zod'; 

import { zodResolver } from '@hookform/resolvers/zod'; 

 

// 2. สร้าง Schema Validation ด้วย Zod 

// ข้อดี: กำหนดเงื่อนไขซับซ้อนได้ง่าย และจัดการเรื่อง Type ให้ด้วย 

const productSchema = z.object({ 
  name: z.string().min(1, 'กรุณากรอกชื่อสินค้า'), // ต้องมีอย่างน้อย 1 ตัวอักษร 
  // Coerce input (e.g. from a text/number input) to a number so resolver types match useForm 
  price: z.coerce.number()
    .min(1, 'กรุณากรอกราคา')
    .nonnegative('ราคาต้องไม่เป็นลบ')
    .lt(5000, 'ราคาต้องน้อยกว่า 5000'), // เพิ่มเงื่อนไขว่าต้องน้อยกว่า 5000 
  description: z.string().optional(), // optional คือไม่กรอกก็ได้ (ส่งไปเป็น undefined/empty string) 
}); 

 

// 3. สร้าง Type จาก Schema โดยไม่ต้องเขียน Interface เอง (Zod จัดการให้) 

// type นี้จะมีค่าเท่ากับ { name: string; price: number; description?: string } 

type ProductFormInputs = z.infer<typeof productSchema>; 

 

export default function CreateProduct() { 

  const router = useRouter(); 

  const [serverError, setServerError] = useState<string | null>(null); 

 

  // 4. เชื่อม Zod เข้ากับ useForm ผ่าน resolver 

  const { 

    register, 

    handleSubmit, 

    formState: { errors }, 

  } = useForm<ProductFormInputs>({ 

    resolver: zodResolver(productSchema), // <--- จุดสำคัญอยู่ตรงนี้ 

  }); 

 

  const onSubmit: SubmitHandler<ProductFormInputs> = async (data) => { 

    setServerError(null); 

    try { 

      // data.price จะเป็น number ให้แล้ว เพราะเราใช้ z.coerce.number() 

      await axios.post('http://localhost:3000/products', data); 

      router.push('/product'); 

    } catch (error: any) { 

      const msg = error.response?.data?.message; 

      setServerError(Array.isArray(msg) ? msg.join(', ') : msg || 'Error connecting to server'); 

    } 

  }; 

 

  return ( 
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4 sm:px-6 lg:px-8"> 
      <div className="mx-auto max-w-2xl"> 
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">เพิ่มสินค้าใหม่</h1>
          <p className="text-slate-400">กรอกข้อมูลสินค้าใหม่ของคุณ</p>
        </div>

        {serverError && ( 
          <div className="mb-6 rounded-lg border border-red-600/50 bg-red-600/10 px-4 py-3 text-sm text-red-400"> 
            ⚠️ Server Error: {serverError} 
          </div> 
        )} 

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur p-8 shadow-xl"> 
          <div className="mb-6"> 
            <label className="block text-sm font-semibold text-slate-200 mb-2">ชื่อสินค้า</label> 
            <input 
              type="text" 
              {...register('name')} 
              placeholder="ระบุชื่อสินค้า"
              className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" 
            /> 
            {errors.name && <span className="mt-1 block text-sm text-red-400">⚠️ {errors.name.message}</span>} 
          </div> 

          <div className="mb-6"> 
            <label className="block text-sm font-semibold text-slate-200 mb-2">ราคา (บาท)</label> 
            <input 
              type="number" 
              step="0.01"
              {...register('price')} 
              placeholder="ระบุราคาสินค้า"
              className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" 
            /> 
            {errors.price && <span className="mt-1 block text-sm text-red-400">⚠️ {errors.price.message}</span>} 
          </div> 

          <div className="mb-8"> 
            <label className="block text-sm font-semibold text-slate-200 mb-2">รายละเอียด</label> 
            <textarea 
              {...register('description')} 
              placeholder="ระบุรายละเอียดสินค้า (ไม่บังคับ)"
              rows={4}
              className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 resize-none transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" 
            /> 
            {errors.description && <span className="mt-1 block text-sm text-red-400">⚠️ {errors.description.message}</span>} 
          </div> 
         
          <div className="flex gap-3">
            <button 
              type="submit"
              className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900 shadow-lg hover:shadow-xl"
            >
              บันทึก
            </button> 
            <Link href="/product" className="flex-1">
              <button 
                type="button"
                className="w-full rounded-lg border border-slate-600 px-6 py-3 font-semibold text-slate-300 transition-all hover:bg-slate-700 hover:border-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                ยกเลิก
              </button>
            </Link> 
          </div>
        </form> 
      </div>
    </div> 
  ); 

} 

 