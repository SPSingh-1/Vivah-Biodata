import { Plus, Trash2, Users } from 'lucide-react';
import type { FamilyMember } from '../../types';

interface FamilyEditorProps {
  members: FamilyMember[];
  onChange: (members: FamilyMember[]) => void;
}

export default function FamilyEditor({ members, onChange }: FamilyEditorProps) {
  const add = () => {
    onChange([...members, { id: Date.now().toString(), relation: '', name: '', occupation: '' }]);
  };
  const remove = (id: string) => onChange(members.filter(m => m.id !== id));
  const update = (id: string, field: keyof FamilyMember, value: string) => {
    onChange(members.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  return (
    <div>
      {members.map((m, i) => (
        <div key={m.id} className="mb-3 p-3 rounded-xl animate-fade-in-up" style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <Users size={13} style={{ color: 'var(--primary)' }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Member {i + 1}
              </span>
            </div>
            <button
              onClick={() => remove(m.id)}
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
            <input className="input-field" placeholder="Relation (e.g. Elder Brother)" value={m.relation} onChange={e => update(m.id, 'relation', e.target.value)} />
            <input className="input-field" placeholder="Full Name" value={m.name} onChange={e => update(m.id, 'name', e.target.value)} />
            <input className="input-field" placeholder="Occupation" value={m.occupation} onChange={e => update(m.id, 'occupation', e.target.value)} />
          </div>
        </div>
      ))}
      <button className="btn-ghost w-full justify-center" onClick={add}>
        <Plus size={13} /> Add Family Member
      </button>
    </div>
  );
}