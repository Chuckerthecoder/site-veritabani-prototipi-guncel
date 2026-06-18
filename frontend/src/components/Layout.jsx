import { Link, NavLink, Outlet } from 'react-router-dom';
import { BarChart3, LogOut, ShoppingCart, Store, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-white'}`;

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-[#f7f7f4]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-slate-950">
            <Store className="h-6 w-6 text-teal-700" />
            Site Prototipi
          </Link>
          <nav className="flex items-center gap-2">
            <NavLink to="/" className={linkClass}>
              Ürünler
            </NavLink>
            <NavLink to="/cart" className={linkClass}>
              <span className="inline-flex items-center gap-1">
                <ShoppingCart className="h-4 w-4" />
                {itemCount}
              </span>
            </NavLink>
            {user?.mail === 'admin@siteprototipi.com' && (
              <NavLink to="/admin" className={linkClass}>
                <span className="inline-flex items-center gap-1">
                  <BarChart3 className="h-4 w-4" />
                  Admin
                </span>
              </NavLink>
            )}
            {user ? (
              <button
                onClick={logout}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-white"
              >
                <LogOut className="h-4 w-4" />
                Çıkış
              </button>
            ) : (
              <NavLink to="/login" className={linkClass}>
                <span className="inline-flex items-center gap-1">
                  <UserRound className="h-4 w-4" />
                  Giriş
                </span>
              </NavLink>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
