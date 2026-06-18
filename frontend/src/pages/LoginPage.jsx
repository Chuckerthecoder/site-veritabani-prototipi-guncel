import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ mail: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
      navigate('/');
    } catch {
      setError('Giriş başarısız. Bilgileri kontrol edin.');
    }
  };

  return (
    <section className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-950">Giriş yap</h1>
      {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <form onSubmit={submit} className="mt-6 space-y-4">
        <input
          type="email"
          value={form.mail}
          onChange={(event) => setForm({ ...form, mail: event.target.value })}
          className="w-full rounded-md border border-slate-300 px-3 py-2"
          placeholder="Mail"
          required
        />
        <input
          type="password"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          className="w-full rounded-md border border-slate-300 px-3 py-2"
          placeholder="Şifre"
          required
        />
        <button className="w-full rounded-md bg-teal-700 px-4 py-3 font-semibold text-white hover:bg-teal-800">Giriş yap</button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Hesabınız yok mu? <Link className="font-semibold text-teal-700" to="/register">Kayıt olun</Link>
      </p>
    </section>
  );
}
