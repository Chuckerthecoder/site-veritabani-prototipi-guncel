import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ordersApi } from '../services/api';

const formatter = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' });

export default function CartPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { items, updateQuantity, clearCart, total } = useCart();

  const checkout = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    for (const item of items) {
      await ordersApi.create({ urunID: item.urunID, adet: item.quantity, odemeTuru: 'Kredi Karti' });
    }

    clearCart();
    navigate('/');
  };

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-950">Sepetim</h1>
      {items.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <p className="text-slate-600">Sepetiniz boş.</p>
          <Link className="mt-4 inline-block rounded-md bg-teal-700 px-4 py-2 font-semibold text-white" to="/">
            Ürünlere git
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.urunID} className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-semibold text-slate-950">{item.urunAdi}</p>
                  <p className="text-sm text-slate-500">{formatter.format(item.urunFiyat)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="rounded-md border p-2" onClick={() => updateQuantity(item.urunID, item.quantity - 1)}>
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-semibold">{item.quantity}</span>
                  <button className="rounded-md border p-2" onClick={() => updateQuantity(item.urunID, item.quantity + 1)}>
                    <Plus className="h-4 w-4" />
                  </button>
                  <button className="rounded-md border p-2 text-red-600" onClick={() => updateQuantity(item.urunID, 0)}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex justify-between text-lg font-bold">
              <span>Toplam</span>
              <span>{formatter.format(total)}</span>
            </div>
            <button onClick={checkout} className="mt-5 w-full rounded-md bg-slate-950 px-4 py-3 font-semibold text-white hover:bg-slate-800">
              Siparişi tamamla
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
