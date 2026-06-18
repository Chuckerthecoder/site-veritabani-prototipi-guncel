import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const formatter = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' });

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex h-36 items-center justify-center rounded-md bg-slate-100 text-center text-sm font-semibold text-slate-500">
        {product.kategoriAdi || 'Ürün'}
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div>
          <Link to={`/products/${product.urunID}`} className="text-base font-semibold text-slate-950 hover:text-teal-700">
            {product.urunAdi}
          </Link>
          <p className="mt-1 text-sm text-slate-500">{product.saticiAdi}</p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3">
          <div>
            <p className="font-bold text-slate-950">{formatter.format(product.urunFiyat)}</p>
            <p className="text-xs text-slate-500">Stok: {product.urunStok}</p>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-teal-700 text-white hover:bg-teal-800"
            title="Sepete ekle"
          >
            <ShoppingBag className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
