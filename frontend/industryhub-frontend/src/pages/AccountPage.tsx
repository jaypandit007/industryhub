import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useUI } from '../context/UIContext';
import { getProfile, updateProfile, changePassword } from '../api/buyer';
import { getBuyerRFQs } from '../api/rfq';

type Tab = 'profile' | 'rfqs' | 'password';

export default function AccountPage() {
  const { user, isLoggedIn } = useAuth();
  const { openAuth, showToast } = useUI();
  const [tab, setTab] = useState<Tab>('profile');
  const [rfqs, setRfqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [profileForm, setProfileForm] = useState<any>({});
  const [pwForm, setPwForm] = useState({ current_password: '', new_password: '' });

  useEffect(() => {
    if (!isLoggedIn) return;
    getProfile().then(p => { setProfileForm(p); }).catch(console.error);
    getBuyerRFQs().then(setRfqs).catch(console.error);
  }, [isLoggedIn]);

  if (!isLoggedIn) return (
    <div className="empty-state" style={{ marginTop: 'var(--nav-h)', paddingTop: 100 }}>
      <div className="empty-state-icon">🔒</div>
      <div className="empty-state-title">Login Required</div>
      <div className="empty-state-desc">Please login to view your account dashboard.</div>
      <button className="btn-primary" style={{ marginTop: 24 }} onClick={openAuth}>Login / Register</button>
    </div>
  );

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(profileForm);
      showToast('Profile updated successfully!', '✅');
    } catch { showToast('Failed to update profile.', '❌'); }
    finally { setLoading(false); }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await changePassword(pwForm.current_password, pwForm.new_password);
      showToast('Password changed!', '✅');
      setPwForm({ current_password: '', new_password: '' });
    } catch { showToast('Failed to change password.', '❌'); }
    finally { setLoading(false); }
  };

  const rfqStatusClass: Record<string, string> = { open: 'rfq-status-open', quoted: 'rfq-status-quoted', closed: 'rfq-status-closed' };

  return (
    <div style={{ marginTop: 'var(--nav-h)' }}>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-title">My Account</div>
          <div className="page-desc">Welcome back, {user?.name}</div>
        </div>
      </div>
      <div className="account-layout">
        {/* Sidebar nav */}
        <div className="account-nav">
          {([['profile', '👤', 'Profile'], ['rfqs', '📋', 'My RFQs'], ['password', '🔑', 'Change Password']] as [Tab, string, string][]).map(([t, icon, label]) => (
            <button key={t} className={`account-nav-item ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              <span>{icon}</span>{label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="account-panel">
          {tab === 'profile' && (
            <>
              <div className="account-panel-title">Profile Information</div>
              <form onSubmit={handleProfileSave}>
                <div className="form-row-2">
                  <div className="form-row"><label className="form-label">Full Name</label><input className="form-input" value={profileForm.name || ''} onChange={e => setProfileForm((f: any) => ({ ...f, name: e.target.value }))} /></div>
                  <div className="form-row"><label className="form-label">Phone</label><input className="form-input" value={profileForm.phone || ''} onChange={e => setProfileForm((f: any) => ({ ...f, phone: e.target.value }))} /></div>
                </div>
                <div className="form-row"><label className="form-label">Email (read-only)</label><input className="form-input" value={profileForm.email || ''} readOnly style={{ opacity: 0.6 }} /></div>
                <div className="form-row"><label className="form-label">Company Name</label><input className="form-input" value={profileForm.company_name || ''} onChange={e => setProfileForm((f: any) => ({ ...f, company_name: e.target.value }))} /></div>
                <div className="form-row"><label className="form-label">GST Number</label><input className="form-input" value={profileForm.gst_number || ''} onChange={e => setProfileForm((f: any) => ({ ...f, gst_number: e.target.value }))} /></div>
                <div className="form-row-2">
                  <div className="form-row"><label className="form-label">City</label><input className="form-input" value={profileForm.city || ''} onChange={e => setProfileForm((f: any) => ({ ...f, city: e.target.value }))} /></div>
                  <div className="form-row"><label className="form-label">State</label><input className="form-input" value={profileForm.state || ''} onChange={e => setProfileForm((f: any) => ({ ...f, state: e.target.value }))} /></div>
                </div>
                <button type="submit" className="btn-submit" style={{ marginTop: 8 }} disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
              </form>
            </>
          )}

          {tab === 'rfqs' && (
            <>
              <div className="account-panel-title">My RFQ History</div>
              {rfqs.length === 0 ? (
                <div className="empty-state" style={{ padding: '48px 0' }}>
                  <div className="empty-state-icon">📋</div>
                  <div className="empty-state-title">No RFQs yet</div>
                  <div className="empty-state-desc">Submit your first request for quotation to get started.</div>
                </div>
              ) : (
                rfqs.map(rfq => (
                  <div key={rfq.id} className="rfq-history-item">
                    <div className="rfq-history-req">{rfq.requirement}</div>
                    <div className="rfq-history-meta">
                      <span className={`rfq-status ${rfqStatusClass[rfq.status] || 'rfq-status-open'}`}>{rfq.status}</span>
                      {rfq.quantity && <span style={{ fontSize: 12, color: 'var(--ink-4)' }}>Qty: {rfq.quantity}</span>}
                      {rfq.categories && <span className="badge badge-blue">{rfq.categories.name}</span>}
                      <span className="rfq-date">{new Date(rfq.created_at).toLocaleDateString('en-IN')}</span>
                    </div>
                  </div>
                ))
              )}
            </>
          )}

          {tab === 'password' && (
            <>
              <div className="account-panel-title">Change Password</div>
              <form onSubmit={handlePasswordChange} style={{ maxWidth: 400 }}>
                <div className="form-row"><label className="form-label">Current Password</label><input className="form-input" type="password" value={pwForm.current_password} onChange={e => setPwForm(f => ({ ...f, current_password: e.target.value }))} /></div>
                <div className="form-row"><label className="form-label">New Password</label><input className="form-input" type="password" value={pwForm.new_password} onChange={e => setPwForm(f => ({ ...f, new_password: e.target.value }))} /></div>
                <button type="submit" className="btn-submit" style={{ marginTop: 8 }} disabled={loading}>{loading ? 'Updating...' : 'Change Password'}</button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
