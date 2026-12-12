
import React, { useState } from 'react';
import axios from '../api';
import { API_URL } from '../api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthLayout, UserIcon, LockIcon } from './AuthLayout';
import 'react-toastify/dist/ReactToastify.css';

function Login() {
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
      const r = await axios.post(`${API_URL}/api/auth/login`, form);

      localStorage.setItem('token', r.data.token);
      toast.success('Login berhasil!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Login gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout mode="login">
      <p className="auth-eyebrow">
        Selamat datang kembali
      </p>

      <h2 className="auth-title">
        Masuk ke ruangmu
      </h2>

      <p className="auth-subtitle">
        Gunakan akunmu untuk melanjutkan aktivitas.
      </p>

      <form onSubmit={submit} className="auth-form">
        <label>
          Username

          <div className="input-with-icon">
            <UserIcon />

            <input
              required
              placeholder="Masukkan username"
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
              placeholder="Masukkan password"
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
          {loading ? 'Memproses...' : 'Masuk ke Note'}
        </button>
      </form>

      <button
        onClick={() => navigate('/guest')}
        className="auth-guest"
      >
        Lihat sebagai tamu
      </button>
    </AuthLayout>
  );
}

export default Login;
