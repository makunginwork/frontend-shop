'use client'; 

 

import { useState, useEffect } from 'react'; 

import Link from 'next/link'; 

import { Product } from '@/types/product'; // เรียกใช้ Interface กลาง 

 

export default function ProductList() { 

  const [products, setProducts] = useState<Product[]>([]); 

  const API_URL = 'http://localhost:3000/products'; 

 

  useEffect(() => { 

    fetchProducts(); 

  }, []); 

 

  const fetchProducts = async () => { 

    try { 

      const res = await fetch(API_URL); 

      const data = await res.json(); 

      setProducts(data); 

    } catch (error) { 

      console.error('Error fetching:', error); 

    } 

  }; 

 

  const handleDelete = async (id: number) => { 

    const confirmDelete = confirm('คุณต้องการลบสินค้านี้ใช่หรือไม่?'); 

    if (!confirmDelete) return; 

 

    try { 

      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' }); 

      if (res.ok) { 

        fetchProducts(); // โหลดข้อมูลใหม่ 

      } else { 

        alert('ลบไม่สำเร็จ'); 

      } 

    } catch (error) { 

      alert('เกิดข้อผิดพลาด'); 

    } 

  }; 

 

  return ( 
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4 sm:px-6 lg:px-8"> 
      <div className="mx-auto max-w-6xl"> 
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">รายการสินค้า</h1>
            <p className="text-slate-400">จัดการและติดตามสินค้าของคุณ</p>
          </div>
          <Link href="/product/create"> 
            <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900 shadow-lg hover:shadow-xl">+ เพิ่มสินค้าใหม่</button> 
          </Link> 
        </div>
        <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur shadow-xl"> 
          <table className="w-full"> 
            <thead className="border-b border-slate-700 bg-slate-800/80"> 
              <tr> 
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">ID</th> 
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">ชื่อสินค้า</th> 
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">ราคา</th> 
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-200">รายละเอียด</th> 
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-200">จัดการ</th> 
              </tr> 
            </thead> 
            <tbody className="divide-y divide-slate-700"> 
              {products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    ไม่มีสินค้า กรุณาเพิ่มสินค้าใหม่
                  </td>
                </tr>
              ) : (
                products.map((p) => ( 
                  <tr key={p.id} className="hover:bg-slate-700/50 transition-colors"> 
                    <td className="px-6 py-4 text-sm text-slate-300">{p.id}</td> 
                    <td className="px-6 py-4 text-sm font-medium text-white">{p.name}</td> 
                    <td className="px-6 py-4 text-sm text-slate-300">฿{p.price.toFixed(2)}</td> 
                    <td className="px-6 py-4 text-sm text-slate-400 truncate">{p.description || 'ไม่มีรายละเอียด'}</td> 
                    <td className="px-6 py-4 text-center"> 
                      <div className="flex items-center justify-center gap-2">
                        <Link href={`/product/${p.id}`}>
                          <button className="inline-flex items-center rounded-md bg-blue-600/20 px-3 py-1.5 text-sm font-medium text-blue-400 transition-all hover:bg-blue-600/30 focus:outline-none focus:ring-2 focus:ring-blue-400">แก้ไข</button>
                        </Link>
                        <button onClick={() => handleDelete(p.id)} className="inline-flex items-center rounded-md bg-red-600/20 px-3 py-1.5 text-sm font-medium text-red-400 transition-all hover:bg-red-600/30 focus:outline-none focus:ring-2 focus:ring-red-400">ลบ</button> 
                      </div>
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

 