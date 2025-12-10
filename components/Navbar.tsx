import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="container flex flex-wrap items-center justify-between mx-auto p-4">
        {/* LOGO */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="bg-white text-black p-1 rounded-sm">
            <ShoppingBag size={20} />
          </div>
          <span className="self-center text-xl font-black whitespace-nowrap text-white tracking-tighter">
            SKENA<span className="text-blue-500">LOGISTIK.</span>
          </span>
        </Link>
        
        {/* MENU DESKTOP */}
        <div className="hidden md:block">
          <ul className="flex space-x-8 font-medium text-sm">
            <li><Link href="#" className="text-white hover:text-blue-500 transition-colors">HOME</Link></li>
            <li><Link href="#katalog" className="text-zinc-400 hover:text-white transition-colors">KATALOG</Link></li>
            <li><Link href="#kontak" className="text-zinc-400 hover:text-white transition-colors">KONTAK</Link></li>
          </ul>
        </div>

        {/* BUTTON WA */}
        <Link href="https://wa.me/6281234567890" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-sm text-sm font-bold transition-colors">
          ORDER SEKARANG
        </Link>
      </div>
    </nav>
  );
}