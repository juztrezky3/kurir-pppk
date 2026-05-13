import React from 'react';
import { ShoppingCart, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';

export const Header: React.FC = () => {
  const { cart, toggleCart, settings } = useStore();
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-[#FDF8F3] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/admin/login" className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
          <Settings size={22} className="opacity-40 hover:opacity-100" />
        </Link>
        
        <Link to="/" className="flex-1 flex justify-center">
          {settings.logo_url ? (
            <img src={settings.logo_url} alt={settings.platform_name} className="h-10 object-contain" />
          ) : (
            <h1 className="text-lg font-extrabold text-orange-600">
              {settings.platform_name}
            </h1>
          )}
        </Link>

        <button 
          onClick={() => toggleCart(true)}
          className="relative p-2 text-gray-700 hover:text-orange-600 transition-colors"
        >
          <ShoppingCart size={22} />
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-red-500 rounded-full">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
