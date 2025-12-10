import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, MessageCircle } from 'lucide-react'; // Icon dari Lucide

export default function Hero() {
  return (
    <section className="relative bg-zinc-950 min-h-screen flex items-center overflow-hidden border-b border-zinc-800">
      
      {/* 1. BACKGROUND ACCENTS (Efek Cahaya) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-[30%] -right-[10%] w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* 2. TEXT CONTENT (Kiri) */}
          <div className="space-y-8 text-center lg:text-left">
            
            {/* Badge Kecil */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-blue-400 text-xs font-bold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              New Collection 2025
            </div>
            
            {/* Headline Raksasa */}
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter">
              GAYA KERAS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                JIWA BEBAS.
              </span>
            </h1>
            
            {/* Subheadline */}
            <p className="text-zinc-400 text-lg md:text-xl max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Streetwear premium untuk petarung jalanan Makassar. Desain autentik, stok terbatas. Pesan sekarang sebelum sold out.
            </p>

            {/* Tombol CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="#katalog" className="group px-8 py-4 bg-white text-black font-bold text-lg hover:bg-zinc-200 transition-all flex items-center justify-center gap-2">
                <ShoppingBag size={20} />
                <span>LIHAT KATALOG</span>
              </Link>
              
              <Link href="https://wa.me/6281234567890" target="_blank" className="px-8 py-4 border border-zinc-700 text-white font-bold text-lg hover:bg-zinc-900 hover:border-zinc-500 transition-all flex items-center justify-center gap-2">
                <MessageCircle size={20} className="text-green-500" />
                <span>PESAN VIA WA</span>
              </Link>
            </div>

            {/* Social Proof Kecil */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-zinc-500 text-sm font-mono">
              <p>⚡ Terkirim 500+ Pcs bulan ini</p>
              <p>📍 Makassar, ID</p>
            </div>
          </div>

          <div className="relative h-[500px] w-full flex justify-center items-center">
  {/* Frame Besi */}
  <div className="absolute inset-0 border-2 border-zinc-800 translate-x-4 translate-y-4 z-0"></div>

  {/* GAMBAR ASLI AKTIF */}
  <div className="relative w-full h-full bg-zinc-900 border border-zinc-700 overflow-hidden z-10 group">
    <Image
      src="/hero-model.png" // Pastikan file ini ada di folder /public
      alt="Model Skena Logistik"
      fill
      className="object-cover group-hover:scale-105 transition-transform duration-500"
    />
  </div>
</div>

        </div>
      </div>
    </section>
  );
}