import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, User, List as ListIcon, LogOut } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export const AdminLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [session, setSession] = useState<any>(null);
  
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate('/admin/login');
      else setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) navigate('/admin/login');
      else setSession(session);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  if (!session) return null;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <aside className="w-64 bg-gray-900 text-white p-6 flex flex-col gap-6 flex-shrink-0">
        <div className="font-bold text-orange-400 text-xl">Admin Hub</div>
        <nav className="flex flex-col gap-2 text-sm font-medium">
          <Link 
            to="/admin/dashboard" 
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === '/admin/dashboard' ? 'bg-orange-500/10 text-orange-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <Link 
            to="/admin/profile" 
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === '/admin/profile' ? 'bg-orange-500/10 text-orange-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <User size={18} />
            Profil
          </Link>
          <Link 
            to="/admin/catalog" 
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === '/admin/catalog' ? 'bg-orange-500/10 text-orange-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <ListIcon size={18} />
            Katalog Produk
          </Link>
        </nav>
        <div className="mt-auto pt-6 border-t border-gray-800">
          <button 
            onClick={() => supabase.auth.signOut()}
            className="text-sm font-medium text-red-400 flex items-center gap-2 hover:text-red-300 transition-colors w-full p-2 rounded-lg hover:bg-red-400/10"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto w-full">
        <Outlet />
      </main>
    </div>
  );
};
