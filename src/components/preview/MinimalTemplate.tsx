import type { BiodataState, ThemeColor } from '../../types';

interface Props {
  biodata: BiodataState;
  theme: ThemeColor;
  fontFamily: string;
}

export default function MinimalTemplate({ biodata, theme }: Props) {
  const dob = biodata.dateOfBirth
    ? new Date(biodata.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', background: 'white', color: '#111', lineHeight: 1.7 }}>
      {/* Top accent line */}
      <div style={{ height: 3, background: theme.primary }} />

      <div style={{ padding: '28px 28px' }}>
        {/* Name header - minimal */}
        <div style={{ marginBottom: 24, display: 'flex', alignItems: 'flex-start', gap: 16 }}>
          {biodata.profilePhoto ? (
            <img
              src={biodata.profilePhoto}
              alt="Profile"
              style={{ width: 72, height: 72, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
            />
          ) : (
            <div style={{
              width: 72, height: 72, borderRadius: 8, flexShrink: 0,
              background: '#f5f5f5',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 26, color: theme.primary, fontWeight: 700,
            }}>
              {biodata.fullName?.[0] || '?'}
            </div>
          )}
          <div>
            <h1 style={{ margin: '0 0 4px', fontSize: 26, fontWeight: 700, color: '#0a0a0a', letterSpacing: '-0.5px' }}>
              {biodata.fullName || 'Your Name'}
            </h1>
            <p style={{ margin: '0 0 6px', fontSize: 13, color: theme.primary, fontWeight: 500 }}>
              {biodata.occupation}{biodata.age ? ` · ${biodata.age} yrs` : ''}
            </p>
            <p style={{ margin: 0, fontSize: 12, color: '#888' }}>
              {biodata.nativePlace} · {biodata.religion}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: '#e5e5e5', marginBottom: 20 }} />

        {/* Two-column grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 28px', marginBottom: 20 }}>
          {[
            ['Date of Birth', dob],
            ['Height', biodata.height],
            ['Weight', biodata.weight],
            ['Blood Group', biodata.bloodGroup],
            ['Complexion', biodata.complexion],
            ['Manglik', biodata.manglik],
            ['Religion', biodata.religion],
            ['Caste', biodata.caste],
            ['Gotra', biodata.gotra],
            ['Mother Tongue', biodata.motherTongue],
            ['Languages', biodata.languages],
            ['Hobbies', biodata.hobbies],
          ].filter(([, v]) => v).map(([label, value]) => (
            <div key={label as string} style={{ paddingBottom: 6, borderBottom: '1px solid #f0f0f0' }}>
              <div style={{ fontSize: 10, color: '#999', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {label}
              </div>
              <div style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 500, marginTop: 1 }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Education */}
        {biodata.education.length > 0 && (
          <>
            <h3 style={{ margin: '0 0 10px', fontSize: 11, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Education
            </h3>
            {biodata.education.map(e => (
              <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#333', marginBottom: 5 }}>
                <span style={{ fontWeight: 500 }}>{e.degree}</span>
                <span style={{ color: '#888' }}>{e.institution}, {e.year}</span>
              </div>
            ))}
            <div style={{ height: 1, background: '#e5e5e5', margin: '14px 0' }} />
          </>
        )}

        {/* About */}
        {biodata.aboutMe && (
          <>
            <h3 style={{ margin: '0 0 6px', fontSize: 11, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              About
            </h3>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: '#444', lineHeight: 1.8 }}>{biodata.aboutMe}</p>
            <div style={{ height: 1, background: '#e5e5e5', marginBottom: 14 }} />
          </>
        )}

        {/* Family */}
        <h3 style={{ margin: '0 0 10px', fontSize: 11, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Family
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 28px', marginBottom: 14 }}>
          {[
            ['Father', `${biodata.fatherName} — ${biodata.fatherOccupation}`],
            ['Mother', `${biodata.motherName} — ${biodata.motherOccupation}`],
            ['Family Type', biodata.familyType],
            ['Family Status', biodata.familyStatus],
            ...biodata.familyMembers.map(m => [m.relation, `${m.name} — ${m.occupation}`] as [string, string]),
          ].filter(([, v]) => v && v !== ' — ').map(([label, value]) => (
            <div key={label as string} style={{ paddingBottom: 6, borderBottom: '1px solid #f0f0f0' }}>
              <div style={{ fontSize: 10, color: '#999', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
              <div style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 500, marginTop: 1 }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Expectations */}
        {biodata.expectations && (
          <>
            <div style={{ height: 1, background: '#e5e5e5', marginBottom: 14 }} />
            <h3 style={{ margin: '0 0 6px', fontSize: 11, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Expectations
            </h3>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: '#444', lineHeight: 1.8 }}>{biodata.expectations}</p>
          </>
        )}

        {/* Contact */}
        <div style={{ height: 1, background: '#e5e5e5', marginBottom: 14 }} />
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {biodata.mobile && <span style={{ fontSize: 12, color: '#666' }}>📱 {biodata.mobile}</span>}
          {biodata.email && <span style={{ fontSize: 12, color: '#666' }}>✉ {biodata.email}</span>}
          {biodata.address && <span style={{ fontSize: 12, color: '#666' }}>📍 {biodata.address}</span>}
        </div>
      </div>

      {/* Bottom accent */}
      <div style={{ height: 3, background: theme.primary }} />
    </div>
  );
}
