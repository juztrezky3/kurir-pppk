import React, { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { supabase } from '../../lib/supabase';

export const Dashboard: React.FC = () => {
  const { settings, products } = useStore();
  const [vendorCount, setVendorCount] = useState(0);

  useEffect(() => {
    // Unique vendors count
    const vendors = new Set(products.map(p => p.vendor_name));
    setVendorCount(vendors.size);
  }, [products]);

  return (
    <div className="p-8 max-w-6xl mx-auto flex flex-col gap-8">
      <header>
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        <p className="text-sm text-gray-500 mt-1">Ringkasan platform {settings.platform_name}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm text-center md:text-left flex flex-col justify-center">
          <div className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-2">Total Produk</div>
          <div className="text-4xl font-black text-gray-900">{products.length}</div>
        </div>
        <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm text-center md:text-left flex flex-col justify-center">
          <div className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-2">Vendor Aktif</div>
          <div className="text-4xl font-black text-gray-900">{vendorCount}</div>
        </div>
        <div className="p-6 bg-orange-50 border border-orange-100 rounded-2xl shadow-sm text-center md:text-left flex flex-col justify-center">
          <div className="text-sm text-orange-700 font-bold uppercase tracking-wider mb-2">Penerima Pesanan WA</div>
          <div className="text-2xl sm:text-xl md:text-2xl font-black text-orange-900 break-words">{settings.wa_number}</div>
        </div>
      </div>
    </div>
  );
};
