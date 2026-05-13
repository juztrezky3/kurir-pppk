import React from 'react';
import { useStore } from '../store/useStore';
import { formatRupiah } from '../lib/utils';
import { Plus, Minus } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    description: string;
    vendor_name: string;
    image_url: string;
  };
  onImageClick: (url: string) => void;
  layout?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onImageClick, layout = 'grid' }) => {
  const { addToCart, cart, updateQuantity, removeFromCart, settings } = useStore();
  
  const cartItem = cart.find(item => item.id === product.id);
  
  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleWAOrder = () => {
    const text = `Halo, saya ingin pesan langsung:\n${product.name} x 1 @ ${formatRupiah(product.price)}\n\nTerima kasih!`;
    const waUrl = `https://wa.me/${settings.wa_number}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  if (layout === 'list') {
    return (
      <div className="flex bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 p-2 gap-3 transition-all hover:shadow-md">
        <div 
          className="w-24 h-24 bg-gray-200 relative cursor-pointer group rounded-lg overflow-hidden flex-shrink-0"
          onClick={() => onImageClick(product.image_url)}
        >
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[8px] px-1.5 py-0.5 rounded truncate max-w-[80%]">
            {product.vendor_name}
          </div>
        </div>
        
        <div className="flex-1 flex flex-col py-1 pr-1">
          <h3 className="text-xs font-bold text-gray-900 leading-tight line-clamp-1">{product.name}</h3>
          <p className="text-gray-500 text-[10px] mt-1 line-clamp-2 leading-tight">{product.description}</p>
          <p className="text-orange-600 font-bold text-xs mt-1 mb-2">{formatRupiah(product.price)}</p>
          
          <div className="mt-auto flex justify-between items-center gap-2">
            {cartItem ? (
               <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-2 py-0.5">
                 <button onClick={() => updateQuantity(product.id, cartItem.quantity - 1)} className="p-0.5 rounded-full bg-white shadow-sm text-gray-600"><Minus size={12}/></button>
                 <span className="text-[10px] font-bold w-3 text-center">{cartItem.quantity}</span>
                 <button onClick={() => updateQuantity(product.id, cartItem.quantity + 1)} className="p-0.5 rounded-full bg-white shadow-sm text-green-600"><Plus size={12}/></button>
               </div>
            ) : (
              <button 
                onClick={handleAddToCart}
                className="text-[10px] font-bold px-3 py-1 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50"
              >
                + Keranjang
              </button>
            )}
            <button 
              onClick={handleWAOrder}
              style={{ backgroundColor: settings.cta_color }}
              className="text-[10px] font-bold px-3 py-1 rounded-full text-white shadow-sm hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Pesan WA
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 transition-all hover:shadow-md flex flex-col">
      <div 
        className="w-full h-28 bg-gray-200 relative cursor-pointer group overflow-hidden"
        onClick={() => onImageClick(product.image_url)}
      >
        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[8px] px-1.5 py-0.5 rounded max-w-[80%] truncate backdrop-blur-sm">
          {product.vendor_name}
        </div>
      </div>
      
      <div className="p-2 flex-1 flex flex-col">
        <h3 className="text-[11px] font-bold text-gray-900 line-clamp-1">{product.name}</h3>
        <p className="text-gray-500 text-[9px] mt-0.5 line-clamp-2 h-6 leading-tight">{product.description}</p>
        <p className="text-orange-600 font-bold text-[10px] mt-1">{formatRupiah(product.price)}</p>
        
        <div className="mt-2 flex gap-1 w-full relative z-10">
           {cartItem ? (
               <div className="w-full flex items-center justify-between bg-gray-100 rounded-lg px-2">
                 <button onClick={() => updateQuantity(product.id, cartItem.quantity - 1)} className="p-1 rounded-md bg-white shadow-sm text-gray-600 my-1"><Minus size={12}/></button>
                 <span className="text-xs font-bold">{cartItem.quantity}</span>
                 <button onClick={() => updateQuantity(product.id, cartItem.quantity + 1)} className="p-1 rounded-md bg-white shadow-sm text-green-600 my-1"><Plus size={12}/></button>
               </div>
            ) : (
              <button 
                onClick={handleAddToCart}
                className="w-full text-[9px] font-bold py-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 flex items-center justify-center"
              >
                + <ShoppingCartIcon size={10} className="ml-0.5" />
              </button>
            )}
        </div>
        <button 
          onClick={handleWAOrder}
          style={{ backgroundColor: settings.cta_color }}
          className="w-full mt-1.5 text-[9px] font-bold py-1.5 rounded-lg text-white shadow-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-1"
        >
          Pesan via WA
        </button>
      </div>
    </div>
  );
};

function ShoppingCartIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>;
}
