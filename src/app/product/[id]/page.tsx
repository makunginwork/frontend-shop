'use client'; 

 

import { useState, useEffect, use } from 'react'; 

import { useRouter } from 'next/navigation'; 

import Link from 'next/link'; 

 

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) { 

  const { id } = use(params); // Next.js 15 ต้องใช้ use() แกะ params 

  const router = useRouter(); 

   

  const [name, setName] = useState(''); 

  const [price, setPrice] = useState(''); 

  const [description, setDescription] = useState(''); 

 

  // 1. ดึงข้อมูลเก่ามาแสดง 

  useEffect(() => { 

    const fetchData = async () => { 

      const res = await fetch(`http://localhost:3000/products/${id}`); 

      if (res.ok) { 

        const data = await res.json(); 

        setName(data.name); 

        setPrice(data.price); 

        setDescription(data.description); 

      } else { 

        alert('ไม่พบสินค้านี้'); 

        router.push('/product'); 

      } 

    }; 

    fetchData(); 

  }, [id, router]); 

 

  // 2. บันทึกข้อมูลที่แก้ไข 

  const handleUpdate = async (e: React.FormEvent) => { 

    e.preventDefault(); 

    try { 

      const res = await fetch(`http://localhost:3000/products/${id}`, { 

        method: 'PATCH', // หรือ PUT ตาม NestJS Config 

        headers: { 'Content-Type': 'application/json' }, 

        body: JSON.stringify({ name, price: Number(price), description }), 

      }); 

 

      if (res.ok) { 

        router.push('/product'); 

      } else { 

        alert('แก้ไขไม่สำเร็จ'); 

      } 

    } catch (error) { 

      alert('Error updating product'); 

    } 

  }; 

 

  return ( 
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4 sm:px-6 lg:px-8"> 
      <div className="mx-auto max-w-2xl"> 
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">แก้ไขสินค้า</h1>
          <p className="text-slate-400">ID: <span className="font-mono text-blue-400">{id}</span></p>
        </div>
        <form onSubmit={handleUpdate} className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur p-8 shadow-xl"> 
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-200 mb-2">ชื่อสินค้า</label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required
              placeholder="ระบุชื่อสินค้า"
              className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" 
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-200 mb-2">ราคา (บาท)</label>
            <input 
              type="number" 
              step="0.01"
              value={price} 
              onChange={e => setPrice(e.target.value)} 
              required
              placeholder="ระบุราคาสินค้า"
              className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" 
            />
          </div>
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-200 mb-2">รายละเอียด</label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)}
              placeholder="ระบุรายละเอียดสินค้า"
              rows={4}
              className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white placeholder-slate-400 resize-none transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" 
            />
          </div>
          <div className="flex gap-3">
            <button 
              type="submit"
              className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900 shadow-lg hover:shadow-xl"
            >
              อัปเดต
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

 