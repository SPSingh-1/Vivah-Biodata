import type { BiodataState, ThemeColor } from '../../types';

interface Props {
  biodata: BiodataState;
  theme: ThemeColor;
  fontFamily: string;
}

const Row = ({ label, value, theme }: { label: string; value: string; theme: ThemeColor }) => {
  if (!value) return null;
  return (
    <div className="flex" style={{ marginBottom: 7, fontSize: 13 }}>
      <span style={{ minWidth: 140, fontWeight: 600, color: theme.primaryDark, fontFamily: 'inherit', flexShrink: 0 }}>
        {label}
      </span>
      <span style={{ color: '#2a2010', marginLeft: 8 }}>: &nbsp;{value}</span>
    </div>
  );
};

const Divider = ({ theme }: { theme: ThemeColor }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '12px 0' }}>
    <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${theme.primary}, transparent)` }} />
    <span style={{ color: theme.primary, fontSize: 14 }}>✦</span>
    <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${theme.primary}, transparent)` }} />
  </div>
);

const SectionTitle = ({ title, theme }: { title: string; theme: ThemeColor }) => (
  <div style={{ margin: '14px 0 8px' }}>
    <h3 style={{
      fontFamily: 'inherit',
      fontSize: 15,
      fontWeight: 600,
      color: theme.accent || theme.primaryDark,
      textAlign: 'center',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      margin: 0,
    }}>
      {title}
    </h3>
    <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${theme.primary} 30%, ${theme.primaryLight} 50%, ${theme.primary} 70%, transparent)`, marginTop: 4 }} />
  </div>
);

export default function ClassicTemplate({ biodata, theme, fontFamily }: Props) {
  const dob = biodata.dateOfBirth
    ? new Date(biodata.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  return (
    <div style={{ fontFamily, color: '#1a1410', lineHeight: 1.6, background: 'white' }}>
      {/* Header banner */}
      <div style={{
        background: `linear-gradient(135deg, ${theme.primaryDark} 0%, ${theme.primary} 50%, ${theme.primaryLight} 100%)`,
        padding: '20px 24px 14px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative corners */}
        <div style={{ position: 'absolute', top: 8, left: 12, fontSize: 18, color: 'rgba(255,255,255,0.4)' }}>✿</div>
        <div style={{ position: 'absolute', top: 8, right: 12, fontSize: 18, color: 'rgba(255,255,255,0.4)' }}>✿</div>

        <div style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', marginBottom: 6 }}>
          Marriage Biodata
        </div>

        {/* Profile photo or placeholder */}
        {biodata.profilePhoto ? (
          <img
            src={biodata.profilePhoto}
            alt="Profile"
            style={{
              width: 90, height: 90, borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid rgba(255,255,255,0.8)',
              margin: '0 auto 10px',
              display: 'block',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            }}
          />
        ) : (
          <div style={{
            width: 90, height: 90, borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)',
            border: '3px solid rgba(255,255,255,0.5)',
            margin: '0 auto 10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, color: 'rgba(255,255,255,0.6)',
          }}>
            ☺
          </div>
        )}

        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'white', margin: '0 0 2px', fontFamily: 'inherit' }}>
          {biodata.fullName || 'Your Name'}
        </h1>
        {biodata.nickName && (
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', margin: 0, fontStyle: 'italic' }}>
            "{biodata.nickName}"
          </p>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '16px 24px' }}>

        {/* Personal Info */}
        <SectionTitle title="Personal Information" theme={theme} />
        <Row label="Date of Birth" value={dob} theme={theme} />
        <Row label="Age" value={biodata.age ? `${biodata.age} Years` : ''} theme={theme} />
        <Row label="Height" value={biodata.height} theme={theme} />
        <Row label="Weight" value={biodata.weight} theme={theme} />
        <Row label="Blood Group" value={biodata.bloodGroup} theme={theme} />
        <Row label="Complexion" value={biodata.complexion} theme={theme} />

        <Divider theme={theme} />

        {/* Religion */}
        <SectionTitle title="Religion & Culture" theme={theme} />
        <Row label="Religion" value={biodata.religion} theme={theme} />
        <Row label="Caste" value={biodata.caste} theme={theme} />
        <Row label="Sub Caste" value={biodata.subCaste} theme={theme} />
        <Row label="Gotra" value={biodata.gotra} theme={theme} />
        <Row label="Mother Tongue" value={biodata.motherTongue} theme={theme} />
        <Row label="Nationality" value={biodata.nationality} theme={theme} />
        <Row label="Manglik" value={biodata.manglik} theme={theme} />

        {/* Education */}
        {biodata.education.length > 0 && (
          <>
            <Divider theme={theme} />
            <SectionTitle title="Education" theme={theme} />
            {biodata.education.map(e => (
              <Row key={e.id} label={e.year || 'Year'} value={`${e.degree} — ${e.institution}`} theme={theme} />
            ))}
          </>
        )}

        {/* Career */}
        {(biodata.occupation || biodata.company) && (
          <>
            <Divider theme={theme} />
            <SectionTitle title="Professional Details" theme={theme} />
            <Row label="Occupation" value={biodata.occupation} theme={theme} />
            <Row label="Company" value={biodata.company} theme={theme} />
            <Row label="Annual Salary" value={biodata.salary} theme={theme} />
            <Row label="Work Location" value={biodata.workLocation} theme={theme} />
          </>
        )}

        {/* About */}
        {biodata.aboutMe && (
          <>
            <Divider theme={theme} />
            <SectionTitle title="About Me" theme={theme} />
            <p style={{ fontSize: 13, color: '#2a2010', textAlign: 'justify', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>
              "{biodata.aboutMe}"
            </p>
          </>
        )}

        {/* Languages & Hobbies */}
        {(biodata.languages || biodata.hobbies) && (
          <>
            <Divider theme={theme} />
            <Row label="Languages" value={biodata.languages} theme={theme} />
            <Row label="Hobbies" value={biodata.hobbies} theme={theme} />
          </>
        )}

        {/* Family */}
        <Divider theme={theme} />
        <SectionTitle title="Family Details" theme={theme} />
        <Row label="Father's Name" value={biodata.fatherName} theme={theme} />
        <Row label="Father's Occ." value={biodata.fatherOccupation} theme={theme} />
        <Row label="Mother's Name" value={biodata.motherName} theme={theme} />
        <Row label="Mother's Occ." value={biodata.motherOccupation} theme={theme} />
        <Row label="Family Type" value={biodata.familyType} theme={theme} />
        <Row label="Family Status" value={biodata.familyStatus} theme={theme} />
        {biodata.familyMembers.map(m => (
          <Row key={m.id} label={m.relation} value={`${m.name}${m.occupation ? ` — ${m.occupation}` : ''}`} theme={theme} />
        ))}

        {/* Horoscope */}
        {(biodata.rashi || biodata.nakshatra) && (
          <>
            <Divider theme={theme} />
            <SectionTitle title="Horoscope" theme={theme} />
            <Row label="Rashi" value={biodata.rashi} theme={theme} />
            <Row label="Nakshatra" value={biodata.nakshatra} theme={theme} />
            <Row label="Birth Time" value={biodata.birthTime} theme={theme} />
            <Row label="Birth Place" value={biodata.birthPlace} theme={theme} />
            <Row label="Manglik" value={biodata.manglik} theme={theme} />
          </>
        )}

        {/* Expectations */}
        {biodata.expectations && (
          <>
            <Divider theme={theme} />
            <SectionTitle title="Partner Expectations" theme={theme} />
            <p style={{ fontSize: 13, color: '#2a2010', textAlign: 'justify', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>
              "{biodata.expectations}"
            </p>
          </>
        )}

        {/* Contact */}
        <Divider theme={theme} />
        <SectionTitle title="Contact Information" theme={theme} />
        <Row label="Mobile" value={biodata.mobile} theme={theme} />
        <Row label="Email" value={biodata.email} theme={theme} />
        <Row label="Address" value={biodata.address} theme={theme} />
        <Row label="Native Place" value={biodata.nativePlace} theme={theme} />
        {biodata.socialInstagram && <Row label="Instagram" value={biodata.socialInstagram} theme={theme} />}
        {biodata.socialLinkedIn && <Row label="LinkedIn" value={biodata.socialLinkedIn} theme={theme} />}

        {/* Footer */}
        <div style={{
          marginTop: 16,
          textAlign: 'center',
          padding: '10px 0 4px',
          borderTop: `1px solid ${theme.primary}`,
        }}>
          <p style={{ fontSize: 10, color: theme.primary, letterSpacing: '0.15em', textTransform: 'uppercase', margin: 0 }}>
            ✦ Crafted with love ✦
          </p>
        </div>
      </div>
    </div>
  );
}
