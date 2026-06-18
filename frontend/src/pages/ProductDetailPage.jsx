import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { productsApi } from '../services/api';

const formatter = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' });

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    productsApi
      .detail(id)
      .then(({ data }) => setProduct(data))
      .catch(() => setError('Ürün detayı bulunamadı.'));
  }, [id]);

  if (error) {
    return <div className="rounded-md border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>;
  }

  if (!product) {
    return <div className="rounded-md border border-slate-200 bg-white p-6 text-slate-500">Yükleniyor...</div>;
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div className="flex min-h-96 items-center justify-center rounded-lg bg-slate-100 p-8 text-xl font-bold text-slate-500">
        {product.kategoriAdi || 'Ürün'}
      </div>
      <div className="space-y-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-teal-700">
          <ArrowLeft className="h-4 w-4" />
          Ürünlere dön
        </Link>
        <div>
          <p className="text-sm font-semibold uppercase text-teal-700">{product.kategoriAdi}</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">{product.urunAdi}</h1>
          <p className="mt-2 text-slate-600">{product.saticiAdi}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-3xl font-bold text-slate-950">{formatter.format(product.urunFiyat)}</p>
          <p className="mt-1 text-sm text-slate-500">Stok: {product.urunStok}</p>
          <button
            onClick={() => addToCart(product)}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-teal-700 px-4 py-3 font-semibold text-white hover:bg-teal-800"
          >
            <ShoppingCart className="h-5 w-5" />
            Sepete ekle
          </button>
        </div>
      </div>
    </section>
  );
}
