
import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { API_URL, authConfig } from '../api';

const demo = [
  {
    _id: '1',
    title: 'Selamat datang di Note',
    content: 'Ruang untuk ide dan rencana.',
    tags: ['mulai'],
    isPinned: true
  },
  {
    _id: '2',
    title: 'Fokus hari ini',
    content: 'Selesaikan satu hal kecil.',
    tags: ['fokus']
  }
];

function Dashboard({ guestMode = false }) {
  const nav = useNavigate(),
    [notes, setNotes] = useState(guestMode ? demo : []),
    [view, setView] = useState('all'),
    [q, setQ] = useState(''),
    [sort, setSort] = useState('newest'),
    [form, setForm] = useState({
      title: '',
      content: '',
      tags: ''
    }),
    [edit, setEdit] = useState(null),
    [dark, setDark] = useState(false);

  const load = useCallback(async () => {
    if (guestMode) return;

    try {
      const r = await axios.get(API_URL + '/api/notes', {
        ...authConfig(),
        params: { view, search: q, sort }
      });

      setNotes(r.data);
    } catch {
      localStorage.removeItem('token');
      nav('/login');
    }
  }, [guestMode, nav, q, sort, view]);

  useEffect(() => {
    load();
  }, [load]);

  const save = async e => {
    e.preventDefault();

    if (guestMode) return toast.info('Masuk untuk menyimpan catatan.');
    if (!form.title.trim()) return toast.error('Judul wajib diisi.');

    const d = {
      ...form,
      tags: form.tags.split(',').map(x => x.trim()).filter(Boolean)
    };

    try {
      if (edit) {
        await axios.put(API_URL + '/api/notes/' + edit._id, d, authConfig());
      } else {
        await axios.post(API_URL + '/api/notes', d, authConfig());
      }

      setForm({ title: '', content: '', tags: '' });
      setEdit(null);
      load();
      toast.success('Catatan tersimpan.');
    } catch {
      toast.error('Gagal menyimpan.');
    }
  };

  const update = async (id, d) => {
    await axios.put(API_URL + '/api/notes/' + id, d, authConfig());
    load();
  };

  const logout = () => {
    localStorage.removeItem('token');
    nav('/login');
  };

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#f7f9f8] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <aside className="fixed inset-y-0 hidden w-64 border-r bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:block">
          <div className="mb-10 text-2xl font-black">
            <b className="mr-2 rounded-xl bg-emerald-500 px-3 py-1 text-white">N</b>
            note.
          </div>

          {[
            ['all', ' Semua'],
            ['pinned', ' Favorit'],
            ['archive', ' Arsip'],
            ['trash', ' Sampah']
          ].map(x => (
            <button
              key={x[0]}
              onClick={() => setView(x[0])}
              className="block w-full rounded-xl px-4 py-3 text-left font-semibold text-slate-500 hover:bg-emerald-50"
            >
              {x[1]}
            </button>
          ))}

          <button
            onClick={() => setDark(!dark)}
            className="absolute bottom-16 text-sm text-slate-500"
          >
            {dark ? ' Terang' : ' Gelap'}
          </button>

          <button
            onClick={guestMode ? () => nav('/login') : logout}
            className="absolute bottom-7 text-sm text-slate-500"
          >
             {guestMode ? 'Masuk' : 'Keluar'}
          </button>
        </aside>

        <main className="mx-auto max-w-7xl px-4 py-7 sm:px-8 lg:ml-64 lg:px-12">
          <header className="mb-8 flex justify-between">
            <div>
              <p className="font-semibold text-emerald-600">
                Ruang pribadimu
              </p>
              <h1 className="text-3xl font-black sm:text-4xl">
                Selamat datang kembali.
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Simpan ide. Susun rencana. Wujudkan hal penting.
              </p>
            </div>

            <button
              onClick={guestMode ? () => nav('/login') : logout}
              className="h-fit rounded-xl border bg-white px-4 py-2 text-sm font-bold dark:bg-slate-900"
            >
              {guestMode ? 'Masuk' : 'Keluar'}
            </button>
          </header>

          {guestMode && (
            <div className="mb-6 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">
               Mode tamu.{' '}
              <button
                onClick={() => nav('/register')}
                className="font-bold underline"
              >
                Daftar gratis
              </button>
              {' '}untuk menyimpan.
            </div>
          )}

          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <div className="stat-card">
              <span>Catatan aktif</span>
              <strong>{notes.length}</strong>
            </div>

            <div className="stat-card">
              <span>Favorit</span>
              <strong>{notes.filter(n => n.isPinned).length}</strong>
            </div>

            <div className="stat-card">
              <span>Kata tertulis</span>
              <strong>
                {notes.reduce(
                  (s, n) => s + (n.content || '').split(/\s+/).length,
                  0
                )}
              </strong>
            </div>
          </div>

          <section className="mb-8 rounded-3xl border bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex justify-between">
              <h2 className="text-xl font-black">
                {edit ? 'Edit catatan' : 'Catatan baru'}
              </h2>

              {edit && (
                <button
                  onClick={() => {
                    setEdit(null);
                    setForm({ title: '', content: '', tags: '' });
                  }}
                >
                  Batal
                </button>
              )}
            </div>

            <form onSubmit={save} className="space-y-3">
              <input
                className="field font-bold"
                placeholder="Judul catatan"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
              />

              <textarea
                className="field min-h-28"
                placeholder="Mulai menulis di sini..."
                value={form.content}
                onChange={e => setForm({ ...form, content: e.target.value })}
              />

              <div className="flex gap-3">
                <input
                  className="field"
                  placeholder="Tag, pisahkan dengan koma"
                  value={form.tags}
                  onChange={e => setForm({ ...form, tags: e.target.value })}
                />

                <button className="rounded-xl bg-slate-900 px-5 font-bold text-white">
                  {edit ? 'Simpan' : ' Simpan'}
                </button>
              </div>
            </form>
          </section>

          <div className="mb-5 flex flex-wrap justify-between gap-3">
            <h2 className="text-2xl font-black">Catatanmu</h2>

            <div className="flex gap-2">
              <input
                className="field py-2"
                placeholder="Cari..."
                value={q}
                onChange={e => setQ(e.target.value)}
              />

              <select
                className="rounded-xl border px-3 dark:bg-slate-900"
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                <option value="newest">Terbaru</option>
                <option value="oldest">Terlama</option>
                <option value="title">Judul</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {notes.map(n => (
              <article className="note-card" key={n._id}>
                <div className="flex justify-between">
                  <div>
                    {(n.tags || []).map(t => (
                      <span className="tag" key={t}>
                        #{t}
                      </span>
                    ))}

                    <h3 className="mt-2 text-xl font-black">
                      {n.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => !guestMode && update(n._id, { isPinned: !n.isPinned })}
                    className={n.isPinned ? 'text-amber-500' : 'text-slate-300'}
                  >
                    
                  </button>
                </div>

                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {n.content || 'Catatan tanpa isi.'}
                </p>

                <div className="mt-5 flex justify-end gap-3 border-t pt-3 text-xs font-bold">
                  <button
                    disabled={guestMode}
                    onClick={() => {
                      setEdit(n);
                      setForm({
                        title: n.title,
                        content: n.content || '',
                        tags: (n.tags || []).join(', ')
                      });
                    }}
                  >
                    Edit
                  </button>

                  {view === 'trash' ? (
                    <button onClick={() => update(n._id, { isDeleted: false })}>
                      Pulihkan
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => update(n._id, { isArchived: !n.isArchived })}
                      >
                        Arsipkan
                      </button>

                      <button
                        className="text-rose-600"
                        onClick={() => update(n._id, { isDeleted: true })}
                      >
                        Hapus
                      </button>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
