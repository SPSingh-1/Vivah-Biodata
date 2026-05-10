import { useRef, useState } from 'react';
import { User, Heart, GraduationCap, Users, Star, Phone, Palette, Image as ImageIcon, Download, Upload } from 'lucide-react';
import type { BiodataState } from '../../types';
import FormField from './FormField';
import SectionHeader from './SectionHeader';
import PhotoUpload from './PhotoUpload';
import FamilyEditor from './FamilyEditor';
import EducationEditor from './EducationEditor';
import ThemePanel from './ThemePanel';

interface EditorPanelProps {
  biodata: BiodataState;
  onChange: (updates: Partial<BiodataState>) => void;
  onExportJSON: () => void;
  onImportJSON: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

type Tab = 'personal' | 'professional' | 'family' | 'horoscope' | 'contact' | 'theme' | 'media';

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'personal', label: 'Personal', icon: <User size={12} /> },
  { id: 'professional', label: 'Career', icon: <GraduationCap size={12} /> },
  { id: 'family', label: 'Family', icon: <Users size={12} /> },
  { id: 'horoscope', label: 'Horoscope', icon: <Star size={12} /> },
  { id: 'contact', label: 'Contact', icon: <Phone size={12} /> },
  { id: 'media', label: 'Photo', icon: <ImageIcon size={12} /> },
  { id: 'theme', label: 'Theme', icon: <Palette size={12} /> },
];

