import React, { useState } from 'react';
import { submitRFQ } from '../../api/rfq';
import { useUI } from '../../context/UIContext';

interface Props { open: boolean; onClose: () => void; }

export default function RfqModal({ open, onClose }: Props) {
  const { showToast } = useUI();
  const [form, setForm] = useState({
    contact_name: '', phone: '', email: '', company_name: '',
    requirement: '', quantity: '', needed_by: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.contact_name || !form.phone || !form.requirement) {
      showToast('Please fill required fields.', '⚠️'); return;
    }
    setLoading(true);
    try {
      await submitRFQ(form);
      showToast('RFQ submitted! Our team will contact you within 2 hours.', '✅');
      onClose();
      setForm({ contact_name: '', phone: '', email: '', company_name: '', requirement: '', quantity: '', needed_by: '' });
    } catch {
      showToast('Failed to submit. Please try again.', '❌');
    } finally { setLoading(false); }
  };

  // Close on Escape
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <div className={`modal-overlay ${open ? 'open' : ''}`} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-title">Request a Quote</div>
        <div className="modal-sub">Fill in your requirement and our team will respond within 2 hours.</div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="form-label">Full Name *</label>
            <input className="form-input" name="contact_name" placeholder="e.g. Rajesh Patel" value={form.contact_name} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label className="form-label">Company Name</label>
            <input className="form-input" name="company_name" placeholder="e.g. Patel Engineering Works" value={form.company_name} onChange={handleChange} />
          </div>
          <div className="form-row-2">
            <div className="form-row" style={{ marginBottom: 0 }}>
              <label className="form-label">Mobile Number *</label>
              <input className="form-input" name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-row" style={{ marginBottom: 0 }}>
              <label className="form-label">Email</label>
              <input className="form-input" name="email" type="email" placeholder="you@company.com" value={form.email} onChange={handleChange} />
            </div>
          </div>
          <div className="form-row" style={{ marginTop: 18 }}>
            <label className="form-label">Product Requirement *</label>
            <textarea className="form-textarea" name="requirement" placeholder="Describe the industrial parts you need — include material, grade, dimensions if known..." value={form.requirement} onChange={handleChange} />
          </div>
          <div className="form-row-2">
            <div className="form-row" style={{ marginBottom: 0 }}>
              <label className="form-label">Quantity</label>
              <input className="form-input" name="quantity" placeholder="e.g. 50 pcs" value={form.quantity} onChange={handleChange} />
            </div>
            <div className="form-row" style={{ marginBottom: 0 }}>
              <label className="form-label">Target Delivery</label>
              <input className="form-input" name="needed_by" placeholder="e.g. 7 days" value={form.needed_by} onChange={handleChange} />
            </div>
          </div>
          <div className="form-row" style={{ marginTop: 18 }}>
            <label className="form-label">Upload Drawing / Spec Sheet <span style={{ color: 'var(--ink-4)', fontWeight: 400 }}>(optional)</span></label>
            <button type="button" className="upload-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Click to Upload PDF, DXF, or Image
            </button>
          </div>
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit RFQ Request →'}
          </button>
          <p className="modal-note">🔒 Your data is confidential. We only share with matching verified vendors.</p>
        </form>
      </div>
    </div>
  );
}
