import { ShoppingBag, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '@/data/config';

export default function Footer() {
  return (
    <footer id="kontak" className="bg-zinc-950 py-12 border-t border-zinc-900">
      <div className="container mx-auto px-6 text-center">
        
        {/* Brand */}
        <div className="flex justify-center items-center gap-2 mb-6">
            <ShoppingBag className="text-blue-600" />
            <h3 className="text-2xl font-black text-white tracking-tighter uppercase">{siteConfig.name}.</h3>
        </div>
        
        {/* Info Alamat & Kontak */}
        <div className="flex flex-col md:flex-row justify-center gap-8 mb-10 text-zinc-400 text-sm">
            <div className="flex items-center justify-center gap-2">
                <MapPin size={16} className="text-blue-600"/>
                <span>{siteConfig.address}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
                <Phone size={16} className="text-blue-600"/>
                <span>WA Admin: +{siteConfig.whatsapp}</span>
            </div>
        </div>

        {/* Info Rekening (Biar Kelihatan Profesional) */}
        <div className="bg-zinc-900 border border-zinc-800 inline-block px-8 py-4 rounded-lg mb-8">
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Pembayaran Resmi</p>
            <div className="flex items-center gap-2 justify-center">
                <span className="font-bold text-white text-lg">{siteConfig.bank.name}</span>
                <span className="font-mono text-xl text-blue-500">{siteConfig.bank.number}</span>
            </div>
            <p className="text-xs text-zinc-500 mt-1">a.n {siteConfig.bank.holder}</p>
        </div>

        <div className="text-zinc-600 text-xs font-mono border-t border-zinc-900 pt-8">
          &copy; 2025 {siteConfig.name}. Powered by <span className="text-blue-600 font-bold">Deviant Labs</span>.
        </div>
      </div>
    </footer>
  );
}