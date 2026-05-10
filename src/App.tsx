import React, { useState, useCallback, useEffect } from 'react';
import { Eye, CreditCard as Edit3, Sparkles, Heart } from 'lucide-react';
import type { BiodataState } from './types';
import { defaultBiodata, THEME_COLORS } from './data/defaults';
import EditorPanel from './components/editor/EditorPanel';
import PreviewPanel from './components/preview/PreviewPanel';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './index.css';

export default function App() {
  const [biodata, setBiodata] = useState<BiodataState>(defaultBiodata);
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Apply theme colors & dark mode to CSS vars
  useEffect(() => {
    const theme = THEME_COLORS.find(c => c.id === biodata.themeColorId) ?? THEME_COLORS[0];
    const root = document.documentElement;
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--primary-light', theme.primaryLight);
    root.style.setProperty('--primary-dark', theme.primaryDark);
    root.style.setProperty('--accent', theme.accent);
    if (biodata.darkMode) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
  }, [biodata.themeColorId, biodata.darkMode]);

  // Load saved draft from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('vivah-biodata-draft');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setBiodata(prev => ({ ...prev, ...parsed }));
      } catch {}
    }
  }, []);

  // Auto-save to localStorage on every change
  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('vivah-biodata-draft', JSON.stringify(biodata));
    }, 500);
    return () => clearTimeout(timer);
  }, [biodata]);

  const handleChange = useCallback((updates: Partial<BiodataState>) => {
    setBiodata(prev => ({ ...prev, ...updates }));
  }, []);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const handleExportJSON = () => {
    const json = JSON.stringify(biodata, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${biodata.fullName.replace(/\s+/g, '_') || 'biodata'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification('Biodata exported as JSON');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        setBiodata(prev => ({ ...prev, ...data }));
        showNotification('Biodata imported!');
      } catch {
        showNotification('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadPDF = async () => {
    const el = document.getElementById('biodata-print');
    if (!el) return;
    setSaving(true);
    try {
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
      });
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      const pageHeight = pdf.internal.pageSize.getHeight();
      let offset = 0;
      while (offset < pdfHeight) {
        if (offset > 0) pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, -offset, pdfWidth, pdfHeight);
        offset += pageHeight;
      }
      pdf.save(`${biodata.fullName.replace(/\s+/g, '_') || 'biodata'}_Biodata.pdf`);
      showNotification('PDF downloaded!');
    } catch {
      showNotification('PDF failed — try Print (Ctrl+P)');
    }
    setSaving(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      {/* ─── Header ─── */}
      <header style={{
        background: 'var(--card)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0, zIndex: 50,
        boxShadow: '0 1px 12px rgba(0,0,0,0.06)',
      }}>
        <div style={{
          maxWidth: 1440, margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 20px',
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34,
              background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
              borderRadius: 9,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(200,151,58,0.35)',
            }}>
              <Heart size={16} color="white" fill="white" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                <span className="font-display gold-text" style={{ fontSize: 17, fontWeight: 700 }}>Vivah</span>
                <span className="font-display" style={{ fontSize: 17, fontWeight: 700, color: 'var(--text)' }}>&nbsp;Biodata</span>
              </div>
              <div style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Marriage Biodata Builder
              </div>
            </div>
          </div>

          {/* Desktop right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'none' }} className="md-show">
              ✓ Auto-saved
            </div>
            <button
              onClick={() => { setBiodata(defaultBiodata); showNotification('Demo data restored'); }}
              className="btn-ghost"
              style={{ fontSize: 12 }}
            >
              <Sparkles size={13} /> Demo Data
            </button>

            {/* Mobile editor/preview toggle */}
            <div style={{ display: 'flex', gap: 2, background: 'var(--bg)', borderRadius: 8, padding: 3, border: '1px solid var(--border)' }}>
              <button
                onClick={() => setMobileView('editor')}
                className={`tab-btn ${mobileView === 'editor' ? 'active' : ''}`}
                style={{ padding: '5px 10px', fontSize: 12 }}
              >
                <Edit3 size={11} style={{ marginRight: 4 }} />Edit
              </button>
              <button
                onClick={() => setMobileView('preview')}
                className={`tab-btn ${mobileView === 'preview' ? 'active' : ''}`}
                style={{ padding: '5px 10px', fontSize: 12 }}
              >
                <Eye size={11} style={{ marginRight: 4 }} />Preview
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Toast Notification ─── */}
      {notification && (
        <div style={{
          position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          background: '#111', color: '#fff',
          padding: '10px 20px', borderRadius: 30,
          fontSize: 13, fontWeight: 500,
          boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
          zIndex: 9999,
          animation: 'fadeInUp 0.3s ease',
          whiteSpace: 'nowrap',
          borderLeft: '3px solid var(--primary)',
        }}>
          {notification}
        </div>
      )}

      {/* ─── PDF Saving Overlay ─── */}
      {saving && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.55)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9998, backdropFilter: 'blur(6px)',
        }}>
          <div style={{
            background: 'white', borderRadius: 14,
            padding: '28px 40px', textAlign: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}>
            <div style={{
              width: 42, height: 42,
              border: '3px solid #e5e5e5', borderTopColor: 'var(--primary)',
              borderRadius: '50%', margin: '0 auto 12px',
              animation: 'spin-slow 0.8s linear infinite',
            }} />
            <p style={{ margin: 0, fontWeight: 600, color: '#1a1a1a', fontSize: 14 }}>Generating PDF…</p>
            <p style={{ margin: '4px 0 0', color: '#888', fontSize: 12 }}>This may take a moment</p>
          </div>
        </div>
      )}

      {/* ─── Main Split Layout ─── */}
      <div style={{
        flex: 1,
        display: 'flex',
        maxWidth: 1440,
        width: '100%',
        margin: '0 auto',
        height: 'calc(100vh - 57px)',
        overflow: 'hidden',
      }}>
        {/* Editor Panel */}
        <div style={{
          width: 400,
          flexShrink: 0,
          borderRight: '1px solid var(--border)',
          display: mobileView === 'editor' ? 'flex' : 'none',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
          className="md-editor"
        >
          <EditorPanel
            biodata={biodata}
            onChange={handleChange}
            onExportJSON={handleExportJSON}
            onImportJSON={handleImportJSON}
          />
        </div>

        {/* Preview Panel */}
        <div style={{
          flex: 1,
          minWidth: 0,
          display: mobileView === 'preview' ? 'flex' : 'none',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
          className="md-preview"
        >
          <PreviewPanel
            biodata={biodata}
            onDownloadPDF={handleDownloadPDF}
          />
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (min-width: 768px) {
          .md-editor { display: flex !important; }
          .md-preview { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
