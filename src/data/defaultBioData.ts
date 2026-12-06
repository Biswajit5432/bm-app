import {BioData, FormatOption} from '../types/biodata';

export const FORMAT_OPTIONS: FormatOption[] = [
  {
    id: 'classic',
    name: 'Royal Maroon',
    subtitle: 'Traditional framed bio-data with burgundy & warm gold accents',
    accentLabel: 'Formal & Official',
    primaryColor: '#7f1d1d',
    secondaryColor: '#b45309',
    surfaceTint: '#fffbeb',
  },
  {
    id: 'modern',
    name: 'Teal Executive',
    subtitle: 'Two-column split layout with deep teal sidebar & crisp contrast',
    accentLabel: 'Corporate & Roles',
    primaryColor: '#115e59',
    secondaryColor: '#0d9488',
    surfaceTint: '#f0fdfa',
  },
  {
    id: 'technical',
    name: 'Sapphire Grid',
    subtitle: 'Bold cobalt masthead with sky-tinted credential tables',
    accentLabel: 'Engineering & Merit',
    primaryColor: '#1e3a8a',
    secondaryColor: '#2563eb',
    surfaceTint: '#eff6ff',
  },
];

export const SAMPLE_BIODATA: BioData = {
  name: 'Rohan Kulkarni',
  headline: 'Electrical & Automation Engineer',
  fatherName: 'Rajesh Kulkarni',
  motherName: 'Sunita Kulkarni',
  dob: '1999-08-14',
  gender: 'Male',
  maritalStatus: 'Unmarried',
  nationality: 'Indian',
  contactNumber: '+91 98230 45129',
  email: 'rohan.kulkarni@example.com',
  address: '42, Shivaji Nagar, Near Central Library, Pune, Maharashtra - 411005',
  languages: 'English, Hindi, Marathi',
  photoUrl: '',
  objective:
    'Detail-oriented engineering graduate seeking a challenging technical role where I can apply my academic foundation in industrial automation, PLC programming, and quality assurance to deliver reliable operational outcomes.',
  education: [
    {
      id: 'edu-1',
      examPassed: 'B.E. (Electrical Engineering)',
      year: '2021',
      board: 'Savitribai Phule Pune University',
      percentage: '82.4%',
    },
    {
      id: 'edu-2',
      examPassed: 'Higher Secondary (12th)',
      year: '2017',
      board: 'Maharashtra State Board',
      percentage: '86.8%',
    },
    {
      id: 'edu-3',
      examPassed: 'Secondary School (10th)',
      year: '2015',
      board: 'Maharashtra State Board',
      percentage: '91.2%',
    },
  ],
  technical: [
    {
      id: 'tech-1',
      qualification: 'Post Graduate Diploma in Industrial Automation (PLC & SCADA)',
      institute: 'SMEClabs Automation Institute, Pune',
      year: '2022',
      grade: 'Grade A (88%)',
    },
    {
      id: 'tech-2',
      qualification: 'AutoCAD Electrical & Panel Design Certification',
      institute: 'CADD Centre Training Services',
      year: '2021',
      grade: 'Distinction',
    },
    {
      id: 'tech-3',
      qualification: 'Course on Computer Concepts (CCC)',
      institute: 'NIELIT',
      year: '2019',
      grade: 'Grade S',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      organization: 'Kirloskar Pneumatic Systems Ltd.',
      role: 'Junior Automation Engineer',
      duration: 'Jul 2022 – Present',
      description:
        'Commissioned Siemens S7-1200 PLC panels, authored SCADA HMI diagnostic screens, and reduced line downtime by 14% through preventive maintenance checklists.',
    },
    {
      id: 'exp-2',
      organization: 'Bharat Electronics Training Division',
      role: 'Graduate Engineering Trainee',
      duration: 'Aug 2021 – Jun 2022',
      description:
        'Assisted senior engineers with circuit schematic verification, switchgear testing, and technical documentation compliance.',
    },
  ],
  isFresher: false,
  skills: 'PLC Programming (Siemens/Allen-Bradley), SCADA HMI, AutoCAD Electrical, MS Excel, Technical Troubleshooting',
  hobbies: 'Reading technical journals, Chess, Long-distance cycling, Sketching mechanical layouts',
  strengths: 'Analytical problem solving, Disciplined documentation, Cross-functional teamwork',
  declaration:
    'I hereby declare that all the information furnished above is true, complete, and correct to the best of my knowledge and belief.',
  place: 'Pune',
  declarationDate: '2026-12-06',
};

export const EMPTY_BIODATA: BioData = {
  name: '',
  headline: '',
  fatherName: '',
  motherName: '',
  dob: '',
  gender: 'Male',
  maritalStatus: 'Unmarried',
  nationality: 'Indian',
  contactNumber: '',
  email: '',
  address: '',
  languages: '',
  photoUrl: '',
  objective: '',
  education: [
    {
      id: 'edu-blank-1',
      examPassed: '',
      year: '',
      board: '',
      percentage: '',
    },
  ],
  technical: [
    {
      id: 'tech-blank-1',
      qualification: '',
      institute: '',
      year: '',
      grade: '',
    },
  ],
  experience: [
    {
      id: 'exp-blank-1',
      organization: '',
      role: '',
      duration: '',
      description: '',
    },
  ],
  isFresher: false,
  skills: '',
  hobbies: '',
  strengths: '',
  declaration:
    'I hereby declare that all the information furnished above is true, complete, and correct to the best of my knowledge and belief.',
  place: '',
  declarationDate: new Date().toISOString().slice(0, 10),
};
