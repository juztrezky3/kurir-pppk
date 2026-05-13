import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { X, Plus, Minus, Send } from 'lucide-react';
import { formatRupiah } from '../lib/utils';
import { AnimatePresence, motion } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, toggleCart, updateQuantity, settings, clearCart } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    let text = `Halo, saya ingin pesan:\n\n`;
    cart.forEach(item => {
      text += `- ${item.name} x ${item.quantity} (${item.vendor_name}) @ ${formatRupiah(item.price)}\n`;
    });
    
    text += `\n*Total: ${formatRupiah(totalAmount)}*\n`;
    
    if (customerName) text += `\nNama: ${customerName}`;
    if (customerAddress) text += `\nAlamat: ${customerAddress}`;
    
    text += `\n\nTerima kasih!`;

    const waUrl = `https://wa.me/${settings.wa_number}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
    
    // Optional: clear cart after successful redirection
    // clearCart();
    // toggleCart(false);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 transition-opacity"
            onClick={() => toggleCart(false)}
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-bold text-gray-900">Keranjang Pesanan</h2>
              <button 
                onClick={() => toggleCart(false)}
                className="p-2 text-gray-500 hover:text-gray-700 bg-gray-100 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <ShoppingCart size={48} className="mb-4 opacity-50" />
                  <p>Keranjang masih kosong</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <img src={item.image_url} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1 flex flex-col">
                        <h4 className="font-semibold text-gray-900 text-sm">{item.name}</h4>
                        <p className="text-xs text-gray-500">{item.vendor_name}</p>
                        <p className="text-orange-600 font-bold text-sm mt-1">{formatRupiah(item.price)}</p>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button onClick={() => updateQuantity(item.id, 0)} className="text-xs text-red-500 font-bold">Hapus</button>
                        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 rounded bg-white shadow-sm text-gray-600"><Minus size={14}/></button>
                          <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 rounded bg-white shadow-sm text-green-600"><Plus size={14}/></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 bg-[#FDF8F3] border-t border-gray-100">
                <div className="space-y-3 mb-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Nama Pemesan (Opsional)</label>
                    <input 
                      type="text" 
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Contoh: Budi"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Alamat Pengiriman (Opsional)</label>
                    <textarea 
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Contoh: Jl. Sudirman No 123"
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none h-20"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600 font-medium text-sm">Total Pembayaran</span>
                  <span className="text-lg font-bold text-gray-900">{formatRupiah(totalAmount)}</span>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  style={{ backgroundColor: settings.cta_color }}
                  className="w-full py-3 rounded-xl text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Send size={18} />
                  Checkout via WhatsApp
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Fixing missing icon in CartDrawer fallback
function ShoppingCart(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>;
}
