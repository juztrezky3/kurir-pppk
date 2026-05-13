import React, { useState } from 'react';
import { useStore, Product } from '../../store/useStore';
import { supabase } from '../../lib/supabase';
import Papa from 'papaparse';
import { Download, Upload, Plus, Edit2, Trash2, Loader2, X } from 'lucide-react';

export const Catalog: React.FC = () => {
  const { products, setProducts } = useStore();
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus produk ini?')) return;
    setLoading(true);
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      setProducts(products.filter(p => p.id !== id));
    } catch (error: any) {
      alert('Gagal menghapus: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    
    setLoading(true);
    try {
      if (editingProduct.id) {
        // Update
        const { data, error } = await supabase
          .from('products')
          .update(editingProduct)
          .eq('id', editingProduct.id)
          .select()
          .single();
          
        if (error) throw error;
        setProducts(products.map(p => p.id === data.id ? data : p));
      } else {
        // Insert
        const { data, error } = await supabase
          .from('products')
          .insert([editingProduct])
          .select()
          .single();
          
        if (error) throw error;
        setProducts([data, ...products]);
      }
      setIsModalOpen(false);
      setEditingProduct(null);
    } catch (error: any) {
      alert('Gagal menyimpan: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        setLoading(true);
        try {
          const newProducts = results.data.map((row: any) => ({
            name: row.name || row.nama,
            price: parseInt(row.price || row.harga || '0'),
            description: row.description || row.deskripsi || '',
            category: row.category || row.kategori || 'Semua',
            vendor_name: row.vendor_name || row.vendor || 'Unknown',
            image_url: row.image_url || row.foto || ''
          }));

          const { data, error } = await supabase
            .from('products')
            .insert(newProducts)
            .select();

          if (error) throw error;
          if (data) setProducts([...data, ...products]);
          alert(`Berhasil mengunggah ${data.length} produk`);
        } catch (error: any) {
          alert('Gagal mengunggah CSV: ' + error.message);
        } finally {
          setLoading(false);
        }
      }
    });
  };

  const exportCSV = () => {
    const csv = Papa.unparse(products.map(p => ({
      nama: p.name,
      harga: p.price,
      deskripsi: p.description,
      kategori: p.category,
      vendor: p.vendor_name,
      foto: p.image_url
    })));
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'katalog_produk.csv';
    link.click();
  };

  const openAddModal = () => {
    setEditingProduct({
      name: '',
      price: 0,
      description: '',
      category: 'Makanan',
      vendor_name: '',
      image_url: ''
    });
    setIsModalOpen(true);
  };

  return (
    <div className="p-8 w-full max-w-7xl mx-auto flex flex-col gap-6">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Katalog Produk</h2>
          <p className="text-sm text-gray-500 mt-1">Kelola daftar produk, harga, dan vendor</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={exportCSV}
            className="flex-1 sm:flex-none border border-gray-300 bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-gray-50 flex items-center justify-center gap-2"
          >
            <Download size={16} /> Export CSV
          </button>
          
          <label className="flex-1 sm:flex-none border border-gray-300 bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-gray-50 flex items-center justify-center gap-2 cursor-pointer">
            <Upload size={16} /> Upload CSV
            <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
          </label>

          <button 
            onClick={openAddModal}
            className="flex-1 sm:flex-none bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-orange-700 flex items-center justify-center gap-2"
          >
            <Plus size={16} /> Tambah Produk
          </button>
        </div>
      </header>

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden flex-1 overflow-x-auto">
        {loading && <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-orange-500" /></div>}
        
        <table className="w-full text-left border-collapse text-sm min-w-[800px]">
          <thead className="bg-[#FDF8F3] border-b border-gray-200 text-gray-600">
            <tr>
              <th className="p-4 font-bold">Foto</th>
              <th className="p-4 font-bold">Nama Produk</th>
              <th className="p-4 font-bold">Harga</th>
              <th className="p-4 font-bold">Kategori</th>
              <th className="p-4 font-bold">Vendor</th>
              <th className="p-4 font-bold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500">
                  Belum ada produk. Silakan tambah produk baru atau upload CSV.
                </td>
              </tr>
            ) : products.map(product => (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 w-16">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name} className="w-10 h-10 object-cover rounded bg-gray-100" />
                  ) : (
                    <div className="w-10 h-10 rounded bg-gray-200"></div>
                  )}
                </td>
                <td className="p-4 font-bold text-gray-900">{product.name}</td>
                <td className="p-4 font-medium text-orange-600">Rp {product.price.toLocaleString('id-ID')}</td>
                <td className="p-4">
                  <span className="px-2.5 py-1 bg-orange-100 text-orange-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {product.category}
                  </span>
                </td>
                <td className="p-4 text-gray-600 font-medium">{product.vendor_name}</td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => { setEditingProduct(product); setIsModalOpen(true); }}
                      className="p-1.5 text-gray-400 hover:text-orange-600 bg-gray-100 hover:bg-orange-50 rounded"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 bg-gray-100 hover:bg-red-50 rounded"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && editingProduct && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-xl font-bold">{editingProduct.id ? 'Edit Produk' : 'Tambah Produk'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-2"><X size={20} /></button>
            </div>
            
            <form onSubmit={handleSaveProduct} className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Nama Produk</label>
                  <input required type="text" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Harga (Rp)</label>
                  <input required type="number" min="0" value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: parseInt(e.target.value)})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Kategori</label>
                  <select required value={editingProduct.category} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-white">
                    <option value="Makanan">Makanan</option>
                    <option value="Minuman">Minuman</option>
                    <option value="Snack">Snack</option>
                  </select>
                </div>
                
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Deskripsi & Catatan</label>
                  <textarea value={editingProduct.description} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none resize-none h-20" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Nama Vendor / Penjual</label>
                  <input required type="text" value={editingProduct.vendor_name} onChange={e => setEditingProduct({...editingProduct, vendor_name: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">URL Foto Produk</label>
                  <input type="url" placeholder="https://..." value={editingProduct.image_url} onChange={e => setEditingProduct({...editingProduct, image_url: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 sticky bottom-0 bg-white mt-6 border-t border-gray-100 py-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-lg font-bold text-gray-600 bg-gray-100 hover:bg-gray-200">Batal</button>
                <button type="submit" disabled={loading} className="px-5 py-2.5 rounded-lg font-bold text-white bg-orange-600 hover:bg-orange-700 flex items-center gap-2">
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