export default function EditorPanel({ biodata, onChange, onExportJSON, onImportJSON }: EditorPanelProps) {
  const [tab, setTab] = useState<Tab>('personal');
  const importRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof BiodataState) => (val: string) => onChange({ [key]: val });

  return (
    <div className="flex flex-col h-full" style={{ background: 'var(--sidebar-bg)' }}>
      {/* Header */}
      <div className="px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
        <h2 className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', margin: 0 }}>
          <span className="gold-text">Biodata</span> Editor
        </h2>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: '2px 0 0' }}>
          Edit fields — preview updates live
        </p>
      </div>

      {/* Tabs */}
      <div className="px-2 py-2" style={{ borderBottom: '1px solid var(--border)', overflowX: 'auto' }}>
        <div className="flex gap-1" style={{ minWidth: 'max-content' }}>
          {TABS.map(t => (
            <button
              key={t.id}
              className={`tab-btn flex items-center gap-1 ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 scroll-panel p-3">
        {tab === 'personal' && (
          <div className="animate-fade-in-up">
            <SectionHeader title="Basic Info" icon={<User size={14} />}>
              <FormField label="Full Name" value={biodata.fullName} onChange={set('fullName')} placeholder="Your full name" />
              <FormField label="Nick Name" value={biodata.nickName} onChange={set('nickName')} placeholder="Preferred name" />
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Date of Birth" value={biodata.dateOfBirth} onChange={set('dateOfBirth')} type="date" />
                <FormField label="Age" value={biodata.age} onChange={set('age')} placeholder="e.g. 27" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Height" value={biodata.height} onChange={set('height')} placeholder="5'5&quot;" />
                <FormField label="Weight" value={biodata.weight} onChange={set('weight')} placeholder="58 kg" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Blood Group" value={biodata.bloodGroup} onChange={set('bloodGroup')}
                  type="select" options={['A+','A-','B+','B-','O+','O-','AB+','AB-']} />
                <FormField label="Complexion" value={biodata.complexion} onChange={set('complexion')}
                  type="select" options={['Very Fair','Fair','Wheatish','Dusky']} />
              </div>
              <FormField label="Manglik" value={biodata.manglik} onChange={set('manglik')}
                type="select" options={['No','Yes','Partial']} />
            </SectionHeader>

            <SectionHeader title="Religion & Culture" icon={<Heart size={14} />} defaultOpen={false}>
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Religion" value={biodata.religion} onChange={set('religion')} placeholder="Hindu" />
                <FormField label="Caste" value={biodata.caste} onChange={set('caste')} placeholder="Brahmin" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Sub Caste" value={biodata.subCaste} onChange={set('subCaste')} />
                <FormField label="Gotra" value={biodata.gotra} onChange={set('gotra')} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Mother Tongue" value={biodata.motherTongue} onChange={set('motherTongue')} />
                <FormField label="Nationality" value={biodata.nationality} onChange={set('nationality')} />
              </div>
            </SectionHeader>

            <SectionHeader title="About & Interests" icon={<Star size={14} />} defaultOpen={false}>
              <FormField label="Languages Known" value={biodata.languages} onChange={set('languages')} placeholder="Hindi, English" />
              <FormField label="Hobbies & Interests" value={biodata.hobbies} onChange={set('hobbies')} type="textarea" rows={2} />
              <FormField label="About Me" value={biodata.aboutMe} onChange={set('aboutMe')} type="textarea" rows={4} />
              <FormField label="Partner Expectations" value={biodata.expectations} onChange={set('expectations')} type="textarea" rows={4} />
            </SectionHeader>
          </div>
        )}

        {tab === 'professional' && (
          <div className="animate-fade-in-up">
            <SectionHeader title="Education" icon={<GraduationCap size={14} />}>
              <EducationEditor items={biodata.education} onChange={items => onChange({ education: items })} />
            </SectionHeader>
            <SectionHeader title="Career" icon={<User size={14} />} defaultOpen={false}>
              <FormField label="Occupation / Profession" value={biodata.occupation} onChange={set('occupation')} />
              <FormField label="Company / Organization" value={biodata.company} onChange={set('company')} />
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Annual Salary" value={biodata.salary} onChange={set('salary')} placeholder="12 LPA" />
                <FormField label="Work Location" value={biodata.workLocation} onChange={set('workLocation')} />
              </div>
            </SectionHeader>
          </div>
        )}

        {tab === 'family' && (
          <div className="animate-fade-in-up">
            <SectionHeader title="Parents" icon={<Users size={14} />}>
              <FormField label="Father's Name" value={biodata.fatherName} onChange={set('fatherName')} />
              <FormField label="Father's Occupation" value={biodata.fatherOccupation} onChange={set('fatherOccupation')} />
              <FormField label="Mother's Name" value={biodata.motherName} onChange={set('motherName')} />
              <FormField label="Mother's Occupation" value={biodata.motherOccupation} onChange={set('motherOccupation')} />
            </SectionHeader>
            <SectionHeader title="Family Details" icon={<Heart size={14} />} defaultOpen={false}>
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Family Type" value={biodata.familyType} onChange={set('familyType')}
                  type="select" options={['Nuclear','Joint','Extended']} />
                <FormField label="Family Status" value={biodata.familyStatus} onChange={set('familyStatus')}
                  type="select" options={['Upper Class','Upper Middle Class','Middle Class','Lower Middle Class']} />
              </div>
            </SectionHeader>
            <SectionHeader title="Siblings & Others" icon={<Users size={14} />} defaultOpen={false}>
              <FamilyEditor members={biodata.familyMembers} onChange={members => onChange({ familyMembers: members })} />
            </SectionHeader>
          </div>
        )}

        {tab === 'horoscope' && (
          <div className="animate-fade-in-up">
            <SectionHeader title="Horoscope Details" icon={<Star size={14} />}>
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Rashi (Moon Sign)" value={biodata.rashi} onChange={set('rashi')} placeholder="Meen" />
                <FormField label="Nakshatra" value={biodata.nakshatra} onChange={set('nakshatra')} placeholder="Revati" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Birth Time" value={biodata.birthTime} onChange={set('birthTime')} placeholder="6:45 AM" />
                <FormField label="Birth Place" value={biodata.birthPlace} onChange={set('birthPlace')} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <FormField label="Manglik" value={biodata.manglik} onChange={set('manglik')}
                  type="select" options={['No','Yes','Partial']} />
                <FormField label="Gotra" value={biodata.gotra} onChange={set('gotra')} />
              </div>
            </SectionHeader>
          </div>
        )}

        {tab === 'contact' && (
          <div className="animate-fade-in-up">
            <SectionHeader title="Contact Info" icon={<Phone size={14} />}>
              <FormField label="Mobile Number" value={biodata.mobile} onChange={set('mobile')} type="tel" />
              <FormField label="Email Address" value={biodata.email} onChange={set('email')} type="email" />
              <FormField label="Full Address" value={biodata.address} onChange={set('address')} type="textarea" rows={2} />
              <FormField label="Native Place" value={biodata.nativePlace} onChange={set('nativePlace')} />
            </SectionHeader>
            <SectionHeader title="Social Media" icon={<Star size={14} />} defaultOpen={false}>
              <FormField label="Instagram" value={biodata.socialInstagram} onChange={set('socialInstagram')} placeholder="@username" />
              <FormField label="LinkedIn" value={biodata.socialLinkedIn} onChange={set('socialLinkedIn')} placeholder="linkedin.com/in/..." />
              <FormField label="Facebook" value={biodata.socialFacebook} onChange={set('socialFacebook')} placeholder="facebook.com/..." />
            </SectionHeader>
          </div>
        )}

        {tab === 'media' && (
          <div className="animate-fade-in-up">
            <SectionHeader title="Profile Photo" icon={<ImageIcon size={14} />}>
              <PhotoUpload
                photo={biodata.profilePhoto}
                onChange={url => onChange({ profilePhoto: url })}
              />
            </SectionHeader>
          </div>
        )}

        {tab === 'theme' && (
          <div className="animate-fade-in-up">
            <div className="section-card">
              <ThemePanel biodata={biodata} onChange={onChange} />
            </div>
          </div>
        )}

        {/* Import / Export */}
        <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          <p className="form-label mb-2">Data Management</p>
          <div className="flex gap-2">
            <button className="btn-ghost flex-1 justify-center" onClick={onExportJSON}>
              <Download size={13} /> Export JSON
            </button>
            <button className="btn-ghost flex-1 justify-center" onClick={() => importRef.current?.click()}>
              <Upload size={13} /> Import JSON
            </button>
          </div>
          <input ref={importRef} type="file" accept=".json" style={{ display: 'none' }} onChange={onImportJSON} />
        </div>
      </div>
    </div>
  );
}