import { X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function SizeChartModal({ isOpen, onClose }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-zinc-900 border border-zinc-700 p-6 max-w-md w-full relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-400 hover:text-white">
          <X size={24} />
        </button>
        
        <h3 className="text-xl font-bold text-white mb-4">PANDUAN UKURAN (CM)</h3>
        
        <table className="w-full text-sm text-left text-zinc-300">
            <thead className="text-xs text-zinc-500 uppercase bg-zinc-800">
                <tr>
                    <th className="px-4 py-2">Size</th>
                    <th className="px-4 py-2">Lebar</th>
                    <th className="px-4 py-2">Panjang</th>
                </tr>
            </thead>
            <tbody>
                <tr className="border-b border-zinc-800"><td className="px-4 py-2 font-bold">S</td><td className="px-4 py-2">48</td><td className="px-4 py-2">68</td></tr>
                <tr className="border-b border-zinc-800"><td className="px-4 py-2 font-bold">M</td><td className="px-4 py-2">50</td><td className="px-4 py-2">70</td></tr>
                <tr className="border-b border-zinc-800"><td className="px-4 py-2 font-bold">L</td><td className="px-4 py-2">52</td><td className="px-4 py-2">72</td></tr>
                <tr className="border-b border-zinc-800"><td className="px-4 py-2 font-bold">XL</td><td className="px-4 py-2">54</td><td className="px-4 py-2">74</td></tr>
            </tbody>
        </table>
        <p className="text-xs text-zinc-500 mt-4">*Toleransi selisih 1-2cm.</p>
      </div>
    </div>
  );
}