import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Dashboard({ guestMode = false }) {
  const demoNotes = [{ _id: 'welcome', title: 'Selamat datang di Note', content: 'Ruang sederhana untuk menangkap ide, rencana, dan hal penting lainnya.' }, { _id: 'focus', title: 'Fokus hari ini', content: 'Tulis satu hal kecil yang ingin kamu selesaikan.' }];
  const [notes, setNotes] = useState(guestMode ? demoNotes : []);
  const [form, setForm] = useState({ title: '', content: '' });
  const navigate = useNavigate();
  const BASE_URL = 'https://note-app-8r1f.onrender.com';
  const fetchNotes = useCallback(async () => {
    if (guestMode) return;
    try { const res = await axios.get(`${BASE_URL}/api/notes`, { headers: { Authorization: localStorage.getItem('token') } }); setNotes(Array.isArray(res.data) ? res.data : []); }
    catch (err) { localStorage.removeItem('token'); toast.error('Sesi login habis.'); navigate('/login', { replace: true }); }
  }, [guestMode, navigate]);
  const handleSubmit = async (e) => { e.preventDefault(); if (guestMode) return toast.info('Masuk atau daftar untuk menyimpan catatanmu.'); try { await axios.post(`${BASE_URL}/api/notes`, form, { headers: { Authorization: localStorage.getItem('token') } }); setForm({ title: '', content: '' }); toast.success('Catatan berhasil ditambahkan!'); fetchNotes(); } catch (err) { toast.error('Gagal menambahkan catatan'); } };
  const handleDelete = async (id) => { try { await axios.delete(`${BASE_URL}/api/notes/${id}`, { headers: { Authorization: localStorage.getItem('token') } }); fetchNotes(); } catch (err) { toast.error('Gagal menghapus catatan'); } };
  useEffect(() => { if (!guestMode) { if (!localStorage.getItem('token')) navigate('/login', { replace: true }); else fetchNotes(); } }, [fetchNotes, guestMode, navigate]);
  return <div className="min-h-screen bg-slate-950 p-4 sm:p-8"><div className="mx-auto max-w-5xl rounded-3xl bg-slate-50 p-5 shadow-2xl sm:p-8">
    {guestMode && <div className="mb-6 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">👋 Mode tamu — contoh catatan bersifat read-only. <button onClick={() => navigate('/login')} className="font-bold underline">Masuk untuk mulai menulis</button></div>}
    <div className="mb-8 flex items-center justify-between"><div><p className="text-sm font-bold uppercase tracking-widest text-emerald-600">Note workspace</p><h2 className="text-3xl font-black text-slate-900">Catatanmu</h2></div><button onClick={() => guestMode ? navigate('/login') : (localStorage.removeItem('token'), navigate('/login'))} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold">{guestMode ? 'Masuk' : 'Keluar'}</button></div>
    <form onSubmit={handleSubmit} className="mb-10 space-y-4 rounded-2xl border border-slate-200 bg-white p-5">{guestMode && <p className="text-sm font-semibold text-slate-500">🔒 Masuk untuk membuat catatan pribadi.</p>}<input required={!guestMode} placeholder="Judul catatan" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="field"/><textarea required={!guestMode} placeholder="Apa yang ada di pikiranmu?" value={form.content} onChange={e=>setForm({...form,content:e.target.value})} className="field h-28"/><button className="w-full rounded-xl bg-slate-900 py-3 font-bold text-white hover:bg-emerald-600">＋ Tambah catatan</button></form>
    <h3 className="mb-4 text-xl font-bold text-slate-800">Catatan terbaru</h3><div className="grid gap-4 md:grid-cols-2">{notes.map(note => <article key={note._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><h4 className="text-lg font-bold">{note.title}</h4><p className="mt-2 text-slate-600">{note.content}</p>{!guestMode && <button onClick={() => handleDelete(note._id)} className="mt-4 text-sm font-bold text-red-500">Hapus</button>}</article>)}</div>
  </div></div>;
}
export default Dashboard;
