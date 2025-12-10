"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { products } from '@/data/products';
import { MessageCircle, Ruler, ShoppingBag } from 'lucide-react';
import SizeChartModal from './SizeChartModal'; // Pastikan file ini sudah dibuat sebelumnya
import { siteConfig } from '@/data/config'; // Ambil data Rian


export default function Catalog() {
  const [filter, setFilter] = useState("Semua");
  const [showSizeChart, setShowSizeChart] = useState(false);

  // Logic Filter Kategori
  const categories = ["Semua", "Kaos", "Hoodie", "Jaket", "Celana"];
  const filteredProducts = filter === "Semua" 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section id="katalog" className="py-20 bg-zinc-950 border-t border-zinc-900">
      {/* POPUP SIZE CHART */}
      <SizeChartModal isOpen={showSizeChart} onClose={() => setShowSizeChart(false)} />
      
      <div className="container mx-auto px-6">
        
        {/* HEADER & FILTER BUTTONS */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-2 uppercase italic">
                    Katalog <span className="text-blue-600">Resmi.</span>
                </h2>
                <p className="text-zinc-400">Pilih amunisi gaya jalananmu hari ini.</p>
            </div>

            {/* TOMBOL FILTER */}
            <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-5 py-2 text-sm font-bold border skew-x-[-10deg] transition-all ${
                            filter === cat 
                            ? "bg-white text-black border-white" 
                            : "bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-500 hover:text-white"
                        }`}
                    >
                        <span className="skew-x-[10deg] inline-block">{cat.toUpperCase()}</span>
                    </button>
                ))}
            </div>
        </div>

        {/* GRID PRODUK */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group flex flex-col bg-zinc-900/50 border border-zinc-800 hover:border-blue-600/50 transition-all duration-300">
              
              {/* GAMBAR PRODUK */}
              <div className="relative h-[350px] w-full overflow-hidden bg-zinc-800">
                <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Badge Best Seller */}
                {product.isBestSeller && (
                    <div className="absolute top-0 left-0 bg-blue-600 text-white text-[10px] font-black px-3 py-1 uppercase tracking-widest z-10">
                        Best Seller
                    </div>
                )}

                {/* Tombol Overlay (Size Chart) */}
                <button 
                    onClick={() => setShowSizeChart(true)}
                    className="absolute bottom-3 right-3 bg-black/80 backdrop-blur text-white text-xs font-bold px-3 py-2 border border-zinc-700 hover:bg-white hover:text-black transition-colors flex items-center gap-2 z-20"
                >
                    <Ruler size={14} /> LIHAT SIZE
                </button>
              </div>

              {/* DETAIL & HARGA */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex-grow space-y-2">
                    <p className="text-xs text-blue-500 font-bold uppercase tracking-wider">{product.category}</p>
                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-blue-400 transition-colors">
                        {product.name}
                    </h3>
                    <p className="text-xl text-zinc-200 font-mono font-medium">
                        Rp {product.price.toLocaleString('id-ID')}
                    </p>
                </div>
                
                {/* TOMBOL WA OTOMATIS */}
                <div className="mt-5 pt-4 border-t border-zinc-800">
                   <Link 
    href={`https://wa.me/${siteConfig.whatsapp}?text=Halo Admin Skena!%0A%0ASaya mau pesan:%0A- Produk: ${product.name}%0A- Harga: Rp ${product.price.toLocaleString('id-ID')}%0A%0AMohon info ongkir ke alamat saya. Terima kasih.`}
    target="_blank"
                        className="w-full bg-white text-black font-black py-3 hover:bg-blue-600 hover:text-white hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all flex items-center justify-center gap-2 uppercase italic"
                    >
                        <MessageCircle size={18} />
                        Bungkus Sekarang
                    </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
        
        {/* PESAN JIKA KOSONG */}
        {filteredProducts.length === 0 && (
            <div className="text-center py-24 border border-dashed border-zinc-800 rounded-lg">
                <ShoppingBag size={48} className="mx-auto text-zinc-700 mb-4" />
                <p className="text-zinc-500 text-lg">Stok kategori ini ludes terjual, Bosku.</p>
                <button onClick={() => setFilter("Semua")} className="text-blue-500 font-bold mt-2 hover:underline">Lihat Semua Produk</button>
            </div>
        )}

      </div>
    </section>
  );
}