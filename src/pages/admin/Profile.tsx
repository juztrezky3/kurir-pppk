import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { supabase } from '../../lib/supabase';
import { Loader2 } from 'lucide-react';

export const Profile: React.FC = () => {
  const { settings, setSettings } = useStore();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    platform_name: '',
    wa_number: '',
    logo_url: '',
    cta_color: ''
  });

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase
        .from('settings')
        .upsert({ id: 1, ...formData });

      if (error) throw error;
      setSettings(formData);
      alert('Pengaturan berhasil disimpan!');
    } catch (error: any) {
      alert('Gagal menyimpan pengaturan: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto flex flex-col gap-6 w-full">
      <header>
        <h2 className="text-2xl font-bold text-gray-800">Profil & Pengaturan</h2>
        <p className="text-sm text-gray-500 mt-1">Atur nama platform, nomor WhatsApp penerima pesanan, dan tampilan.</p>
      </header>

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Nama Bisnis/Platform</label>
              <input
                type="text"
                required
                value={formData.platform_name}
                onChange={e => setFormData({ ...formData, platform_name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            
            <div className="sm:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Nomor WhatsApp</label>
              <p className="text-xs text-gray-500 mb-2">Gunakan kode negara (contoh: +6281234567890). Semua pesanan akan dikirim ke nomor ini.</p>
              <input
                type="text"
                required
                value={formData.wa_number}
                onChange={e => setFormData({ ...formData, wa_number: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">URL Logo (Opsional)</label>
              <input
                type="url"
                value={formData.logo_url}
                onChange={e => setFormData({ ...formData, logo_url: e.target.value })}
                placeholder="https://example.com/logo.png"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Warna Tombol CTA</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={formData.cta_color}
                  onChange={e => setFormData({ ...formData, cta_color: e.target.value })}
                  className="h-10 w-10 border-0 rounded p-0 cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.cta_color}
                  onChange={e => setFormData({ ...formData, cta_color: e.target.value })}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 uppercase font-mono text-sm"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-orange-600 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
