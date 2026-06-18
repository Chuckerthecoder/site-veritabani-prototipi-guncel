import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ ad: '', soyad: '', mail: '', password: '', sehir: '' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    try {
      await register(form);
      navigate('/');
    } catch {
      setError('Kayıt oluşturulamadı. Mail adresi kullanılıyor olabilir.');
    }
  };

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <section className="mx-auto max-w-lg rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-950">Kayıt ol</h1>
      {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <input className="rounded-md border border-slate-300 px-3 py-2" placeholder="Ad" value={form.ad} onChange={(e) => update('ad', e.target.value)} required />
        <input className="rounded-md border border-slate-300 px-3 py-2" placeholder="Soyad" value={form.soyad} onChange={(e) => update('soyad', e.target.value)} required />
        <input className="sm:col-span-2 rounded-md border border-slate-300 px-3 py-2" type="email" placeholder="Mail" value={form.mail} onChange={(e) => update('mail', e.target.value)} required />
        <input className="rounded-md border border-slate-300 px-3 py-2" type="password" placeholder="Şifre" value={form.password} onChange={(e) => update('password', e.target.value)} required />
        <input className="rounded-md border border-slate-300 px-3 py-2" placeholder="Şehir" value={form.sehir} onChange={(e) => update('sehir', e.target.value)} />
        <button className="sm:col-span-2 rounded-md bg-teal-700 px-4 py-3 font-semibold text-white hover:bg-teal-800">Kayıt ol</button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Zaten hesabınız var mı? <Link className="font-semibold text-teal-700" to="/login">Giriş yapın</Link>
      </p>
    </section>
  );
}
