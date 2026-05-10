import type { BiodataState, ThemeColor } from '../../types';

interface Props {
  biodata: BiodataState;
  theme: ThemeColor;
  fontFamily: string;
}

const Row = ({ label, value, theme }: { label: string; value: string; theme: ThemeColor }) => {
  if (!value) return null;
  return (
    <div style={{ display: 'flex', padding: '4px 0', borderBottom: `1px dotted ${theme.primary}30` }}>
      <span style={{ minWidth: 140, fontSize: 12, fontWeight: 600, color: theme.primaryDark, flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: 12, color: theme.primary, margin: '0 6px', fontWeight: 700 }}>❧</span>
      <span style={{ fontSize: 12, color: '#2a1a08' }}>{value}</span>
    </div>
  );
};

export default function HeritageTemplate({ biodata, theme, fontFamily }: Props) {
  const dob = biodata.dateOfBirth
    ? new Date(biodata.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  const bgPattern = `radial-gradient(circle at 10% 20%, ${theme.primary}06 0%, transparent 40%),
    radial-gradient(circle at 90% 80%, ${theme.primary}06 0%, transparent 40%)`;

  return (
    <div style={{ fontFamily, background: `white`, lineHeight: 1.7 }}>
      {/* Decorative header strip */}
      <div style={{ height: 8, background: `repeating-linear-gradient(90deg, ${theme.primaryDark}, ${theme.primary} 20px, ${theme.primaryLight} 40px, ${theme.primary} 60px, ${theme.primaryDark} 80px)` }} />

      <div style={{ background: bgPattern, padding: '0 16px 16px' }}>
        {/* Top ornament */}
        <div style={{ textAlign: 'center', padding: '14px 0 10px', borderBottom: `2px solid ${theme.primary}` }}>
          <div style={{ fontSize: 22, color: theme.primary, letterSpacing: '0.3em', marginBottom: 6 }}>❧ ✦ ❧</div>
          <div style={{ fontSize: 9.5, letterSpacing: '0.45em', color: theme.primaryDark, textTransform: 'uppercase', fontWeight: 600 }}>
            Vivah Biodata
          </div>
        </div>

        {/* Photo + Name block */}
        <div style={{ textAlign: 'center', padding: '16px 0 12px', borderBottom: `1px solid ${theme.primary}40` }}>
          {biodata.profilePhoto ? (
            <div style={{ position: 'relative', display: 'inline-block', margin: '0 auto 12px' }}>
              <div style={{
                position: 'absolute', inset: -6,
                borderRadius: '50%',
                border: `2px solid ${theme.primary}`,
                boxShadow: `0 0 0 4px ${theme.primary}20`,
              }} />
              <img src={biodata.profilePhoto} alt="Profile" style={{ position: 'relative', width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', border: `3px solid ${theme.primaryLight}`, display: 'block' }} />
            </div>
          ) : (
            <div style={{ width: 100, height: 100, borderRadius: '50%', border: `2px solid ${theme.primary}`, background: `${theme.primary}10`, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, color: theme.primary }}>
              {biodata.fullName?.[0] || 'ॐ'}
            </div>
          )}
          <h1 style={{ fontFamily, fontSize: 26, fontWeight: 700, color: theme.primaryDark, margin: '0 0 4px', letterSpacing: '0.03em' }}>
            {biodata.fullName || 'Your Name'}
          </h1>
          {biodata.nickName && (
            <p style={{ margin: '0 0 8px', fontSize: 13, color: theme.primary, fontStyle: 'italic' }}>~ {biodata.nickName} ~</p>
          )}
          <div style={{ display: 'inline-flex', gap: 12, background: `${theme.primary}10`, borderRadius: 20, padding: '5px 16px', border: `1px solid ${theme.primary}30` }}>
            {biodata.age && <span style={{ fontSize: 12, color: theme.primaryDark, fontWeight: 500 }}>{biodata.age} Yrs</span>}
            {biodata.height && <><span style={{ color: theme.primary }}>·</span><span style={{ fontSize: 12, color: theme.primaryDark, fontWeight: 500 }}>{biodata.height}</span></>}
            {biodata.occupation && <><span style={{ color: theme.primary }}>·</span><span style={{ fontSize: 12, color: theme.primaryDark, fontWeight: 500 }}>{biodata.occupation}</span></>}
          </div>
        </div>

        {/* Two column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
          {/* Left column */}
          <div style={{ padding: '12px 12px 12px 0', borderRight: `1px solid ${theme.primary}30` }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8, paddingBottom: 4, borderBottom: `1px solid ${theme.primary}40` }}>
              ✦ Personal Details
            </div>
            <Row label="Date of Birth" value={dob} theme={theme} />
            <Row label="Blood Group" value={biodata.bloodGroup} theme={theme} />
            <Row label="Height" value={biodata.height} theme={theme} />
            <Row label="Weight" value={biodata.weight} theme={theme} />
            <Row label="Complexion" value={biodata.complexion} theme={theme} />
            <Row label="Manglik" value={biodata.manglik} theme={theme} />

            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '12px 0 8px', paddingBottom: 4, borderBottom: `1px solid ${theme.primary}40` }}>
              ✦ Religion & Culture
            </div>
            <Row label="Religion" value={biodata.religion} theme={theme} />
            <Row label="Caste" value={biodata.caste} theme={theme} />
            <Row label="Sub Caste" value={biodata.subCaste} theme={theme} />
            <Row label="Gotra" value={biodata.gotra} theme={theme} />
            <Row label="Mother Tongue" value={biodata.motherTongue} theme={theme} />
            <Row label="Nationality" value={biodata.nationality} theme={theme} />

            {(biodata.rashi || biodata.nakshatra) && (
              <>
                <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '12px 0 8px', paddingBottom: 4, borderBottom: `1px solid ${theme.primary}40` }}>
                  ✦ Horoscope
                </div>
                <Row label="Rashi" value={biodata.rashi} theme={theme} />
                <Row label="Nakshatra" value={biodata.nakshatra} theme={theme} />
                <Row label="Birth Time" value={biodata.birthTime} theme={theme} />
                <Row label="Birth Place" value={biodata.birthPlace} theme={theme} />
              </>
            )}
          </div>

          {/* Right column */}
          <div style={{ padding: '12px 0 12px 12px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8, paddingBottom: 4, borderBottom: `1px solid ${theme.primary}40` }}>
              ✦ Education & Career
            </div>
            {biodata.education.map(e => (
              <Row key={e.id} label={e.year || '—'} value={`${e.degree}, ${e.institution}`} theme={theme} />
            ))}
            <Row label="Occupation" value={biodata.occupation} theme={theme} />
            <Row label="Company" value={biodata.company} theme={theme} />
            <Row label="Salary" value={biodata.salary} theme={theme} />
            <Row label="Work Location" value={biodata.workLocation} theme={theme} />

            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '12px 0 8px', paddingBottom: 4, borderBottom: `1px solid ${theme.primary}40` }}>
              ✦ Family Details
            </div>
            <Row label="Father's Name" value={biodata.fatherName} theme={theme} />
            <Row label="Father's Occ." value={biodata.fatherOccupation} theme={theme} />
            <Row label="Mother's Name" value={biodata.motherName} theme={theme} />
            <Row label="Mother's Occ." value={biodata.motherOccupation} theme={theme} />
            <Row label="Family Type" value={biodata.familyType} theme={theme} />
            <Row label="Family Status" value={biodata.familyStatus} theme={theme} />
            {biodata.familyMembers.map(m => (
              <Row key={m.id} label={m.relation} value={`${m.name}${m.occupation ? ` (${m.occupation})` : ''}`} theme={theme} />
            ))}

            <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', margin: '12px 0 8px', paddingBottom: 4, borderBottom: `1px solid ${theme.primary}40` }}>
              ✦ Languages & Interests
            </div>
            <Row label="Languages" value={biodata.languages} theme={theme} />
            <Row label="Hobbies" value={biodata.hobbies} theme={theme} />
          </div>
        </div>

        {/* About & Expectations */}
        {(biodata.aboutMe || biodata.expectations) && (
          <div style={{ borderTop: `1px solid ${theme.primary}40`, padding: '12px 0 0', marginTop: 4 }}>
            {biodata.aboutMe && (
              <div style={{ marginBottom: 10, padding: '8px 12px', background: `${theme.primary}06`, borderRadius: 6, border: `1px solid ${theme.primary}20` }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>✦ About Me</div>
                <p style={{ margin: 0, fontSize: 12, color: '#2a1a08', fontStyle: 'italic', lineHeight: 1.75 }}>"{biodata.aboutMe}"</p>
              </div>
            )}
            {biodata.expectations && (
              <div style={{ padding: '8px 12px', background: `${theme.accent}06`, borderRadius: 6, border: `1px solid ${theme.accent}20` }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: theme.accent, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>✦ Expectations</div>
                <p style={{ margin: 0, fontSize: 12, color: '#2a1a08', fontStyle: 'italic', lineHeight: 1.75 }}>"{biodata.expectations}"</p>
              </div>
            )}
          </div>
        )}

        {/* Contact bar */}
        <div style={{ marginTop: 14, padding: '10px 14px', background: `linear-gradient(135deg, ${theme.primaryDark}15, ${theme.primary}10)`, borderRadius: 8, border: `1px solid ${theme.primary}25` }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: theme.primary, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 7, textAlign: 'center' }}>✦ Contact Information ✦</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            {biodata.mobile && <span style={{ fontSize: 12, color: theme.primaryDark, fontWeight: 500 }}>📱 {biodata.mobile}</span>}
            {biodata.email && <span style={{ fontSize: 12, color: theme.primaryDark, fontWeight: 500 }}>✉ {biodata.email}</span>}
            {biodata.address && <span style={{ fontSize: 12, color: theme.primaryDark, fontWeight: 500 }}>📍 {biodata.address}</span>}
          </div>
        </div>
      </div>

      <div style={{ height: 8, background: `repeating-linear-gradient(90deg, ${theme.primaryDark}, ${theme.primary} 20px, ${theme.primaryLight} 40px, ${theme.primary} 60px, ${theme.primaryDark} 80px)` }} />
    </div>
  );
}