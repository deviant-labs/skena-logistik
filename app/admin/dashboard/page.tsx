"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { products } from "@/data/products";
import { siteConfig } from "@/data/config"; // Ambil data Rian
import { Plus, Trash2, Edit, LogOut, Package, X, Save, Upload, DollarSign, MapPin } from "lucide-react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  isBestSeller: boolean;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [dataProduk, setDataProduk] = useState<Product[]>(products);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  // State Form
  const [formData, setFormData] = useState<Product>({
    id: 0,
    name: "",
    category: "Kaos",
    price: 0,
    image: "/hero-model.png",
    isBestSeller: false,
  });

  // State untuk Preview Gambar Upload (Fitur Baru)
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) router.push("/admin");
  }, [router]);

  // --- LOGIC IMAGE UPLOAD (SIMULASI) ---
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Trik bikin URL sementara biar gambar tampil
      const objectUrl = URL.createObjectURL(file);
      setPreviewImage(objectUrl);
      setFormData({ ...formData, image: objectUrl });
    }
  };

  // --- LOGIC CRUD ---
  const handleDelete = (id: number) => {
    if (confirm("Yakin hapus? Data hilang permanen.")) {
      setDataProduk(dataProduk.filter((p) => p.id !== id));
    }
  };

  const handleOpenAdd = () => {
    setIsEditing(false);
    setPreviewImage(null); // Reset preview
    setFormData({
      id: 0, name: "", category: "Kaos", price: 0, image: "/hero-model.png", isBestSeller: false,
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setIsEditing(true);
    setPreviewImage(product.image); // Tampilkan gambar lama
    setFormData(product);
    setIsFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      const updatedData = dataProduk.map((item) => item.id === formData.id ? formData : item);
      setDataProduk(updatedData);
    } else {
      const newProduct = { ...formData, id: Date.now() };
      setDataProduk([newProduct, ...dataProduk]);
    }
    setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex font-sans">
      
      {/* SIDEBAR INFO TOKO */}
      <aside className="w-72 bg-zinc-900 border-r border-zinc-800 hidden md:flex flex-col p-6 h-screen sticky top-0">
        <h2 className="text-2xl font-black mb-8 italic tracking-tighter">
            ADMIN<span className="text-blue-600">PANEL.</span>
        </h2>
        
        {/* Info Rian */}
        <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-800 mb-6 space-y-3">
            <h3 className="text-xs font-bold text-zinc-500 uppercase">Data Toko Aktif</h3>
            <div className="flex items-center gap-3 text-sm">
                <div className="bg-green-900/30 p-2 rounded text-green-500"><DollarSign size={16}/></div>
                <div>
                    <p className="text-zinc-400 text-xs">Rekening {siteConfig.bank.name}</p>
                    <p className="font-mono font-bold">{siteConfig.bank.number}</p>
                </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
                <div className="bg-blue-900/30 p-2 rounded text-blue-500"><MapPin size={16}/></div>
                <div>
                    <p className="text-zinc-400 text-xs">Lokasi</p>
                    <p className="font-bold truncate w-40">{siteConfig.address}</p>
                </div>
            </div>
        </div>

        <nav className="flex-1 space-y-2">
            <div className="flex items-center gap-3 p-3 bg-blue-600 rounded text-white font-bold shadow-lg shadow-blue-900/20">
                <Package size={20} /> Stok Gudang
            </div>
        </nav>
        
        <button onClick={() => { localStorage.removeItem("isAdmin"); router.push("/"); }} className="flex items-center gap-2 text-zinc-500 hover:text-red-500 transition-colors text-sm font-bold mt-auto">
            <LogOut size={16} /> KELUAR SISTEM
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto h-screen">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-bold mb-1">Stok Gudang</h1>
                <p className="text-zinc-500 text-sm">Kelola barang jualan Skena Logistik.</p>
            </div>
            <button onClick={handleOpenAdd} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded font-bold flex items-center gap-2 shadow-lg shadow-blue-900/20 transition-all">
                <Plus size={18} /> INPUT BARANG
            </button>
        </div>

        {/* TABEL */}
        <div className="grid grid-cols-1 gap-4">
            {dataProduk.map((item) => (
                <div key={item.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-lg flex items-center justify-between hover:border-blue-500 transition-colors group">
                    <div className="flex items-center gap-4">
                        <div className="relative w-16 h-16 rounded bg-zinc-800 overflow-hidden border border-zinc-700">
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">{item.name}</h3>
                            <div className="flex gap-2 text-xs mt-1">
                                <span className="bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800 text-zinc-400">{item.category}</span>
                                {item.isBestSeller && <span className="bg-red-900/20 text-red-500 px-2 py-0.5 rounded border border-red-900/30 font-bold">HOT</span>}
                            </div>
                        </div>
                    </div>
                    <div className="text-right flex items-center gap-6">
                        <p className="font-mono text-xl font-bold text-zinc-300">Rp {item.price.toLocaleString('id-ID')}</p>
                        <div className="flex gap-2">
                            <button onClick={() => handleOpenEdit(item)} className="p-2 bg-zinc-800 hover:bg-yellow-600 text-white rounded"><Edit size={18}/></button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 bg-zinc-800 hover:bg-red-600 text-white rounded"><Trash2 size={18}/></button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </main>

      {/* MODAL FORM */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
            <div className="bg-zinc-900 border border-zinc-700 w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
                
                {/* Kiri: Preview Gambar */}
                <div className="w-full md:w-1/3 bg-zinc-950 p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-zinc-800 relative">
                    <div className="relative w-full aspect-square bg-zinc-900 rounded-lg border-2 border-dashed border-zinc-700 overflow-hidden flex items-center justify-center group hover:border-blue-500 transition-colors cursor-pointer">
                        {previewImage ? (
                            <Image src={previewImage} alt="Preview" fill className="object-cover" />
                        ) : (
                            <div className="text-center p-4">
                                <Upload className="mx-auto text-zinc-600 mb-2 group-hover:text-blue-500" size={32}/>
                                <p className="text-xs text-zinc-500">Klik untuk Upload Foto</p>
                            </div>
                        )}
                        {/* Input File Tersembunyi */}
                        <input 
                            type="file" 
                            accept="image/*"
                            onChange={handleImageChange}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                    </div>
                    <p className="text-[10px] text-zinc-600 mt-4 text-center">Format: JPG/PNG. Maks 2MB.</p>
                </div>

                {/* Kanan: Input Data */}
                <div className="w-full md:w-2/3 p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-xl text-white">{isEditing ? "Edit Produk" : "Tambah Produk Baru"}</h3>
                        <button onClick={() => setIsFormOpen(false)}><X className="text-zinc-500 hover:text-white"/></button>
                    </div>

                    <form onSubmit={handleSave} className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-zinc-500 uppercase">Nama Produk</label>
                            <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-blue-600 focus:outline-none"/>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-zinc-500 uppercase">Kategori</label>
                                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-blue-600 focus:outline-none">
                                    <option>Kaos</option><option>Hoodie</option><option>Jaket</option><option>Celana</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-zinc-500 uppercase">Harga (Rp)</label>
                                <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-blue-600 focus:outline-none"/>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-zinc-950 p-3 rounded border border-zinc-800">
                            <input type="checkbox" checked={formData.isBestSeller} onChange={e => setFormData({...formData, isBestSeller: e.target.checked})} className="w-4 h-4 accent-blue-600"/>
                            <label className="text-sm text-zinc-400">Jadikan <span className="text-red-500 font-bold">Best Seller</span></label>
                        </div>
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded mt-2 flex justify-center gap-2 items-center shadow-lg shadow-blue-900/20">
                            <Save size={18} /> SIMPAN DATA
                        </button>
                    </form>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}