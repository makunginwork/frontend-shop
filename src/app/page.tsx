import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <main className="flex min-h-screen w-full flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-center">
          <div className="mb-8 inline-flex items-center justify-center rounded-full bg-blue-500/10 px-4 py-2">
            <span className="text-sm font-semibold text-blue-400">Welcome to Product Manager</span>
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
            Manage Your Products Effortlessly
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Start managing your product inventory with our modern, intuitive interface. Create, update, and organize your products with ease.
          </p>
        </div>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/product"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900 shadow-lg hover:shadow-xl"
          >
            Browse Products
          </Link>
          <Link
            href="/product/create"
            className="inline-flex items-center justify-center rounded-lg border border-slate-600 px-8 py-3 text-sm font-semibold text-slate-300 transition-all hover:bg-slate-800 hover:border-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Create New Product
          </Link>
        </div>
      </main>
    </div>
  );
}
