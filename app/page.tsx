import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Catalog from "@/components/Catalog";
import Footer from "@/components/Footer";
import { products } from "@/data/products"; 
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  // Ambil data Best Seller saja untuk Slider
  const bestSellers = products.filter(p => p.isBestSeller);

  return (
    <main className="bg-zinc-950 min-h-screen text-white selection:bg-blue-600 selection:text-white">
      <Navbar />
      <Hero />
      
      {/* SECTION SLIDER BEST SELLER (PERMINTAAN OM RIAN) */}
      <section className="py-12 border-b border-zinc-900 bg-zinc-950/50">
        <div className="container mx-auto px-6 mb-6 flex justify-between items-end">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    <h3 className="text-xs font-bold text-red-500 uppercase tracking-[0.2em]">Hot Items</h3>
                </div>
                <h3 className="text-2xl font-black text-white italic">PALING LARIS BULAN INI</h3>
            </div>
            <p className="text-xs text-zinc-500 hidden md:block">Geser ke samping untuk lihat lebih banyak →</p>
        </div>
        
        {/* AREA SCROLL HORIZONTAL (SNAP SCROLL) */}
        <div className="flex overflow-x-auto gap-6 px-6 pb-8 scrollbar-hide snap-x cursor-grab active:cursor-grabbing">
            {bestSellers.map((item) => (
                <div key={item.id} className="snap-center shrink-0 w-[280px] group relative">
                    {/* Gambar */}
                    <div className="relative h-[350px] w-full mb-3 overflow-hidden border border-zinc-800 group-hover:border-blue-500 transition-colors">
                        <Image 
                            src={item.image} 
                            alt={item.name} 
                            fill 
                            className="object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                            <p className="text-white font-bold text-sm">Lihat Detail →</p>
                        </div>
                    </div>
                    {/* Info */}
                    <h4 className="text-white font-bold truncate text-lg">{item.name}</h4>
                    <p className="text-blue-500 font-mono">Rp {item.price.toLocaleString('id-ID')}</p>
                </div>
            ))}
             
             {/* Card "Lihat Semua" di ujung slide */}
             <Link href="#katalog" className="snap-center shrink-0 w-[200px] h-[350px] border border-zinc-800 flex flex-col items-center justify-center hover:bg-zinc-900 transition-colors group">
                <div className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center mb-4 group-hover:border-white group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowRight size={20} />
                </div>
                <span className="text-zinc-400 font-bold text-sm group-hover:text-white">LIHAT SEMUA</span>
             </Link>
        </div>
      </section>

      <Catalog />
      <Footer />
    </main>
  );
}