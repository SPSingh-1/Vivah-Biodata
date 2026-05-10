import { Moon, Sun, Palette, Type, Layout } from 'lucide-react';
import { THEME_COLORS, FONT_STYLES } from '../../data/defaults';
import type { BiodataState, TemplateId } from '../../types';

interface ThemePanelProps {
  biodata: BiodataState;
  onChange: (updates: Partial<BiodataState>) => void;
}

const TEMPLATES: { id: TemplateId; label: string; desc: string; emoji: string }[] = [
  { id: 'classic', label: 'Classic', desc: 'Traditional ornate style', emoji: '🪔' },
  { id: 'modern', label: 'Modern', desc: 'Clean minimal layout', emoji: '✦' },
  { id: 'royal', label: 'Royal', desc: 'Decorative regal theme', emoji: '👑' },
  { id: 'minimal', label: 'Minimal', desc: 'Simple elegance', emoji: '◎' },
  { id: 'heritage', label: 'Heritage', desc: 'Traditional Indian art style', emoji: '🕌' },
  { id: 'floral', label: 'Floral', desc: 'Floral motif design', emoji: '🌸' },
];

export default function ThemePanel({ biodata, onChange }: ThemePanelProps) {
  return (
    <div className="p-1">
      {/* Dark/Light toggle */}
      <div className="mb-5">
        <label className="form-label flex items-center gap-1 mb-2">
          <Sun size={11} /> Mode
        </label>
        <div className="flex gap-2">
          <button
            onClick={() => onChange({ darkMode: false })}
            className="btn-ghost flex-1 justify-center"
            style={!biodata.darkMode ? { borderColor: 'var(--primary)', color: 'var(--primary)', background: 'rgba(200,151,58,0.08)' } : {}}
          >
            <Sun size={13} /> Light
          </button>
          <button
            onClick={() => onChange({ darkMode: true })}
            className="btn-ghost flex-1 justify-center"
            style={biodata.darkMode ? { borderColor: 'var(--primary)', color: 'var(--primary)', background: 'rgba(200,151,58,0.08)' } : {}}
          >
            <Moon size={13} /> Dark
          </button>
        </div>
      </div>

      {/* Color themes */}
      <div className="mb-5">
        <label className="form-label flex items-center gap-1 mb-2">
          <Palette size={11} /> Color Theme
        </label>
        <div className="flex flex-wrap gap-3 mb-2">
          {THEME_COLORS.map(c => (
            <button
              key={c.id}
              title={c.label}
              onClick={() => onChange({ themeColorId: c.id })}
              style={{
                width: 32, height: 32,
                borderRadius: '50%',
                background: `conic-gradient(${c.primaryDark} 0deg, ${c.primary} 120deg, ${c.primaryLight} 240deg, ${c.primaryDark} 360deg)`,
                border: biodata.themeColorId === c.id ? '3px solid var(--text)' : '3px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.2s',
                transform: biodata.themeColorId === c.id ? 'scale(1.25)' : 'scale(1)',
                boxShadow: biodata.themeColorId === c.id ? `0 4px 12px ${c.primary}60` : 'none',
              }}
            />
          ))}
        </div>
        <p style={{ fontSize: 11, color: 'var(--primary)', marginTop: 6, fontWeight: 500 }}>
          {THEME_COLORS.find(c => c.id === biodata.themeColorId)?.label}
        </p>
      </div>

      {/* Font */}
      <div className="mb-5">
        <label className="form-label flex items-center gap-1 mb-2">
          <Type size={11} /> Font Style
        </label>
        <div className="flex flex-col gap-2">
          {FONT_STYLES.map(f => (
            <button
              key={f.id}
              onClick={() => onChange({ fontStyle: f.id })}
              className="btn-ghost"
              style={{
                fontFamily: f.family,
                ...(biodata.fontStyle === f.id ? { borderColor: 'var(--primary)', color: 'var(--primary)', background: 'rgba(200,151,58,0.08)' } : {}),
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Templates */}
      <div>
        <label className="form-label flex items-center gap-1 mb-2">
          <Layout size={11} /> Template Style
        </label>
        <div className="grid grid-cols-2 gap-2">
          {TEMPLATES.map(t => (
            <button
              key={t.id}
              onClick={() => onChange({ template: t.id })}
              className="p-3 rounded-xl text-left transition-all"
              style={{
                border: `2px solid ${biodata.template === t.id ? 'var(--primary)' : 'var(--border)'}`,
                background: biodata.template === t.id ? 'rgba(200,151,58,0.06)' : 'var(--bg)',
                cursor: 'pointer',
                transform: biodata.template === t.id ? 'scale(1.02)' : 'scale(1)',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ fontSize: 18, marginBottom: 4 }}>{t.emoji}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: biodata.template === t.id ? 'var(--primary)' : 'var(--text)' }}>
                {t.label}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{t.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}