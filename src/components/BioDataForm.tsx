import React, {useRef} from 'react';
import {ChevronLeft, ChevronRight, Eye, Plus, Trash2, Upload, X} from 'lucide-react';
import {
  BioData,
  EducationQualification,
  ExperienceItem,
  TechnicalQualification,
} from '../types/biodata';

interface BioDataFormProps {
  data: BioData;
  onChange: (updated: BioData) => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
  onJumpToPreview?: () => void;
}

const SECTIONS = [
  {id: 'personal', label: 'Personal'},
  {id: 'education', label: 'Education'},
  {id: 'technical', label: 'Technical'},
  {id: 'experience', label: 'Experience'},
  {id: 'additional', label: 'Hobbies & Sign'},
];

const inputBase =
  'w-full h-11 px-3.5 text-base text-slate-900 bg-white border border-slate-300 rounded-xl transition-colors placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15';

const textareaBase =
  'w-full px-3.5 py-2.5 text-base text-slate-900 bg-white border border-slate-300 rounded-xl transition-colors placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15 resize-y';

const labelBase = 'block text-xs font-semibold text-slate-700 mb-1.5';

export const BioDataForm: React.FC<BioDataFormProps> = ({
  data,
  onChange,
  activeSection,
  onSectionChange,
  onJumpToPreview,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof BioData>(field: K, value: BioData[K]) => {
    onChange({...data, [field]: value});
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photoUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const addEducation = () => {
    const newItem: EducationQualification = {
      id: `edu-${Date.now()}`,
      examPassed: '',
      year: '',
      board: '',
      percentage: '',
    };
    updateField('education', [...data.education, newItem]);
  };

  const updateEducation = (
    id: string,
    field: keyof Omit<EducationQualification, 'id'>,
    value: string
  ) => {
    updateField(
      'education',
      data.education.map((row) => (row.id === id ? {...row, [field]: value} : row))
    );
  };

  const removeEducation = (id: string) => {
    updateField(
      'education',
      data.education.filter((row) => row.id !== id)
    );
  };

  const addTechnical = () => {
    const newItem: TechnicalQualification = {
      id: `tech-${Date.now()}`,
      qualification: '',
      institute: '',
      year: '',
      grade: '',
    };
    updateField('technical', [...data.technical, newItem]);
  };

  const updateTechnical = (
    id: string,
    field: keyof Omit<TechnicalQualification, 'id'>,
    value: string
  ) => {
    updateField(
      'technical',
      data.technical.map((row) => (row.id === id ? {...row, [field]: value} : row))
    );
  };

  const removeTechnical = (id: string) => {
    updateField(
      'technical',
      data.technical.filter((row) => row.id !== id)
    );
  };

  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      organization: '',
      role: '',
      duration: '',
      description: '',
    };
    updateField('experience', [...data.experience, newItem]);
  };

  const updateExperience = (
    id: string,
    field: keyof Omit<ExperienceItem, 'id'>,
    value: string
  ) => {
    updateField(
      'experience',
      data.experience.map((row) => (row.id === id ? {...row, [field]: value} : row))
    );
  };

  const removeExperience = (id: string) => {
    updateField(
      'experience',
      data.experience.filter((row) => row.id !== id)
    );
  };

  const currentIdx = SECTIONS.findIndex((s) => s.id === activeSection);
  const isFirstSection = currentIdx <= 0;
  const isLastSection = currentIdx === SECTIONS.length - 1;

  return (
    <div className="space-y-4">
      {/* Horizontal Touch Section Scroller */}
      <div className="overflow-x-auto no-scrollbar -mx-4 px-4">
        <div className="flex items-center gap-1.5 min-w-max pb-1">
          {SECTIONS.map((sec, idx) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSectionChange(sec.id)}
                className={`min-h-[44px] px-4 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-700 border-slate-200 active:bg-slate-100'
                }`}
              >
                <span className="tabular-nums opacity-75 mr-1">{idx + 1}.</span>
                {sec.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single-Column Mobile Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-5">
        {activeSection === 'personal' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Personal &amp; Family Details</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Identity, parents&apos; names, date of birth, and contact details.
              </p>
            </div>

            {/* Passport Photo Row */}
            <div className="flex items-center gap-4 pb-4 border-b border-slate-200">
              <div className="w-16 h-20 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0">
                {data.photoUrl ? (
                  <img
                    src={data.photoUrl}
                    alt="Applicant portrait"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="text-[11px] text-slate-400 text-center px-1 leading-tight">
                    No photo
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="text-xs font-semibold text-slate-800">
                  Passport Photo (Optional)
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    id="photo-upload-input"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-300 rounded-xl active:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    {data.photoUrl ? 'Change' : 'Upload Photo'}
                  </button>
                  {data.photoUrl && (
                    <button
                      type="button"
                      onClick={() => updateField('photoUrl', '')}
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-red-700 bg-red-50/70 border border-red-200 rounded-xl active:bg-red-100 transition-colors shrink-0 cursor-pointer"
                      aria-label="Remove photo"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="field-name" className={labelBase}>
                  Full Name
                </label>
                <input
                  id="field-name"
                  type="text"
                  value={data.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="e.g. Rohan Kulkarni"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="field-headline" className={labelBase}>
                  Role / Headline
                </label>
                <input
                  id="field-headline"
                  type="text"
                  value={data.headline}
                  onChange={(e) => updateField('headline', e.target.value)}
                  placeholder="e.g. Electrical Engineer"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="field-father" className={labelBase}>
                  Father&apos;s Name
                </label>
                <input
                  id="field-father"
                  type="text"
                  value={data.fatherName}
                  onChange={(e) => updateField('fatherName', e.target.value)}
                  placeholder="e.g. Rajesh Kulkarni"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="field-mother" className={labelBase}>
                  Mother&apos;s Name
                </label>
                <input
                  id="field-mother"
                  type="text"
                  value={data.motherName}
                  onChange={(e) => updateField('motherName', e.target.value)}
                  placeholder="e.g. Sunita Kulkarni"
                  className={inputBase}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="field-dob" className={labelBase}>
                    Date of Birth
                  </label>
                  <input
                    id="field-dob"
                    type="date"
                    value={data.dob}
                    onChange={(e) => updateField('dob', e.target.value)}
                    className={`${inputBase} font-mono-num`}
                  />
                </div>

                <div>
                  <label htmlFor="field-gender" className={labelBase}>
                    Gender
                  </label>
                  <select
                    id="field-gender"
                    value={data.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                    className={inputBase}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="field-marital" className={labelBase}>
                    Marital Status
                  </label>
                  <select
                    id="field-marital"
                    value={data.maritalStatus}
                    onChange={(e) => updateField('maritalStatus', e.target.value)}
                    className={inputBase}
                  >
                    <option value="Unmarried">Unmarried</option>
                    <option value="Married">Married</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="field-nationality" className={labelBase}>
                    Nationality
                  </label>
                  <input
                    id="field-nationality"
                    type="text"
                    value={data.nationality}
                    onChange={(e) => updateField('nationality', e.target.value)}
                    placeholder="e.g. Indian"
                    className={inputBase}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="field-contact" className={labelBase}>
                  Contact Number
                </label>
                <input
                  id="field-contact"
                  type="tel"
                  value={data.contactNumber}
                  onChange={(e) => updateField('contactNumber', e.target.value)}
                  placeholder="e.g. +91 98230 45129"
                  className={`${inputBase} font-mono-num`}
                />
              </div>

              <div>
                <label htmlFor="field-email" className={labelBase}>
                  Email Address
                </label>
                <input
                  id="field-email"
                  type="email"
                  value={data.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="e.g. name@example.com"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="field-address" className={labelBase}>
                  Address
                </label>
                <textarea
                  id="field-address"
                  rows={2}
                  value={data.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="House No., Street, City, State, PIN Code"
                  className={textareaBase}
                />
              </div>

              <div>
                <label htmlFor="field-languages" className={labelBase}>
                  Languages Known
                </label>
                <input
                  id="field-languages"
                  type="text"
                  value={data.languages}
                  onChange={(e) => updateField('languages', e.target.value)}
                  placeholder="e.g. English, Hindi, Marathi"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="field-objective" className={labelBase}>
                  Career Objective
                </label>
                <textarea
                  id="field-objective"
                  rows={3}
                  value={data.objective}
                  onChange={(e) => updateField('objective', e.target.value)}
                  placeholder="Brief summary of career goals..."
                  className={textareaBase}
                />
              </div>
            </div>
          </div>
        )}

        {activeSection === 'education' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Education Qualification</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Exam passed, year, board/university, and percentage.
                </p>
              </div>
              <button
                type="button"
                onClick={addEducation}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl active:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Exam
              </button>
            </div>

            {data.education.length === 0 ? (
              <div className="py-10 text-center border border-dashed border-slate-300 rounded-xl">
                <p className="text-sm text-slate-600">No educational qualifications added.</p>
                <button
                  type="button"
                  onClick={addEducation}
                  className="mt-3 min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-700 border border-blue-200 rounded-xl active:bg-blue-50 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add First Qualification
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {data.education.map((edu, index) => (
                  <div key={edu.id} className="py-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 tabular-nums">
                        Qualification {String(index + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEducation(edu.id)}
                        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-red-700 active:bg-red-50 rounded-xl transition-colors cursor-pointer"
                        aria-label={`Remove qualification ${index + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div>
                      <label htmlFor={`edu-exam-${edu.id}`} className={labelBase}>
                        Exam Passed
                      </label>
                      <input
                        id={`edu-exam-${edu.id}`}
                        type="text"
                        value={edu.examPassed}
                        onChange={(e) => updateEducation(edu.id, 'examPassed', e.target.value)}
                        placeholder="e.g. 10th, 12th, B.Tech"
                        className={inputBase}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor={`edu-year-${edu.id}`} className={labelBase}>
                          Passing Year
                        </label>
                        <input
                          id={`edu-year-${edu.id}`}
                          type="text"
                          value={edu.year}
                          onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                          placeholder="e.g. 2021"
                          className={`${inputBase} font-mono-num`}
                        />
                      </div>

                      <div>
                        <label htmlFor={`edu-pct-${edu.id}`} className={labelBase}>
                          Percentage / CGPA
                        </label>
                        <input
                          id={`edu-pct-${edu.id}`}
                          type="text"
                          value={edu.percentage}
                          onChange={(e) => updateEducation(edu.id, 'percentage', e.target.value)}
                          placeholder="e.g. 84.5%"
                          className={`${inputBase} font-mono-num`}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor={`edu-board-${edu.id}`} className={labelBase}>
                        Board / University
                      </label>
                      <input
                        id={`edu-board-${edu.id}`}
                        type="text"
                        value={edu.board}
                        onChange={(e) => updateEducation(edu.id, 'board', e.target.value)}
                        placeholder="e.g. CBSE / Pune University"
                        className={inputBase}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeSection === 'technical' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Technical Qualification</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Diplomas, ITI, CCC, PGDCA, Tally, or software certifications.
                </p>
              </div>
              <button
                type="button"
                onClick={addTechnical}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl active:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Course
              </button>
            </div>

            {data.technical.length === 0 ? (
              <div className="py-10 text-center border border-dashed border-slate-300 rounded-xl">
                <p className="text-sm text-slate-600">No technical qualifications added.</p>
                <button
                  type="button"
                  onClick={addTechnical}
                  className="mt-3 min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-700 border border-blue-200 rounded-xl active:bg-blue-50 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Technical Qualification
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {data.technical.map((tech, index) => (
                  <div key={tech.id} className="py-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 tabular-nums">
                        Credential {String(index + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeTechnical(tech.id)}
                        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-red-700 active:bg-red-50 rounded-xl transition-colors cursor-pointer"
                        aria-label={`Remove technical qualification ${index + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div>
                      <label htmlFor={`tech-name-${tech.id}`} className={labelBase}>
                        Course / Technical Qualification
                      </label>
                      <input
                        id={`tech-name-${tech.id}`}
                        type="text"
                        value={tech.qualification}
                        onChange={(e) =>
                          updateTechnical(tech.id, 'qualification', e.target.value)
                        }
                        placeholder="e.g. PGDCA, AutoCAD, CCC"
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label htmlFor={`tech-inst-${tech.id}`} className={labelBase}>
                        Institute / Authority
                      </label>
                      <input
                        id={`tech-inst-${tech.id}`}
                        type="text"
                        value={tech.institute}
                        onChange={(e) => updateTechnical(tech.id, 'institute', e.target.value)}
                        placeholder="e.g. NIELIT / NCVT"
                        className={inputBase}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor={`tech-year-${tech.id}`} className={labelBase}>
                          Year
                        </label>
                        <input
                          id={`tech-year-${tech.id}`}
                          type="text"
                          value={tech.year}
                          onChange={(e) => updateTechnical(tech.id, 'year', e.target.value)}
                          placeholder="e.g. 2022"
                          className={`${inputBase} font-mono-num`}
                        />
                      </div>
                      <div>
                        <label htmlFor={`tech-grade-${tech.id}`} className={labelBase}>
                          Grade / %
                        </label>
                        <input
                          id={`tech-grade-${tech.id}`}
                          type="text"
                          value={tech.grade}
                          onChange={(e) => updateTechnical(tech.id, 'grade', e.target.value)}
                          placeholder="e.g. Grade A"
                          className={`${inputBase} font-mono-num`}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeSection === 'experience' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Work Experience</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Employment history, internships, or select Fresher.
                </p>
              </div>
              {!data.isFresher && (
                <button
                  type="button"
                  onClick={addExperience}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl active:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Role
                </button>
              )}
            </div>

            <label className="min-h-[48px] flex items-center gap-3 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer select-none">
              <input
                type="checkbox"
                checked={data.isFresher}
                onChange={(e) => updateField('isFresher', e.target.checked)}
                className="w-5 h-5 accent-blue-700 rounded shrink-0"
              />
              <span className="text-sm font-medium text-slate-800">
                Candidate is a Fresher (No prior work experience)
              </span>
            </label>

            {!data.isFresher && (
              <>
                {data.experience.length === 0 ? (
                  <div className="py-10 text-center border border-dashed border-slate-300 rounded-xl">
                    <p className="text-sm text-slate-600">No experience entries added.</p>
                    <button
                      type="button"
                      onClick={addExperience}
                      className="mt-3 min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-700 border border-blue-200 rounded-xl active:bg-blue-50 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Add Experience Entry
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                    {data.experience.map((exp, index) => (
                      <div key={exp.id} className="py-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-500 tabular-nums">
                            Role {String(index + 1).padStart(2, '0')}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeExperience(exp.id)}
                            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-red-700 active:bg-red-50 rounded-xl transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>Remove</span>
                          </button>
                        </div>

                        <div>
                          <label htmlFor={`exp-org-${exp.id}`} className={labelBase}>
                            Organization / Company
                          </label>
                          <input
                            id={`exp-org-${exp.id}`}
                            type="text"
                            value={exp.organization}
                            onChange={(e) =>
                              updateExperience(exp.id, 'organization', e.target.value)
                            }
                            placeholder="e.g. Kirloskar Systems"
                            className={inputBase}
                          />
                        </div>

                        <div>
                          <label htmlFor={`exp-role-${exp.id}`} className={labelBase}>
                            Designation / Role
                          </label>
                          <input
                            id={`exp-role-${exp.id}`}
                            type="text"
                            value={exp.role}
                            onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                            placeholder="e.g. Junior Engineer"
                            className={inputBase}
                          />
                        </div>

                        <div>
                          <label htmlFor={`exp-dur-${exp.id}`} className={labelBase}>
                            Duration
                          </label>
                          <input
                            id={`exp-dur-${exp.id}`}
                            type="text"
                            value={exp.duration}
                            onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                            placeholder="e.g. Jul 2022 – Present"
                            className={inputBase}
                          />
                        </div>

                        <div>
                          <label htmlFor={`exp-desc-${exp.id}`} className={labelBase}>
                            Responsibilities &amp; Achievements
                          </label>
                          <textarea
                            id={`exp-desc-${exp.id}`}
                            rows={2}
                            value={exp.description}
                            onChange={(e) =>
                              updateExperience(exp.id, 'description', e.target.value)
                            }
                            placeholder="Key duties and measurable results..."
                            className={textareaBase}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {activeSection === 'additional' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Skills, Hobbies &amp; Declaration
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Separate multiple skills or hobbies with commas.
              </p>
            </div>

            <div>
              <label htmlFor="field-skills" className={labelBase}>
                Core Skills
              </label>
              <textarea
                id="field-skills"
                rows={2}
                value={data.skills}
                onChange={(e) => updateField('skills', e.target.value)}
                placeholder="e.g. MS Office, Tally Prime, AutoCAD"
                className={textareaBase}
              />
            </div>

            <div>
              <label htmlFor="field-hobbies" className={labelBase}>
                Hobbies &amp; Interests
              </label>
              <input
                id="field-hobbies"
                type="text"
                value={data.hobbies}
                onChange={(e) => updateField('hobbies', e.target.value)}
                placeholder="e.g. Reading, Chess, Cycling"
                className={inputBase}
              />
            </div>

            <div>
              <label htmlFor="field-strengths" className={labelBase}>
                Key Strengths
              </label>
              <input
                id="field-strengths"
                type="text"
                value={data.strengths}
                onChange={(e) => updateField('strengths', e.target.value)}
                placeholder="e.g. Punctuality, Teamwork"
                className={inputBase}
              />
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-4">
              <div>
                <label htmlFor="field-declaration" className={labelBase}>
                  Declaration Statement
                </label>
                <textarea
                  id="field-declaration"
                  rows={2}
                  value={data.declaration}
                  onChange={(e) => updateField('declaration', e.target.value)}
                  className={textareaBase}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="field-place" className={labelBase}>
                    Place
                  </label>
                  <input
                    id="field-place"
                    type="text"
                    value={data.place}
                    onChange={(e) => updateField('place', e.target.value)}
                    placeholder="e.g. Pune"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="field-dec-date" className={labelBase}>
                    Date
                  </label>
                  <input
                    id="field-dec-date"
                    type="date"
                    value={data.declarationDate}
                    onChange={(e) => updateField('declarationDate', e.target.value)}
                    className={`${inputBase} font-mono-num`}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Thumb-Zone Section Stepper Footer */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={isFirstSection}
            onClick={() => {
              if (!isFirstSection) {
                onSectionChange(SECTIONS[currentIdx - 1].id);
                window.scrollTo({top: 0, behavior: 'smooth'});
              }
            }}
            className="min-h-[44px] inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl active:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {currentIdx + 1} / {SECTIONS.length}
          </span>

          {isLastSection && onJumpToPreview ? (
            <button
              type="button"
              onClick={onJumpToPreview}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl active:bg-blue-800 transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              Preview
            </button>
          ) : (
            <button
              type="button"
              disabled={isLastSection}
              onClick={() => {
                if (!isLastSection) {
                  onSectionChange(SECTIONS[currentIdx + 1].id);
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }
              }}
              className="min-h-[44px] inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-xl active:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
