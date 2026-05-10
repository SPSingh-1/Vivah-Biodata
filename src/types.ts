export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface FamilyMember {
  id: string;
  relation: string;
  name: string;
  occupation: string;
}

export type TemplateId = 'classic' | 'modern' | 'royal' | 'minimal' | 'heritage' | 'floral';

export interface ThemeColor {
  id: string;
  label: string;
  primary: string;
  primaryLight: string;
  primaryDark: string;
  accent: string;
}

export interface BiodataState {
  // Personal
  fullName: string;
  nickName: string;
  dateOfBirth: string;
  age: string;
  height: string;
  weight: string;
  bloodGroup: string;
  complexion: string;
  manglik: string;
  // Religion
  religion: string;
  caste: string;
  subCaste: string;
  gotra: string;
  motherTongue: string;
  nationality: string;
  // About
  languages: string;
  hobbies: string;
  aboutMe: string;
  expectations: string;
  // Professional
  education: Education[];
  occupation: string;
  company: string;
  salary: string;
  workLocation: string;
  // Family
  fatherName: string;
  fatherOccupation: string;
  motherName: string;
  motherOccupation: string;
  familyType: string;
  familyStatus: string;
  familyMembers: FamilyMember[];
  // Horoscope
  rashi: string;
  nakshatra: string;
  birthTime: string;
  birthPlace: string;
  // Contact
  mobile: string;
  email: string;
  address: string;
  nativePlace: string;
  socialInstagram: string;
  socialLinkedIn: string;
  socialFacebook: string;
  // Media & Theme
  profilePhoto: string | null;
  template: TemplateId;
  themeColorId: string;
  fontStyle: 'classic' | 'modern' | 'elegant';
  darkMode: boolean;
  // Sharing
  shareableLink?: string;
  shareId?: string;
}