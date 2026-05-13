import React, { useState, useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';
import { Category } from '../store/useStore';
import { Search, LayoutGrid, List, Loader2 } from 'lucide-react';
import { ImageModal } from '../components/ImageModal';
import { useStore } from '../store/useStore';

const categories: Category[] = ['Semua', 'Makanan', 'Minuman', 'Snack'];

export const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  
  const { products, isLoading } = useStore();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'Semua' || product.category === activeCategory;
      const searchLower = searchQuery.toLowerCase();
      
      const productName = product.name || '';
      const vendorName = product.vendor_name || '';
      
      const matchesSearch = 
        productName.toLowerCase().includes(searchLower) || 
        vendorName.toLowerCase().includes(searchLower);
      
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, products]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FDF8F3] flex flex-col items-center justify-center pb-24">
        <Loader2 className="w-8 h-8 text-orange-500 animate-spin mb-4" />
        <p className="text-gray-500 font-medium">Memuat menu...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF8F3] flex flex-col pb-24">
      <div id="menu-section" className="max-w-7xl mx-auto w-full px-4 mt-4 flex-1 flex flex-col gap-4">
        
        {/* Search */}
        <div className="sticky top-[64px] z-30 bg-[#FDF8F3] pt-2 pb-2">
          <div className="flex gap-2 items-center">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Cari warung atau makanan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 bg-white focus:outline-none focus:ring-1 focus:ring-orange-500 text-sm"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-gray-400" />
              </div>
            </div>
            
            <div className="flex bg-white rounded-full border border-gray-200 p-1">
              <button 
                onClick={() => setLayout('grid')}
                className={`p-1.5 rounded-full transition-colors ${layout === 'grid' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                aria-label="Grid view"
              >
                <LayoutGrid size={16} />
              </button>
              <button 
                onClick={() => setLayout('list')}
                className={`p-1.5 rounded-full transition-colors ${layout === 'list' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                aria-label="List view"
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-orange-500 rounded-xl p-4 text-white shadow-sm mt-2">
          <h2 className="text-lg font-bold">Pesan Makanan & Minuman</h2>
          <p className="text-xs opacity-90 mt-1">Langsung antar via WhatsApp</p>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`items-center px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                activeCategory === category
                  ? 'bg-orange-100 text-orange-700'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid / List */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search size={32} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Tidak ada produk ditemukan</h3>
            <p className="text-gray-500 text-sm">Coba ubah kata kunci atau kategori pencarian Anda.</p>
          </div>
        ) : (
          <div className={
            layout === 'grid' 
              ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6" 
              : "flex flex-col gap-3 sm:gap-4"
          }>
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onImageClick={setZoomedImage}
                layout={layout}
              />
            ))}
          </div>
        )}
      </div>

      <ImageModal imageUrl={zoomedImage} onClose={() => setZoomedImage(null)} />
    </div>
  );
};
