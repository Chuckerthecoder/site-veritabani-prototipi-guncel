import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { productsApi } from '../services/api';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true);
        const { data } = await productsApi.list({ search: search || null });
        setProducts(data);
        setError('');
      } catch {
        setError('Ürünler yüklenemedi. API çalışıyor mu kontrol edin.');
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timeoutId);
  }, [search]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-950">Ürünler</h1>
          <p className="mt-2 max-w-2xl text-slate-600">Veritabanındaki ürünler API üzerinden listelenir.</p>
        </div>
        <label className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            placeholder="Ürün ara"
          />
        </label>
      </div>

      {error && <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {loading ? (
        <div className="rounded-md border border-slate-200 bg-white p-6 text-slate-500">Yükleniyor...</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.urunID} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
