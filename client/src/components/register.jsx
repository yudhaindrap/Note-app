
import React, { useState } from 'react';
import axios from '../api';
import { API_URL } from '../api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthLayout, UserIcon, LockIcon } from './AuthLayout';
import 'react-toastify/dist/ReactToastify.css';

function Register() {
  const [form, setForm] = useState({
    username: '',
    password: ''
  }),
    [loading, setLoading] = useState(false),
    navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();

    if (!form.username.trim() || !form.password) {
      return toast.error('Username dan password wajib diisi.');
    }

    setLoading(true);

    try {
      const r = await axios.post(`${API_URL}/api/auth/register`, form);

      toast.success(r.data.msg || 'Pendaftaran berhasil!');

      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Gagal mendaftar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout mode="register">
      <p className="auth-eyebrow">
        Mulai perjalananmu
      </p>

      <h2 className="auth-title">
        Buat akun baru
      </h2>

      <p className="auth-subtitle">
        Bangun ruang pribadi untuk ide dan catatan pentingmu.
      </p>

      <form onSubmit={submit} className="auth-form">
        <label>
          Username

          <div className="input-with-icon">
            <UserIcon />

            <input
              required
              placeholder="Pilih username"
              value={form.username}
              onChange={e => setForm({
                ...form,
                username: e.target.value
              })}
            />
          </div>
        </label>

        <label>
          Password

          <div className="input-with-icon">
            <LockIcon />

            <input
              required
              type="password"
              placeholder="Buat password"
              value={form.password}
              onChange={e => setForm({
                ...form,
                password: e.target.value
              })}
            />
          </div>
        </label>

        <button
          disabled={loading}
          className="auth-submit"
        >
          {loading ? 'Mendaftarkan...' : 'Buat akun'}
        </button>
      </form>
    </AuthLayout>
  );
}

export default Register;
