import { useState, useEffect } from 'react';
import { Printer, Download, QrCode, X, Link, Copy, Check, Share2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import type { BiodataState } from '../../types';
import { THEME_COLORS, FONT_STYLES } from '../../data/defaults';
import ClassicTemplate from './ClassicTemplate';
import ModernTemplate from './ModernTemplate';
import RoyalTemplate from './RoyalTemplate';
import MinimalTemplate from './MinimalTemplate';
import HeritageTemplate from './Heritagetemplate';
import FloralTemplate from './Floraltemplate';
import { generateShareLink } from '../../hooks/Usesharelink';
//import { useShareLink } from '../../hooks/useShareLink';

interface PreviewPanelProps {
  biodata: BiodataState;
  onDownloadPDF: () => void;
}

export default function PreviewPanel({ biodata, onDownloadPDF }: PreviewPanelProps) {
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareMode, setShareMode] = useState<'qr' | 'link'>('link');
  const [shareUrl, setShareUrl] = useState('');
  //const { generateShareLink } = useShareLink();

  const theme = THEME_COLORS.find(c => c.id === biodata.themeColorId) ?? THEME_COLORS[0];
  const fontDef = FONT_STYLES.find(f => f.id === biodata.fontStyle) ?? FONT_STYLES[0];
  const fontFamily = fontDef.family;

  // Generate the full shareable URL with all biodata encoded
  //const shareUrl = generateShareLink(biodata);
  useEffect(() => {

  async function createLink() {

    const url = await generateShareLink(biodata);

    setShareUrl(url);
  }

  createLink();

}, [biodata]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const renderTemplate = () => {
    const props = { biodata, theme, fontFamily };
    switch (biodata.template) {
      case 'modern': return <ModernTemplate {...props} />;
      case 'royal': return <RoyalTemplate {...props} />;
      case 'minimal': return <MinimalTemplate {...props} />;
      case 'heritage': return <HeritageTemplate {...props} />;
      case 'floral': return <FloralTemplate {...props} />;
      default: return <ClassicTemplate {...props} />;
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ background: 'var(--preview-bg)' }}>
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid var(--border)', background: 'var(--card)' }}>
        <div>
          <h2 className="font-display" style={{ fontSize: 14, fontWeight: 600, margin: 0, color: 'var(--text)' }}>
            Live Preview
          </h2>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: '1px 0 0' }}>
            Updates as you type · {biodata.template} template
          </p>
        </div>
        <div className="flex gap-2 items-center flex-wrap">
          <button
            className="btn-ghost"
            style={{ fontSize: 12, gap: 5 }}
            onClick={() => setShowQR(true)}
          >
            <Share2 size={13} /> Share
          </button>
          <button className="btn-icon" title="Print Biodata" onClick={() => window.print()}>
            <Printer size={16} />
          </button>
          <button className="btn-primary" onClick={onDownloadPDF} style={{ fontSize: 12, padding: '6px 14px' }}>
            <Download size={14} /> Download PDF
          </button>
        </div>
      </div>

      {/* Share / QR modal */}
      {showQR && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(0,0,0,0.65)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(6px)',
          padding: 16,
        }} onClick={() => setShowQR(false)}>
          <div onClick={e => e.stopPropagation()} style={{
            background: 'white', borderRadius: 20,
            padding: '0',
            width: '100%', maxWidth: 440,
            boxShadow: '0 24px 80px rgba(0,0,0,0.35)',
            overflow: 'hidden',
            animation: 'fadeInUp 0.3s ease',
          }}>
            {/* Modal header */}
            <div style={{
              background: `linear-gradient(135deg, ${theme.primaryDark}, ${theme.primary})`,
              padding: '18px 22px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <h3 style={{ margin: 0, color: 'white', fontSize: 17, fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>
                  Share Biodata
                </h3>
                <p style={{ margin: '3px 0 0', fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>
                  Share full biodata with anyone
                </p>
              </div>
              <button onClick={() => setShowQR(false)} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={16} color="white" />
              </button>
            </div>

            {/* Mode tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #e5e5e5' }}>
              {[
                { id: 'link' as const, label: 'Shareable Link', icon: <Link size={13} /> },
                { id: 'qr' as const, label: 'QR Code', icon: <QrCode size={13} /> },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setShareMode(tab.id)}
                  style={{
                    flex: 1,
                    padding: '12px 16px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 12.5,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    background: shareMode === tab.id ? `${theme.primary}10` : 'white',
                    color: shareMode === tab.id ? theme.primaryDark : '#888',
                    borderBottom: shareMode === tab.id ? `2px solid ${theme.primary}` : '2px solid transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            <div style={{ padding: 24 }}>
              {shareMode === 'link' ? (
                <div>
                  <p style={{ margin: '0 0 12px', fontSize: 13, color: '#555', lineHeight: 1.6 }}>
                    Anyone with this link can view your complete biodata — all sections, photo, and contact details.
                  </p>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <div style={{ flex: 1, padding: '9px 12px', background: '#f5f5f5', borderRadius: 8, fontSize: 11.5, color: '#666', wordBreak: 'break-all', border: '1px solid #e5e5e5', maxHeight: 70, overflow: 'hidden' }}>
                      {shareUrl}
                    </div>
                    <button
                      onClick={handleCopy}
                      style={{
                        flexShrink: 0,
                        padding: '10px 16px',
                        background: copied ? '#22c55e' : theme.primary,
                        color: 'white',
                        border: 'none',
                        borderRadius: 8,
                        cursor: 'pointer',
                        fontSize: 12,
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        transition: 'all 0.2s',
                      }}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <p style={{ margin: '10px 0 0', fontSize: 11, color: '#999' }}>
                    💡 The link encodes all your biodata — no server or account needed
                  </p>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <p style={{ margin: '0 0 16px', fontSize: 13, color: '#555' }}>
                    Scan this QR code to open the complete biodata on any device.
                  </p>
                  <div style={{ display: 'inline-block', padding: 12, background: 'white', borderRadius: 12, border: `3px solid ${theme.primary}`, boxShadow: `0 4px 20px ${theme.primary}25` }}>
                    <QRCodeSVG
                      value={shareUrl}
                      size={200}
                      fgColor={theme.primaryDark}
                      bgColor="white"
                      level="M"
                    />
                  </div>
                  <p style={{ margin: '12px 0 0', fontSize: 11.5, color: '#888' }}>
                    Opens full biodata · Works offline after scan
                  </p>
                  <p style={{ margin: '4px 0 0', fontSize: 11, color: '#aaa' }}>
                    Tip: Include this QR in your printed biodata for digital access
                  </p>
                </div>
              )}

              <div style={{ marginTop: 18, padding: '12px 14px', background: `${theme.primary}08`, borderRadius: 10, border: `1px solid ${theme.primary}20` }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: theme.primaryDark, marginBottom: 4 }}>
                  ✦ {biodata.fullName || 'Your Name'}'s Biodata
                </div>
                <div style={{ fontSize: 11, color: '#777' }}>
                  {[biodata.age ? `${biodata.age} yrs` : '', biodata.occupation, biodata.religion, biodata.nativePlace].filter(Boolean).join(' · ')}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview area */}
      <div className="flex-1 scroll-panel p-4">
        <div
          id="biodata-print"
          style={{
            maxWidth: 600,
            margin: '0 auto',
            boxShadow: '0 10px 50px rgba(0,0,0,0.14)',
            borderRadius: 6,
            overflow: 'hidden',
            transition: 'all 0.4s ease',
          }}
        >
          {renderTemplate()}
        </div>

        {/* Spacer for scroll */}
        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}