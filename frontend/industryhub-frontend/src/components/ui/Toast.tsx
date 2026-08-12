import React, { useEffect } from 'react';
import { useUI } from '../../context/UIContext';

export default function Toast({ toast }: { toast: { msg: string; icon?: string } | null }) {
  return (
    <div className={`toast ${toast ? 'show' : ''}`}>
      <span className="toast-icon">{toast?.icon || '✅'}</span>
      <span>{toast?.msg}</span>
    </div>
  );
}
