import React from 'react';
import { Link } from 'react-router-dom';

export function NoteMark({ className = '' }) {
  return <span className={`note-mark ${className}`} aria-hidden="true">N</span>;
}

export function AuthLayout({ mode, children }) {
  const isLogin = mode === 'login';
  return <main className="auth-page">
    <div className="auth-shell">
      <section className="auth-brand-panel">
        <div className="auth-brand"><NoteMark /> <span>note<span className="text-emerald-300">.</span></span></div>
        <div className="auth-brand-content">
          <p className="auth-eyebrow">Ruang kerja personal</p>
          <h1>{isLogin ? 'Simpan ide. Wujudkan rencana.' : 'Mulai menata ide hari ini.'}</h1>
          <p className="auth-description">Catat hal penting, susun pemikiran, dan temukan kembali inspirasi kapan saja dalam satu ruang yang teratur.</p>
          <div className="auth-feature-list">
            <div><span className="feature-icon">01</span><span><b>Fokus tanpa distraksi</b><small>Tulis dengan tenang dan terarah.</small></span></div>
            <div><span className="feature-icon">02</span><span><b>Teratur dan mudah dicari</b><small>Gunakan tag, pencarian, dan arsip.</small></span></div>
          </div>
        </div>
        <div className="auth-brand-footer">Private workspace for your best ideas.</div>
      </section>
      <section className="auth-form-panel">
        <div className="auth-mobile-brand"><NoteMark /> <span>note<span className="text-emerald-500">.</span></span></div>
        <div className="auth-form-content">{children}</div>
        <p className="auth-switch">{isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'} <Link to={isLogin ? '/register' : '/login'}>{isLogin ? 'Daftar gratis' : 'Masuk sekarang'}</Link></p>
      </section>
    </div>
  </main>;
}

export function UserIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-3.4 3-5.2 7-5.2s6.3 1.8 7 5.2"/></svg>; }
export function LockIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>; }
