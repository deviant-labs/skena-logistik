"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react'; // Import useEffect
import { MessageCircle, Ruler, ShoppingBag, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase'; // Panggil koneksi Supabase
import { siteConfig } from '@/data/config';
import SizeChartModal from './SizeChartModal';

// Tipe Data
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  is_best_seller: boolean;
}

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]); // Data kosong dulu
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("Semua");
  const [showSizeChart, setShowSizeChart] = useState(false);

  // AMBIL DATA DARI SUPABASE SAAT WEB DIBUKA
  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: false }); // Barang baru di atas
      
      if (!error && data) {
        setProducts(data);
      }
      setIsLoading(false);
    }
    fetchProducts();
  }, []);

  // Logic Filter
  const categories = ["Semua", "Kaos", "Hoodie", "Jaket", "Celana"];
  const filteredProducts = filter === "Semua" 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section id="katalog" className="py-20 bg-zinc-950 border-t border-zinc-900 min-h-screen">
      <SizeChartModal isOpen={showSizeChart} onClose={() => setShowSizeChart(false)} />
      
      <div className="container mx-auto px-6">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-2 uppercase italic">
                    Katalog <span className="text-blue-600">Resmi.</span>
                </h2>
                <p className="text-zinc-400">Stok terbaru langsung dari database.</p>
            </div>

            {/* FILTER BUTTONS */}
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

        {/* LOADING STATE */}
        {isLoading ? (
            <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-blue-500" size={40} />
            </div>
        ) : (
            /* GRID PRODUK */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col bg-zinc-900/50 border border-zinc-800 hover:border-blue-600/50 transition-all duration-300">
                
                {/* GAMBAR */}
                <div className="relative h-[350px] w-full overflow-hidden bg-zinc-800">
                    <Image 
                    src={product.image || "/hero-model.png"} 
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {product.is_best_seller && (
                        <div className="absolute top-0 left-0 bg-blue-600 text-white text-[10px] font-black px-3 py-1 uppercase tracking-widest z-10">
                            Best Seller
                        </div>
                    )}

                    <button 
                        onClick={() => setShowSizeChart(true)}
                        className="absolute bottom-3 right-3 bg-black/80 backdrop-blur text-white text-xs font-bold px-3 py-2 border border-zinc-700 hover:bg-white hover:text-black transition-colors flex items-center gap-2 z-20"
                    >
                        <Ruler size={14} /> SIZE
                    </button>
                </div>

                {/* DETAIL */}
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
                    
                    <div className="mt-5 pt-4 border-t border-zinc-800">
                        <Link 
                            href={`https://wa.me/${siteConfig.whatsapp}?text=Halo Admin Skena!%0A%0ASaya mau pesan:%0A- Produk: ${product.name}%0A- Harga: Rp ${product.price.toLocaleString('id-ID')}%0A%0AStok ready?`}
                            target="_blank"
                            className="w-full bg-white text-black font-black py-3 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2 uppercase italic"
                        >
                            <MessageCircle size={18} />
                            Bungkus
                        </Link>
                    </div>
                </div>

                </div>
            ))}
            </div>
        )}
        
        {!isLoading && filteredProducts.length === 0 && (
            <div className="text-center py-24 border border-dashed border-zinc-800 rounded-lg">
                <ShoppingBag size={48} className="mx-auto text-zinc-700 mb-4" />
                <p className="text-zinc-500 text-lg">Belum ada barang di kategori ini, Bos.</p>
            </div>
        )}

      </div>
    </section>
  );
}