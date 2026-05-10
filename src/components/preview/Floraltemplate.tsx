import type { BiodataState, ThemeColor } from '../../types';

interface Props {
  biodata: BiodataState;
  theme: ThemeColor;
  fontFamily: string;
}

const InfoRow = ({ label, value, theme }: { label: string; value: string; theme: ThemeColor }) => {
  if (!value) return null;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 6, padding: '4px 0', borderBottom: `1px solid ${theme.primary}15` }}>
      <span style={{ fontSize: 8, color: theme.primary, marginTop: 4, flexShrink: 0 }}>✿</span>
      <span style={{ fontSize: 11.5, fontWeight: 600, color: theme.primaryDark, minWidth: 120, flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: 11.5, color: '#3a2015' }}>{value}</span>
    </div>
  );
};

export default function FloralTemplate({ biodata, theme, fontFamily }: Props) {
  const dob = biodata.dateOfBirth
    ? new Date(biodata.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  return (
    <div style={{ fontFamily, background: 'white', color: '#3a2015', lineHeight: 1.65 }}>
      {/* Decorative floral corners via CSS border pattern */}
      <div style={{
        margin: 8,
        border: `1px solid ${theme.primary}50`,
        borderRadius: 8,
        overflow: 'hidden',
        boxShadow: `inset 0 0 40px ${theme.primary}06`,
      }}>
        {/* Top decoration */}
        <div style={{ textAlign: 'center', padding: '18px 20px 14px', background: `linear-gradient(180deg, ${theme.primary}10 0%, transparent 100%)`, borderBottom: `1px solid ${theme.primary}30` }}>
          <div style={{ fontSize: 28, color: theme.primary, letterSpacing: '0.2em', marginBottom: 4, lineHeight: 1 }}>
            ✿ ❀ ✿
          </div>
          <div style={{ fontSize: 9, letterSpacing: '0.5em', color: theme.primaryDark, textTransform: 'uppercase', fontWeight: 600, marginBottom: 14 }}>
            Marriage Biodata
          </div>

          {/* Photo centered */}
          {biodata.profilePhoto ? (
            <div style={{ position: 'relative', display: 'inline-block', margin: '0 auto 12px' }}>
              <div style={{ position: 'absolute', inset: -5, borderRadius: '50%', background: `conic-gradient(${theme.primary}, ${theme.primaryLight}, ${theme.primary}, ${theme.primaryDark}, ${theme.primary})`, opacity: 0.6 }} />
              <div style={{ position: 'absolute', inset: -3, borderRadius: '50%', background: 'white' }} />
              <img src={biodata.profilePhoto} alt="Profile" style={{ position: 'relative', width: 92, height: 92, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${theme.primaryLight}`, display: 'block' }} />
            </div>
          ) : (
            <div style={{ width: 92, height: 92, borderRadius: '50%', border: `2px solid ${theme.primary}60`, background: `${theme.primary}08`, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, color: theme.primary }}>
              {biodata.fullName?.[0] || '✿'}
            </div>
          )}

          <h1 style={{ fontFamily, fontSize: 24, fontWeight: 700, color: theme.primaryDark, margin: '0 0 4px', letterSpacing: '0.04em' }}>
            {biodata.fullName || 'Your Name'}
          </h1>
          {biodata.nickName && (
            <p style={{ margin: '0 0 8px', fontSize: 13, color: theme.primary, fontStyle: 'italic' }}>✿ {biodata.nickName} ✿</p>
          )}

          {/* Key details row */}
          <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 6 }}>
            {[biodata.age ? `${biodata.age} Years` : '', biodata.height, biodata.occupation, biodata.religion].filter(Boolean).map((item, i) => (
              <span key={i} style={{ fontSize: 11.5, color: theme.primaryDark, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                {i > 0 && <span style={{ color: theme.primary, fontSize: 8 }}>✿</span>}
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Body - 2 column */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
          {/* Left */}
          <div style={{ padding: '14px 16px 14px 16px', borderRight: `1px solid ${theme.primary}25` }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14 }}>✿</span> Personal
            </div>
            <InfoRow label="Date of Birth" value={dob} theme={theme} />
            <InfoRow label="Blood Group" value={biodata.bloodGroup} theme={theme} />
            <InfoRow label="Height / Weight" value={`${biodata.height} / ${biodata.weight}`} theme={theme} />
            <InfoRow label="Complexion" value={biodata.complexion} theme={theme} />
            <InfoRow label="Manglik" value={biodata.manglik} theme={theme} />

            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '12px 0 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14 }}>✿</span> Religion
            </div>
            <InfoRow label="Religion" value={biodata.religion} theme={theme} />
            <InfoRow label="Caste" value={biodata.caste} theme={theme} />
            <InfoRow label="Sub Caste" value={biodata.subCaste} theme={theme} />
            <InfoRow label="Gotra" value={biodata.gotra} theme={theme} />
            <InfoRow label="Mother Tongue" value={biodata.motherTongue} theme={theme} />

            {(biodata.rashi || biodata.nakshatra) && (
              <>
                <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '12px 0 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 14 }}>✿</span> Horoscope
                </div>
                <InfoRow label="Rashi" value={biodata.rashi} theme={theme} />
                <InfoRow label="Nakshatra" value={biodata.nakshatra} theme={theme} />
                <InfoRow label="Birth Time" value={biodata.birthTime} theme={theme} />
                <InfoRow label="Birth Place" value={biodata.birthPlace} theme={theme} />
              </>
            )}
          </div>

          {/* Right */}
          <div style={{ padding: '14px 16px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14 }}>✿</span> Education & Career
            </div>
            {biodata.education.map(e => (
              <InfoRow key={e.id} label={e.year || '—'} value={`${e.degree}, ${e.institution}`} theme={theme} />
            ))}
            <InfoRow label="Occupation" value={biodata.occupation} theme={theme} />
            <InfoRow label="Company" value={biodata.company} theme={theme} />
            <InfoRow label="Salary" value={biodata.salary} theme={theme} />
            <InfoRow label="Location" value={biodata.workLocation} theme={theme} />

            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '12px 0 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14 }}>✿</span> Family
            </div>
            <InfoRow label="Father" value={`${biodata.fatherName}${biodata.fatherOccupation ? ` (${biodata.fatherOccupation})` : ''}`} theme={theme} />
            <InfoRow label="Mother" value={`${biodata.motherName}${biodata.motherOccupation ? ` (${biodata.motherOccupation})` : ''}`} theme={theme} />
            <InfoRow label="Family Type" value={biodata.familyType} theme={theme} />
            <InfoRow label="Family Status" value={biodata.familyStatus} theme={theme} />
            {biodata.familyMembers.map(m => (
              <InfoRow key={m.id} label={m.relation} value={`${m.name}${m.occupation ? ` (${m.occupation})` : ''}`} theme={theme} />
            ))}

            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '12px 0 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14 }}>✿</span> Interests
            </div>
            <InfoRow label="Languages" value={biodata.languages} theme={theme} />
            <InfoRow label="Hobbies" value={biodata.hobbies} theme={theme} />
          </div>
        </div>

        {/* About & Expectations */}
        {(biodata.aboutMe || biodata.expectations) && (
          <div style={{ margin: '0 16px 14px', padding: '10px 14px', background: `${theme.primary}06`, borderRadius: 8, border: `1px solid ${theme.primary}20` }}>
            {biodata.aboutMe && (
              <>
                <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>✿ About Me</div>
                <p style={{ margin: '0 0 8px', fontSize: 12, color: '#3a2015', fontStyle: 'italic', lineHeight: 1.75 }}>"{biodata.aboutMe}"</p>
              </>
            )}
            {biodata.expectations && (
              <>
                <div style={{ fontSize: 10, fontWeight: 700, color: theme.accent, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>✿ Expectations</div>
                <p style={{ margin: 0, fontSize: 12, color: '#3a2015', fontStyle: 'italic', lineHeight: 1.75 }}>"{biodata.expectations}"</p>
              </>
            )}
          </div>
        )}

        {/* Contact */}
        <div style={{ borderTop: `1px solid ${theme.primary}30`, padding: '12px 16px', background: `${theme.primary}05`, textAlign: 'center' }}>
          <div style={{ fontSize: 9.5, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 8 }}>
            ✿ Contact ✿
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            {biodata.mobile && <span style={{ fontSize: 12, color: theme.primaryDark }}>📱 {biodata.mobile}</span>}
            {biodata.email && <span style={{ fontSize: 12, color: theme.primaryDark }}>✉ {biodata.email}</span>}
            {biodata.address && <span style={{ fontSize: 12, color: theme.primaryDark }}>📍 {biodata.address}</span>}
          </div>
        </div>

        {/* Bottom decoration */}
        <div style={{ textAlign: 'center', padding: '10px', borderTop: `1px solid ${theme.primary}30`, background: `${theme.primary}08` }}>
          <span style={{ fontSize: 20, color: theme.primary, letterSpacing: '0.2em' }}>✿ ❀ ✿</span>
        </div>
      </div>
    </div>
  );
}