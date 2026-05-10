import type { BiodataState, ThemeColor } from '../../types';

interface Props {
  biodata: BiodataState;
  theme: ThemeColor;
  fontFamily: string;
}

const Detail = ({ label, value, theme }: { label: string; value: string; theme: ThemeColor }) => {
  if (!value) return null;
  return (
    <tr>
      <td style={{ padding: '4px 0', fontSize: 13, color: theme.primaryDark, fontWeight: 600, whiteSpace: 'nowrap', verticalAlign: 'top', paddingRight: 8 }}>
        {label}
      </td>
      <td style={{ padding: '4px 0', fontSize: 13, color: '#1a1410', verticalAlign: 'top' }}>
        <span style={{ color: theme.primary }}>:</span>&nbsp;{value}
      </td>
    </tr>
  );
};

export default function RoyalTemplate({ biodata, theme, fontFamily }: Props) {
  const dob = biodata.dateOfBirth
    ? new Date(biodata.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  const borderStyle = `2px solid ${theme.primary}`;

  return (
    <div style={{ fontFamily, background: 'white', color: '#1a1410', lineHeight: 1.6 }}>
      {/* Outer border decoration */}
      <div style={{ margin: 10, border: borderStyle, borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ margin: 4, border: `1px solid ${theme.primaryLight}`, borderRadius: 2 }}>

          {/* Header */}
          <div style={{
            background: `linear-gradient(135deg, ${theme.primaryDark}, ${theme.primary} 40%, ${theme.primaryLight} 60%, ${theme.primary} 80%, ${theme.primaryDark})`,
            padding: '18px 20px 14px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: 9, letterSpacing: '0.5em', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', marginBottom: 10 }}>
              ❋ &nbsp;Marriage Biodata&nbsp; ❋
            </div>

            {biodata.profilePhoto ? (
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <div style={{
                  position: 'absolute', inset: -4,
                  borderRadius: '50%',
                  background: `conic-gradient(${theme.primaryLight}, ${theme.primaryDark}, ${theme.primaryLight})`,
                }} />
                <img
                  src={biodata.profilePhoto}
                  alt="Profile"
                  style={{
                    position: 'relative',
                    width: 88, height: 88,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid white',
                    display: 'block',
                  }}
                />
              </div>
            ) : (
              <div style={{
                width: 88, height: 88, borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
                border: '3px solid rgba(255,255,255,0.6)',
                margin: '0 auto',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 30, color: 'rgba(255,255,255,0.5)',
              }}>॰</div>
            )}

            <h1 style={{ fontFamily, fontSize: 24, fontWeight: 700, color: 'white', margin: '10px 0 2px' }}>
              {biodata.fullName || 'Your Name'}
            </h1>
            {biodata.nickName && (
              <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.8)', fontStyle: 'italic' }}>〝 {biodata.nickName} 〞</p>
            )}

            {biodata.occupation && (
              <div style={{ marginTop: 6, fontSize: 12, color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
                {biodata.occupation}{biodata.company ? ` · ${biodata.company}` : ''}
              </div>
            )}
          </div>

          {/* Body */}
          <div style={{ padding: '16px 20px' }}>

            {/* Personal */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 16, color: theme.primary }}>✦</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: theme.primaryDark, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Personal Details
                </span>
                <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${theme.primary}, transparent)` }} />
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  <Detail label="Date of Birth" value={dob} theme={theme} />
                  <Detail label="Age" value={biodata.age ? `${biodata.age} Years` : ''} theme={theme} />
                  <Detail label="Height / Weight" value={`${biodata.height} / ${biodata.weight}`} theme={theme} />
                  <Detail label="Blood Group" value={biodata.bloodGroup} theme={theme} />
                  <Detail label="Complexion" value={biodata.complexion} theme={theme} />
                  <Detail label="Religion" value={biodata.religion} theme={theme} />
                  <Detail label="Caste / Gotra" value={`${biodata.caste}${biodata.gotra ? ` / ${biodata.gotra}` : ''}`} theme={theme} />
                  <Detail label="Mother Tongue" value={biodata.motherTongue} theme={theme} />
                  <Detail label="Manglik" value={biodata.manglik} theme={theme} />
                  <Detail label="Languages" value={biodata.languages} theme={theme} />
                  <Detail label="Hobbies" value={biodata.hobbies} theme={theme} />
                </tbody>
              </table>
            </div>

            {/* Education & Career */}
            {(biodata.education.length > 0 || biodata.occupation) && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 16, color: theme.primary }}>✦</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: theme.primaryDark, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Education & Career
                  </span>
                  <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${theme.primary}, transparent)` }} />
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    {biodata.education.map(e => (
                      <Detail key={e.id} label={e.year} value={`${e.degree} — ${e.institution}`} theme={theme} />
                    ))}
                    <Detail label="Occupation" value={biodata.occupation} theme={theme} />
                    <Detail label="Organization" value={biodata.company} theme={theme} />
                    <Detail label="Salary" value={biodata.salary} theme={theme} />
                    <Detail label="Location" value={biodata.workLocation} theme={theme} />
                  </tbody>
                </table>
              </div>
            )}

            {/* About */}
            {biodata.aboutMe && (
              <div style={{ marginBottom: 14, padding: '10px 14px', borderLeft: `3px solid ${theme.primary}`, background: `${theme.primary}06` }}>
                <div style={{ fontSize: 10, color: theme.primaryDark, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                  About Me
                </div>
                <p style={{ margin: 0, fontSize: 13, fontStyle: 'italic', color: '#2a2010', lineHeight: 1.7 }}>"{biodata.aboutMe}"</p>
              </div>
            )}

            {/* Family */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 16, color: theme.primary }}>✦</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: theme.primaryDark, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Family Details
                </span>
                <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${theme.primary}, transparent)` }} />
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  <Detail label="Father" value={`${biodata.fatherName}${biodata.fatherOccupation ? ` (${biodata.fatherOccupation})` : ''}`} theme={theme} />
                  <Detail label="Mother" value={`${biodata.motherName}${biodata.motherOccupation ? ` (${biodata.motherOccupation})` : ''}`} theme={theme} />
                  <Detail label="Family Type" value={biodata.familyType} theme={theme} />
                  <Detail label="Family Status" value={biodata.familyStatus} theme={theme} />
                  {biodata.familyMembers.map(m => (
                    <Detail key={m.id} label={m.relation} value={`${m.name}${m.occupation ? ` (${m.occupation})` : ''}`} theme={theme} />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Horoscope */}
            {(biodata.rashi || biodata.nakshatra) && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 16, color: theme.primary }}>✦</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: theme.primaryDark, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Horoscope
                  </span>
                  <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${theme.primary}, transparent)` }} />
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    <Detail label="Rashi" value={biodata.rashi} theme={theme} />
                    <Detail label="Nakshatra" value={biodata.nakshatra} theme={theme} />
                    <Detail label="Birth Time" value={biodata.birthTime} theme={theme} />
                    <Detail label="Birth Place" value={biodata.birthPlace} theme={theme} />
                  </tbody>
                </table>
              </div>
            )}

            {/* Expectations */}
            {biodata.expectations && (
              <div style={{ marginBottom: 14, padding: '10px 14px', borderLeft: `3px solid ${theme.accent}`, background: `${theme.accent}06` }}>
                <div style={{ fontSize: 10, color: theme.accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                  Partner Expectations
                </div>
                <p style={{ margin: 0, fontSize: 13, fontStyle: 'italic', color: '#2a2010', lineHeight: 1.7 }}>"{biodata.expectations}"</p>
              </div>
            )}

            {/* Contact */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 16, color: theme.primary }}>✦</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: theme.primaryDark, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Contact
                </span>
                <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${theme.primary}, transparent)` }} />
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  <Detail label="Mobile" value={biodata.mobile} theme={theme} />
                  <Detail label="Email" value={biodata.email} theme={theme} />
                  <Detail label="Address" value={biodata.address} theme={theme} />
                  <Detail label="Native Place" value={biodata.nativePlace} theme={theme} />
                </tbody>
              </table>
            </div>

          </div>

          {/* Footer */}
          <div style={{
            background: `linear-gradient(135deg, ${theme.primaryDark}dd, ${theme.primary}dd)`,
            padding: '8px',
            textAlign: 'center',
          }}>
            <p style={{ margin: 0, fontSize: 10, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              ❋ &nbsp;With Blessings&nbsp; ❋
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
