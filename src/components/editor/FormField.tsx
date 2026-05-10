interface FormFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: 'text' | 'date' | 'email' | 'tel' | 'textarea' | 'select';
  placeholder?: string;
  options?: string[];
  rows?: number;
  icon?: React.ReactNode;
}

export default function FormField({ label, value, onChange, type = 'text', placeholder, options, rows = 3, icon }: FormFieldProps) {
  return (
    <div className="mb-3 group">
      <label className="form-label flex items-center gap-1">
        {icon && <span className="opacity-60">{icon}</span>}
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          className="input-field"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
        />
      ) : type === 'select' && options ? (
        <select
          className="input-field"
          value={value}
          onChange={e => onChange(e.target.value)}
        >
          <option value="">Select...</option>
          {options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      ) : (
        <input
          className="input-field"
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}