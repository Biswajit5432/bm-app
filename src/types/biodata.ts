export type BioDataFormat = 'classic' | 'modern' | 'technical';

export interface EducationQualification {
  id: string;
  examPassed: string;
  year: string;
  board: string;
  percentage: string;
}

export interface TechnicalQualification {
  id: string;
  qualification: string;
  institute: string;
  year: string;
  grade: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  description: string;
}

export interface BioData {
  name: string;
  headline: string;
  fatherName: string;
  motherName: string;
  dob: string;
  gender: string;
  maritalStatus: string;
  nationality: string;
  contactNumber: string;
  email: string;
  address: string;
  languages: string;
  photoUrl: string;
  objective: string;
  education: EducationQualification[];
  technical: TechnicalQualification[];
  experience: ExperienceItem[];
  isFresher: boolean;
  skills: string;
  hobbies: string;
  strengths: string;
  declaration: string;
  place: string;
  declarationDate: string;
}

export interface FormatOption {
  id: BioDataFormat;
  name: string;
  subtitle: string;
  accentLabel: string;
  primaryColor: string;
  secondaryColor: string;
  surfaceTint: string;
}
