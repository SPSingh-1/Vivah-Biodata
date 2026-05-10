import React, { useRef, useState } from 'react';
import { X, Camera, Image as ImageIcon, Sparkles } from 'lucide-react';

interface PhotoUploadProps {
  photo: string | null;
  onChange: (url: string | null) => void;
}

export default function PhotoUpload({ photo, onChange }: PhotoUploadProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = e => onChange(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      {photo ? (
        <div className="flex flex-col items-center gap-4">
          <div className="relative" style={{ width: 130, height: 130 }}>
            {/* Decorative ring */}
            <div style={{
              position: 'absolute', inset: -4,
              borderRadius: '50%',
              background: 'conic-gradient(var(--primary), var(--primary-light), var(--primary), var(--primary-dark), var(--primary))',
              animation: 'spin-slow 6s linear infinite',
            }} />
            <div style={{
              position: 'absolute', inset: -2,
              borderRadius: '50%',
              background: 'var(--card)',
            }} />
            <img
              src={photo}
              alt="Profile"
              style={{
                position: 'relative',
                width: 126, height: 126,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid var(--card)',
                display: 'block',
                boxShadow: '0 8px 32px rgba(200,151,58,0.3)',
              }}
            />
            <button
              onClick={() => onChange(null)}
              style={{
                position: 'absolute', top: 4, right: 4,
                background: '#ef4444',
                border: 'none',
                borderRadius: '50%',
                width: 26, height: 26,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(239,68,68,0.4)',
              }}
            >
              <X size={12} color="white" />
            </button>
          </div>
          <div className="flex gap-2">
            <button className="btn-ghost" onClick={() => fileRef.current?.click()}>
              <Camera size={13} /> Replace Photo
            </button>
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: 0, textAlign: 'center' }}>
            <Sparkles size={10} style={{ display: 'inline', marginRight: 4 }} />
            Photo will appear in all templates
          </p>
        </div>
      ) : (
        <div
          className={`drop-zone ${dragging ? 'drag-over' : ''}`}
          onClick={() => fileRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          style={{ minHeight: 160 }}
        >
          <div style={{
            width: 64, height: 64,
            borderRadius: '50%',
            background: 'rgba(200,151,58,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 12px',
          }}>
            <ImageIcon size={28} style={{ color: 'var(--primary)' }} />
          </div>
          <p style={{ fontSize: 13, color: 'var(--text)', margin: '0 0 4px', fontWeight: 500 }}>
            Upload Profile Photo
          </p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: 0 }}>
            Click or drag to upload · JPG, PNG, WebP
          </p>
        </div>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />
    </div>
  );
}