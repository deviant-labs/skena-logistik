"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabase"; // Panggil kabel koneksi
import { Plus, Trash2, Edit, LogOut, Package, X, Save, Upload, Loader2 } from "lucide-react";

// Tipe Data sesuai Database Supabase
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  is_best_seller: boolean; // Perhatikan: pakai underscore sesuai tabel DB
}

export default function AdminDashboard() {
  const router = useRouter();
  
  const [dataProduk, setDataProduk] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true); // Loading state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false); // Loading saat simpan
  
  // State Form
  const [formData, setFormData] = useState<any>({
    name: "",
    category: "Kaos",
    price: 0,
    image: "", 
    is_best_seller: false,
  });

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [fileUpload, setFileUpload] = useState<File | null>(null); // File mentah untuk diupload

  // 1. CEK LOGIN & AMBIL DATA DARI SUPABASE
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      router.push("/admin");
    } else {
      fetchProducts();
    }
  }, [router]);

  // FUNGSI BACA DATA (READ)
  const fetchProducts = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: false }); // Barang baru di atas

    if (error) console.error("Error ambil data:", error);
    else setDataProduk(data || []);
    setIsLoading(false);
  };

  // FUNGSI UPLOAD GAMBAR KE STORAGE
  const uploadImage = async (file: File) => {
    const fileName = `${Date.now()}-${file.name}`;
    const { data, error } = await supabase.storage
      .from('images') // Nama bucket yang tadi dibuat
      .upload(fileName, file);

    if (error) {
      alert("Gagal upload gambar: " + error.message);
      return null;
    }

    // Ambil URL Publik
    const { data: urlData } = supabase.storage
      .from('images')
      .getPublicUrl(fileName);
    
    return urlData.publicUrl;
  };

  // FUNGSI SIMPAN (CREATE / UPDATE)
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      let imageUrl = formData.image;

      // Kalau ada file baru, upload dulu
      if (fileUpload) {
        const uploadedUrl = await uploadImage(fileUpload);
        if (uploadedUrl) imageUrl = uploadedUrl;
      }

      // Siapkan data untuk DB
      const productData = {
        name: formData.name,
        category: formData.category,
        price: formData.price,
        image: imageUrl || "/hero-model.png", // Fallback kalau kosong
        is_best_seller: formData.is_best_seller,
      };

      if (isEditing) {
        // UPDATE
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', formData.id);
        if (error) throw error;
      } else {
        // CREATE
        const { error } = await supabase
          .from('products')
          .insert([productData]);
        if (error) throw error;
      }

      // Refresh data & Tutup Form
      await fetchProducts();
      setIsFormOpen(false);
      alert("Berhasil disimpan, Bosku!");

    } catch (error: any) {
      alert("Error simpan: " + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  // FUNGSI HAPUS (DELETE)
  const handleDelete = async (id: number) => {
    if (confirm("Yakin hapus permanen?")) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) alert("Gagal hapus");
      else fetchProducts(); // Refresh
    }
  };

  // HELPER FORM
  const handleOpenAdd = () => {
    setIsEditing(false);
    setPreviewImage(null);
    setFileUpload(null);
    setFormData({ name: "", category: "Kaos", price: 0, image: "", is_best_seller: false });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setIsEditing(true);
    setPreviewImage(product.image);
    setFileUpload(null);
    setFormData(product);
    setIsFormOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileUpload(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex font-sans">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 hidden md:flex flex-col p-6 h-screen sticky top-0">
        <h2 className="text-xl font-black mb-8 tracking-tighter">
            SKENA<span className="text-blue-500">ADMIN.</span>
        </h2>
        <nav className="flex-1 space-y-2">
            <div className="flex items-center gap-3 p-3 bg-zinc-800 rounded text-blue-400 font-bold">
                <Package size={20} /> Stok Database
            </div>
        </nav>
        <button onClick={() => { localStorage.removeItem("isAdmin"); router.push("/"); }} className="flex items-center gap-2 text-zinc-500 hover:text-red-500 transition-colors text-sm font-bold">
            <LogOut size={16} /> LOGOUT
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto h-screen">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-bold mb-1">Stok Live</h1>
                <p className="text-zinc-500 text-sm">Data tersimpan aman di Supabase Cloud.</p>
            </div>
            <button onClick={handleOpenAdd} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded font-bold flex items-center gap-2 shadow-lg shadow-blue-900/20">
                <Plus size={18} /> INPUT BARANG
            </button>
        </div>

        {/* LOADING STATE */}
        {isLoading ? (
          <div className="flex justify-center items-center h-64 text-zinc-500 gap-2">
            <Loader2 className="animate-spin" /> Mengambil data dari awan...
          </div>
        ) : (
          /* TABEL PRODUK */
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden shadow-xl">
              <table className="w-full text-left text-sm text-zinc-400">
                  <thead className="bg-zinc-800 text-zinc-200 uppercase font-bold text-xs">
                      <tr>
                          <th className="p-4">Foto</th>
                          <th className="p-4">Produk</th>
                          <th className="p-4">Harga</th>
                          <th className="p-4 text-center">Status</th>
                          <th className="p-4 text-center">Aksi</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                      {dataProduk.map((item) => (
                          <tr key={item.id} className="hover:bg-zinc-800/50 transition-colors">
                              <td className="p-4">
                                  <div className="relative w-12 h-12 rounded overflow-hidden border border-zinc-700 bg-zinc-800">
                                      {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
                                  </div>
                              </td>
                              <td className="p-4">
                                  <div className="font-bold text-white">{item.name}</div>
                                  <div className="text-xs text-zinc-500">{item.category}</div>
                              </td>
                              <td className="p-4 font-mono text-white">Rp {item.price.toLocaleString('id-ID')}</td>
                              <td className="p-4 text-center">
                                  {item.is_best_seller && <span className="text-[10px] bg-red-900/30 text-red-500 px-2 py-1 rounded font-bold">HOT</span>}
                              </td>
                              <td className="p-4 flex justify-center gap-2">
                                  <button onClick={() => handleOpenEdit(item)} className="p-2 bg-zinc-800 hover:bg-yellow-600 text-white rounded"><Edit size={16}/></button>
                                  <button onClick={() => handleDelete(item.id)} className="p-2 bg-zinc-800 hover:bg-red-600 text-white rounded"><Trash2 size={16}/></button>
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
              {dataProduk.length === 0 && <div className="p-12 text-center text-zinc-500">Database kosong. Ayo isi barang!</div>}
          </div>
        )}
      </main>

      {/* MODAL FORM */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
            <div className="bg-zinc-900 border border-zinc-700 w-full max-w-lg rounded-xl shadow-2xl p-6">
                <div className="flex justify-between mb-6">
                    <h3 className="font-bold text-xl text-white">{isEditing ? "Edit Produk" : "Tambah Produk"}</h3>
                    <button onClick={() => setIsFormOpen(false)}><X className="text-zinc-500 hover:text-white"/></button>
                </div>

                <form onSubmit={handleSave} className="space-y-4">
                    {/* Upload Gambar */}
                    <div className="flex items-center gap-4">
                        <div className="relative w-20 h-20 bg-zinc-950 border border-zinc-700 rounded overflow-hidden flex-shrink-0">
                            {previewImage ? <Image src={previewImage} alt="Preview" fill className="object-cover"/> : <Upload className="m-auto mt-6 text-zinc-600"/>}
                        </div>
                        <input type="file" accept="image/*" onChange={handleImageChange} className="text-xs text-zinc-500 file:bg-zinc-800 file:text-white file:border-0 file:py-2 file:px-4 file:rounded file:mr-4 file:cursor-pointer"/>
                    </div>

                    <input type="text" placeholder="Nama Produk" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white"/>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white">
                            <option>Kaos</option><option>Hoodie</option><option>Jaket</option><option>Celana</option>
                        </select>
                        <input type="number" placeholder="Harga" required value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white"/>
                    </div>

                    <div className="flex items-center gap-2">
                        <input type="checkbox" checked={formData.is_best_seller} onChange={e => setFormData({...formData, is_best_seller: e.target.checked})} className="w-4 h-4 accent-blue-600"/>
                        <label className="text-sm text-zinc-400">Best Seller</label>
                    </div>

                    <button type="submit" disabled={isSaving} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded flex justify-center items-center gap-2">
                        {isSaving ? <Loader2 className="animate-spin" /> : <Save size={18} />}
                        {isSaving ? "Menyimpan ke Cloud..." : "SIMPAN PERMANEN"}
                    </button>
                </form>
            </div>
        </div>
      )}
    </div>
  );
}