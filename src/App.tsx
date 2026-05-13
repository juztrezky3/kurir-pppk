import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { CartDrawer } from './components/CartDrawer';
import { Home } from './pages/Home';
import { AdminAuth } from './pages/AdminAuth';
import { AdminLayout } from './components/layout/AdminLayout';
import { Dashboard } from './pages/admin/Dashboard';
import { Profile } from './pages/admin/Profile';
import { Catalog } from './pages/admin/Catalog';
import { useStore } from './store/useStore';
import { supabase } from './lib/supabase';

const AppLoader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const setSettings = useStore(state => state.setSettings);
  const setProducts = useStore(state => state.setProducts);
  const setIsLoading = useStore(state => state.setIsLoading);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      try {
        const [settingsRes, productsRes] = await Promise.all([
          supabase.from('settings').select('*').single(),
          supabase.from('products').select('*').order('created_at', { ascending: false })
        ]);

        if (!mounted) return;

        if (settingsRes.error) {
          console.error('Settings error:', settingsRes.error);
        } else if (settingsRes.data) {
          setSettings(settingsRes.data);
        }

        if (productsRes.error) {
          console.error('Products error:', productsRes.error);
        } else if (productsRes.data) {
          setProducts(productsRes.data);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };
    
    fetchData();

    return () => {
      mounted = false;
    };
  }, [setProducts, setSettings, setIsLoading]);

  return <>{children}</>;
};

// Layout for the public facing app
const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FDF8F3] text-gray-900">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      
      {/* Simple Footer */}
      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Kurir PPPK. All rights reserved.</p>
          <div className="mt-2 sm:mt-0 flex gap-4">
            <a href="#" className="hover:text-gray-900 transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Privasi</a>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
};

export default function App() {
  return (
    <AppLoader>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
        </Route>
        
        <Route path="/admin/login" element={<AdminAuth />} />
        
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="catalog" element={<Catalog />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </AppLoader>
  );
}
