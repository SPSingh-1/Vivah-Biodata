import { Plus, Trash2, GraduationCap } from 'lucide-react';
import type { Education } from '../../types';

interface EducationEditorProps {
  items: Education[];
  onChange: (items: Education[]) => void;
}

export default function EducationEditor({ items, onChange }: EducationEditorProps) {
  const add = () => {
    onChange([...items, { id: Date.now().toString(), degree: '', institution: '', year: '' }]);
  };
  const remove = (id: string) => onChange(items.filter(e => e.id !== id));
  const update = (id: string, field: keyof Education, value: string) => {
    onChange(items.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  return (
    <div>
      {items.map((item, i) => (
        <div key={item.id} className="mb-3 p-3 rounded-xl animate-fade-in-up" style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <GraduationCap size={13} style={{ color: 'var(--primary)' }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Education {i + 1}
              </span>
            </div>
            <button
              onClick={() => remove(item.id)}
              style={{
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: 6,
                padding: '4px 6px',
                cursor: 'pointer',
                color: '#ef4444',
                display: 'flex', alignItems: 'center',
              }}
            >
              <Trash2 size={12} />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <input className="input-field" placeholder="Degree / Course (e.g. B.Tech CS)" value={item.degree} onChange={e => update(item.id, 'degree', e.target.value)} />
            <input className="input-field" placeholder="Institution / University" value={item.institution} onChange={e => update(item.id, 'institution', e.target.value)} />
            <input className="input-field" placeholder="Year of Completion" value={item.year} onChange={e => update(item.id, 'year', e.target.value)} style={{ maxWidth: 160 }} />
          </div>
        </div>
      ))}
      <button className="btn-ghost w-full justify-center" onClick={add}>
        <Plus size={13} /> Add Education
      </button>
    </div>
  );
}