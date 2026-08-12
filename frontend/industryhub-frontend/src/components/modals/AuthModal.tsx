import React, { useState } from 'react';
import { login, register } from '../../api/auth';
import { useUI } from '../../context/UIContext';
import { useAuth } from '../../context/AuthContext';

interface Props { open: boolean; onClose: () => void; }

type Mode = 'login' | 'register';

export default function AuthModal({ open, onClose }: Props) {
  const [mode, setMode] = useState<Mode>('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', company_name: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { showToast } = useUI();
  const { setUser } = useAuth();

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      let result;
      if (mode === 'login') {
        result = await login(form.email, form.password);
      } else {
        result = await register({ name: form.name, email: form.email, password: form.password, phone: form.phone, company_name: form.company_name });
      }
      if (result?.buyer) setUser(result.buyer);
      showToast(mode === 'login' ? 'Welcome back!' : 'Account created!', '👋');
      onClose();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Something went wrong. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div className={`modal-overlay ${open ? 'open' : ''}`} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" style={{ maxWidth: 460 }}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-title">{mode === 'login' ? 'Welcome Back' : 'Create Account'}</div>
        <div className="modal-sub">{mode === 'login' ? 'Login to your Industry Hub account.' : 'Join Ahmedabad\'s #1 industrial marketplace.'}</div>
        <div className="modal-tabs">
          <button className={`modal-tab ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>Login</button>
          <button className={`modal-tab ${mode === 'register' ? 'active' : ''}`} onClick={() => setMode('register')}>Register</button>
        </div>
        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <>
              <div className="form-row">
                <label className="form-label">Full Name *</label>
                <input className="form-input" name="name" placeholder="e.g. Rajesh Patel" value={form.name} onChange={handleChange} required />
              </div>
              <div className="form-row">
                <label className="form-label">Company Name</label>
                <input className="form-input" name="company_name" placeholder="e.g. Patel Engineering" value={form.company_name} onChange={handleChange} />
              </div>
              <div className="form-row">
                <label className="form-label">Phone</label>
                <input className="form-input" name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
              </div>
            </>
          )}
          <div className="form-row">
            <label className="form-label">Email Address *</label>
            <input className="form-input" name="email" type="email" placeholder="you@company.com" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label className="form-label">Password *</label>
            <input className="form-input" name="password" type="password" placeholder="Min. 8 characters" value={form.password} onChange={handleChange} required />
          </div>
          {error && <div style={{ color: '#dc2626', fontSize: 13, marginBottom: 12, padding: '8px 12px', background: '#fee2e2', borderRadius: 8 }}>{error}</div>}
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login →' : 'Create Account →'}
          </button>
          <p className="modal-note">🔒 Your data is safe and secure with us.</p>
        </form>
      </div>
    </div>
  );
}
