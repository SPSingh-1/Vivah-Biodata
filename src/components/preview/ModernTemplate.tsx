import React from 'react';
import type { BiodataState, ThemeColor } from '../../types';

interface Props {
  biodata: BiodataState;
  theme: ThemeColor;
  fontFamily: string;
}

const InfoCard = ({ label, value, theme }: { label: string; value: string; theme: ThemeColor }) => {
  if (!value) return null;
  return (
    <div style={{
      padding: '8px 12px',
      borderRadius: 8,
      background: 'rgba(0,0,0,0.02)',
      border: '1px solid rgba(0,0,0,0.06)',
      marginBottom: 6,
    }}>
      <div style={{ fontSize: 10, color: theme.primary, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>
        {label}
      </div>
      <div style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 500 }}>{value}</div>
    </div>
  );
};

const Section = ({ title, children, theme }: { title: string; children: React.ReactNode; theme: ThemeColor }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
      <div style={{ width: 4, height: 18, borderRadius: 2, background: `linear-gradient(${theme.primary}, ${theme.primaryLight})` }} />
      <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#1a1a1a', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        {title}
      </h3>
    </div>
    {children}
  </div>
);

export default function ModernTemplate({ biodata, theme }: Props) {
  const dob = biodata.dateOfBirth
    ? new Date(biodata.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', color: '#1a1a1a', background: 'white', lineHeight: 1.5 }}>
      {/* Top strip */}
      <div style={{ height: 5, background: `linear-gradient(90deg, ${theme.primaryDark}, ${theme.primary}, ${theme.primaryLight}, ${theme.primary}, ${theme.primaryDark})` }} />

      <div style={{ padding: '24px 28px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
          {biodata.profilePhoto ? (
            <img
              src={biodata.profilePhoto}
              alt="Profile"
              style={{ width: 80, height: 80, borderRadius: 12, objectFit: 'cover', border: `3px solid ${theme.primary}` }}
            />
          ) : (
            <div style={{
              width: 80, height: 80, borderRadius: 12,
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryLight})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, color: 'white',
            }}>
              {biodata.fullName?.[0] || '?'}
            </div>
          )}
          <div>
            <h1 style={{ margin: '0 0 2px', fontSize: 22, fontWeight: 700, color: '#0a0a0a' }}>
              {biodata.fullName || 'Your Name'}
            </h1>
            {biodata.nickName && (
              <p style={{ margin: '0 0 4px', fontSize: 13, color: theme.primary }}>"{biodata.nickName}"</p>
            )}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {biodata.occupation && (
                <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: `${theme.primary}15`, color: theme.primaryDark, fontWeight: 500 }}>
                  {biodata.occupation}
                </span>
              )}
              {biodata.age && (
                <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: '#f0f0f0', color: '#555', fontWeight: 500 }}>
                  {biodata.age} yrs
                </span>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Left column */}
          <div>
            <Section title="Personal" theme={theme}>
              <InfoCard label="Date of Birth" value={dob} theme={theme} />
              <InfoCard label="Height / Weight" value={`${biodata.height} / ${biodata.weight}`} theme={theme} />
              <InfoCard label="Blood Group" value={biodata.bloodGroup} theme={theme} />
              <InfoCard label="Complexion" value={biodata.complexion} theme={theme} />
              <InfoCard label="Manglik" value={biodata.manglik} theme={theme} />
            </Section>

            <Section title="Religion" theme={theme}>
              <InfoCard label="Religion / Caste" value={`${biodata.religion} / ${biodata.caste}`} theme={theme} />
              <InfoCard label="Gotra" value={biodata.gotra} theme={theme} />
              <InfoCard label="Mother Tongue" value={biodata.motherTongue} theme={theme} />
            </Section>

            {(biodata.rashi || biodata.nakshatra) && (
              <Section title="Horoscope" theme={theme}>
                <InfoCard label="Rashi" value={biodata.rashi} theme={theme} />
                <InfoCard label="Nakshatra" value={biodata.nakshatra} theme={theme} />
                <InfoCard label="Birth Time" value={biodata.birthTime} theme={theme} />
              </Section>
            )}
          </div>

          {/* Right column */}
          <div>
            <Section title="Career" theme={theme}>
              {biodata.education.map(e => (
                <InfoCard key={e.id} label={e.degree} value={`${e.institution} (${e.year})`} theme={theme} />
              ))}
              <InfoCard label="Occupation" value={biodata.occupation} theme={theme} />
              <InfoCard label="Organization" value={biodata.company} theme={theme} />
              <InfoCard label="Salary" value={biodata.salary} theme={theme} />
            </Section>

            <Section title="Family" theme={theme}>
              <InfoCard label="Father" value={`${biodata.fatherName} — ${biodata.fatherOccupation}`} theme={theme} />
              <InfoCard label="Mother" value={`${biodata.motherName} — ${biodata.motherOccupation}`} theme={theme} />
              <InfoCard label="Family" value={`${biodata.familyType} • ${biodata.familyStatus}`} theme={theme} />
              {biodata.familyMembers.map(m => (
                <InfoCard key={m.id} label={m.relation} value={m.name} theme={theme} />
              ))}
            </Section>
          </div>
        </div>

        {/* About me full width */}
        {biodata.aboutMe && (
          <div style={{ marginTop: 4, padding: '14px 16px', borderRadius: 10, background: `${theme.primary}08`, border: `1px solid ${theme.primary}20` }}>
            <div style={{ fontSize: 10, color: theme.primary, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
              About Me
            </div>
            <p style={{ margin: 0, fontSize: 13, color: '#333', lineHeight: 1.7 }}>{biodata.aboutMe}</p>
          </div>
        )}

        {biodata.expectations && (
          <div style={{ marginTop: 10, padding: '14px 16px', borderRadius: 10, background: `${theme.accent}08`, border: `1px solid ${theme.accent}20` }}>
            <div style={{ fontSize: 10, color: theme.accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
              Expectations
            </div>
            <p style={{ margin: 0, fontSize: 13, color: '#333', lineHeight: 1.7 }}>{biodata.expectations}</p>
          </div>
        )}

        {/* Contact footer */}
        <div style={{ marginTop: 20, padding: '12px 0 0', borderTop: `2px solid ${theme.primary}` }}>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
            {biodata.mobile && (
              <div style={{ fontSize: 12, color: '#555' }}>📱 {biodata.mobile}</div>
            )}
            {biodata.email && (
              <div style={{ fontSize: 12, color: '#555' }}>✉ {biodata.email}</div>
            )}
            {biodata.nativePlace && (
              <div style={{ fontSize: 12, color: '#555' }}>📍 {biodata.nativePlace}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
