import React, { useState } from 'react';
import axios from '../api';
import { API_URL } from '../api';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username.trim() || !form.password) return toast.error('Username dan password wajib diisi.');
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, form);
      localStorage.setItem('token', res.data.token); toast.success('Login berhasil!'); navigate('/dashboard');
    } catch (err) { toast.error(err.response?.data?.msg || 'Login gagal'); } finally { setLoading(false); }
  };
  return <main className="min-h-screen bg-slate-950 px-5 py-10 text-slate-900"><div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
    <section className="bg-gradient-to-br from-emerald-500 to-cyan-600 p-8 text-white md:p-12"><div className="mb-16 text-2xl font-black">N<span className="text-emerald-100">.</span>ote</div><p className="mb-3 text-sm font-semibold uppercase tracking-[.25em] text-emerald-100">Catatan lebih terarah</p><h1 className="text-4xl font-black leading-tight">Simpan ide.<br/>Wujudkan rencana.</h1><p className="mt-5 max-w-sm text-emerald-50">Ruang pribadi yang simpel untuk menulis, menyusun, dan menemukan kembali hal penting.</p><div className="mt-10 grid grid-cols-2 gap-3 text-sm"><div className="rounded-2xl bg-white/15 p-4">✦ Fokus<br/><span className="text-emerald-100">Tanpa distraksi</span></div><div className="rounded-2xl bg-white/15 p-4">⌁ Teratur<br/><span className="text-emerald-100">Akses kapan saja</span></div></div></section>
    <section className="p-8 md:p-12"><p className="text-sm font-semibold text-emerald-600">Selamat datang kembali</p><h2 className="mt-2 text-3xl font-black">Masuk ke ruangmu</h2><form onSubmit={handleSubmit} className="mt-8 space-y-4"><input required placeholder="Username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} className="field"/><input required type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="field"/><button disabled={loading} className="w-full rounded-xl bg-slate-900 py-3 font-bold text-white transition hover:bg-emerald-600 disabled:opacity-60">{loading?'Memproses...':'Masuk ke Note →'}</button></form><button onClick={()=>navigate('/guest')} className="mt-3 w-full rounded-xl border border-slate-200 py-3 font-semibold text-slate-600 transition hover:border-emerald-400 hover:text-emerald-600">Lihat sebagai tamu</button><p className="mt-6 text-center text-sm text-slate-500">Belum punya akun? <Link to="/register" className="font-bold text-emerald-600">Daftar gratis</Link></p></section>
  </div></main>;
}
export default Login;

