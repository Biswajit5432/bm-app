import React from 'react';
import {BioData} from '../../types/biodata';
import {formatDisplayDate} from '../../utils/formatters';

interface TemplateProps {
  data: BioData;
}

export const AcademicTechnicalTemplate: React.FC<TemplateProps> = ({data}) => {
  const filledEducation = data.education.filter(
    (e) => e.examPassed || e.year || e.board || e.percentage
  );
  const filledTechnical = data.technical.filter(
    (t) => t.qualification || t.institute || t.year || t.grade
  );
  const filledExperience = data.experience.filter(
    (x) => x.organization || x.role || x.duration || x.description
  );

  return (
    <div
      className="a4-sheet font-sans-doc flex flex-col justify-between"
      style={{backgroundColor: '#ffffff', color: '#0f172a'}}
    >
      <div>
        {/* Deep Sapphire Cobalt Gradient Masthead */}
        <header
          className="px-9 py-7 flex items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 55%, #1d4ed8 100%)',
            borderBottom: '4px solid #60a5fa',
            color: '#ffffff',
          }}
        >
          <div className="flex-1 min-w-0">
            <div
              className="text-[10.5px] font-bold uppercase tracking-[0.2em] mb-1"
              style={{color: '#93c5fd'}}
            >
              Technical &amp; Academic Bio-Data
            </div>
            <h1 className="text-[28px] font-bold tracking-tight leading-tight" style={{color: '#ffffff'}}>
              {data.name || 'Candidate Name'}
            </h1>
            {data.headline && (
              <div className="text-[13.5px] font-medium mt-0.5" style={{color: '#dbeafe'}}>
                {data.headline}
              </div>
            )}

            <div
              className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px]"
              style={{color: '#e0f2fe'}}
            >
              {data.contactNumber && (
                <span className="font-mono-num tabular-nums">{data.contactNumber}</span>
              )}
              {data.email && <span>{data.email}</span>}
              {data.address && <span>{data.address}</span>}
            </div>
          </div>

          {data.photoUrl && (
            <div
              className="w-[88px] h-[108px] rounded-lg shrink-0 overflow-hidden"
              style={{border: '2px solid #93c5fd', backgroundColor: '#172554'}}
            >
              <img
                src={data.photoUrl}
                alt={data.name || 'Candidate portrait'}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </header>

        <div className="px-9 py-6 space-y-5">
          {/* Career Summary */}
          {data.objective.trim() && (
            <section>
              <h2
                className="text-[11px] font-bold uppercase tracking-[0.14em] mb-1.5"
                style={{color: '#1e3a8a'}}
              >
                01. Career Objective
              </h2>
              <p className="text-[12px] leading-relaxed" style={{color: '#334155'}}>
                {data.objective}
              </p>
            </section>
          )}

          {/* Sky-Tinted Modular Personal & Family Grid */}
          <section>
            <h2
              className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5"
              style={{color: '#1e3a8a', borderBottom: '1.5px solid #bfdbfe'}}
            >
              02. Personal &amp; Family Particulars
            </h2>
            <div className="grid grid-cols-3 gap-2.5 text-[11.5px]">
              {data.fatherName && (
                <div
                  className="px-3 py-2 rounded-md"
                  style={{backgroundColor: '#eff6ff', border: '1px solid #dbeafe'}}
                >
                  <div className="text-[9.5px] uppercase tracking-wider font-semibold" style={{color: '#1d4ed8'}}>
                    Father&apos;s Name
                  </div>
                  <div className="font-semibold mt-0.5" style={{color: '#0f172a'}}>
                    {data.fatherName}
                  </div>
                </div>
              )}
              {data.motherName && (
                <div
                  className="px-3 py-2 rounded-md"
                  style={{backgroundColor: '#eff6ff', border: '1px solid #dbeafe'}}
                >
                  <div className="text-[9.5px] uppercase tracking-wider font-semibold" style={{color: '#1d4ed8'}}>
                    Mother&apos;s Name
                  </div>
                  <div className="font-semibold mt-0.5" style={{color: '#0f172a'}}>
                    {data.motherName}
                  </div>
                </div>
              )}
              {data.dob && (
                <div
                  className="px-3 py-2 rounded-md"
                  style={{backgroundColor: '#eff6ff', border: '1px solid #dbeafe'}}
                >
                  <div className="text-[9.5px] uppercase tracking-wider font-semibold" style={{color: '#1d4ed8'}}>
                    Date of Birth
                  </div>
                  <div className="font-semibold font-mono-num tabular-nums mt-0.5" style={{color: '#0f172a'}}>
                    {formatDisplayDate(data.dob)}
                  </div>
                </div>
              )}
              {data.gender && (
                <div
                  className="px-3 py-2 rounded-md"
                  style={{backgroundColor: '#f8fafc', border: '1px solid #e2e8f0'}}
                >
                  <div className="text-[9.5px] uppercase tracking-wider font-semibold" style={{color: '#475569'}}>
                    Gender
                  </div>
                  <div className="font-semibold mt-0.5" style={{color: '#0f172a'}}>
                    {data.gender}
                  </div>
                </div>
              )}
              {data.maritalStatus && (
                <div
                  className="px-3 py-2 rounded-md"
                  style={{backgroundColor: '#f8fafc', border: '1px solid #e2e8f0'}}
                >
                  <div className="text-[9.5px] uppercase tracking-wider font-semibold" style={{color: '#475569'}}>
                    Marital Status
                  </div>
                  <div className="font-semibold mt-0.5" style={{color: '#0f172a'}}>
                    {data.maritalStatus}
                  </div>
                </div>
              )}
              {data.nationality && (
                <div
                  className="px-3 py-2 rounded-md"
                  style={{backgroundColor: '#f8fafc', border: '1px solid #e2e8f0'}}
                >
                  <div className="text-[9.5px] uppercase tracking-wider font-semibold" style={{color: '#475569'}}>
                    Nationality
                  </div>
                  <div className="font-semibold mt-0.5" style={{color: '#0f172a'}}>
                    {data.nationality}
                  </div>
                </div>
              )}
              {data.languages && (
                <div
                  className="col-span-3 px-3 py-2 rounded-md flex items-center gap-2"
                  style={{backgroundColor: '#eff6ff', border: '1px solid #dbeafe'}}
                >
                  <span className="text-[10px] uppercase tracking-wider font-bold shrink-0" style={{color: '#1d4ed8'}}>
                    Languages:
                  </span>
                  <span className="font-medium" style={{color: '#0f172a'}}>
                    {data.languages}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Educational Qualifications */}
          {filledEducation.length > 0 && (
            <section>
              <h2
                className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5"
                style={{color: '#1e3a8a', borderBottom: '1.5px solid #bfdbfe'}}
              >
                03. Educational Qualifications
              </h2>
              <table className="w-full border-collapse text-[11.5px]">
                <thead>
                  <tr style={{backgroundColor: '#dbeafe', borderBottom: '1px solid #93c5fd'}}>
                    <th className="text-left font-bold px-2.5 py-1.5" style={{color: '#1e3a8a'}}>
                      Exam Passed
                    </th>
                    <th className="text-left font-bold px-2.5 py-1.5 w-[70px]" style={{color: '#1e3a8a'}}>
                      Year
                    </th>
                    <th className="text-left font-bold px-2.5 py-1.5" style={{color: '#1e3a8a'}}>
                      Board / University
                    </th>
                    <th
                      className="text-right font-bold px-2.5 py-1.5 w-[104px]"
                      style={{color: '#1e3a8a'}}
                    >
                      Percentage / CGPA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filledEducation.map((edu) => (
                    <tr key={edu.id} style={{borderBottom: '1px solid #e2e8f0'}}>
                      <td className="px-2.5 py-1.5 font-semibold" style={{color: '#0f172a'}}>
                        {edu.examPassed || '—'}
                      </td>
                      <td className="px-2.5 py-1.5 font-mono-num tabular-nums" style={{color: '#334155'}}>
                        {edu.year || '—'}
                      </td>
                      <td className="px-2.5 py-1.5" style={{color: '#334155'}}>
                        {edu.board || '—'}
                      </td>
                      <td
                        className="px-2.5 py-1.5 text-right font-mono-num tabular-nums font-bold"
                        style={{color: '#1d4ed8'}}
                      >
                        {edu.percentage || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* Technical Qualifications */}
          {filledTechnical.length > 0 && (
            <section>
              <h2
                className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5"
                style={{color: '#1e3a8a', borderBottom: '1.5px solid #bfdbfe'}}
              >
                04. Technical Qualifications &amp; Certifications
              </h2>
              <table className="w-full border-collapse text-[11.5px]">
                <thead>
                  <tr style={{backgroundColor: '#dbeafe', borderBottom: '1px solid #93c5fd'}}>
                    <th className="text-left font-bold px-2.5 py-1.5" style={{color: '#1e3a8a'}}>
                      Qualification / Course
                    </th>
                    <th className="text-left font-bold px-2.5 py-1.5" style={{color: '#1e3a8a'}}>
                      Institute / Authority
                    </th>
                    <th className="text-left font-bold px-2.5 py-1.5 w-[70px]" style={{color: '#1e3a8a'}}>
                      Year
                    </th>
                    <th
                      className="text-right font-bold px-2.5 py-1.5 w-[104px]"
                      style={{color: '#1e3a8a'}}
                    >
                      Grade / Score
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filledTechnical.map((tech) => (
                    <tr key={tech.id} style={{borderBottom: '1px solid #e2e8f0'}}>
                      <td className="px-2.5 py-1.5 font-semibold" style={{color: '#0f172a'}}>
                        {tech.qualification || '—'}
                      </td>
                      <td className="px-2.5 py-1.5" style={{color: '#334155'}}>
                        {tech.institute || '—'}
                      </td>
                      <td className="px-2.5 py-1.5 font-mono-num tabular-nums" style={{color: '#334155'}}>
                        {tech.year || '—'}
                      </td>
                      <td
                        className="px-2.5 py-1.5 text-right font-mono-num tabular-nums font-bold"
                        style={{color: '#1d4ed8'}}
                      >
                        {tech.grade || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* Work Experience */}
          {(data.isFresher || filledExperience.length > 0) && (
            <section>
              <h2
                className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5"
                style={{color: '#1e3a8a', borderBottom: '1.5px solid #bfdbfe'}}
              >
                05. Experience
              </h2>
              {data.isFresher ? (
                <p className="text-[12px] font-medium" style={{color: '#334155'}}>
                  Fresher — Ready to join immediately and contribute to engineering operations.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {filledExperience.map((exp) => (
                    <div key={exp.id} className="text-[12px]">
                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <span className="font-bold" style={{color: '#1e3a8a'}}>
                            {exp.role || 'Role'}
                          </span>
                          {exp.organization && (
                            <span className="font-medium" style={{color: '#334155'}}>
                              {' '}
                              · {exp.organization}
                            </span>
                          )}
                        </div>
                        {exp.duration && (
                          <span
                            className="text-[11px] font-mono-num tabular-nums shrink-0 font-semibold"
                            style={{color: '#2563eb'}}
                          >
                            {exp.duration}
                          </span>
                        )}
                      </div>
                      {exp.description && (
                        <p className="mt-0.5 text-[11.5px] leading-snug" style={{color: '#334155'}}>
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Skills & Hobbies 2-column summary */}
          {(data.skills.trim() || data.hobbies.trim() || data.strengths.trim()) && (
            <section className="grid grid-cols-2 gap-6 pt-1">
              {data.skills.trim() && (
                <div>
                  <h2
                    className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-1.5"
                    style={{color: '#1e3a8a', borderBottom: '1.5px solid #bfdbfe'}}
                  >
                    Technical &amp; Core Skills
                  </h2>
                  <p className="text-[11.5px] leading-relaxed" style={{color: '#334155'}}>
                    {data.skills}
                  </p>
                </div>
              )}
              {(data.hobbies.trim() || data.strengths.trim()) && (
                <div>
                  <h2
                    className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-1.5"
                    style={{color: '#1e3a8a', borderBottom: '1.5px solid #bfdbfe'}}
                  >
                    Hobbies &amp; Strengths
                  </h2>
                  <div className="space-y-1 text-[11.5px]" style={{color: '#334155'}}>
                    {data.hobbies.trim() && (
                      <div>
                        <span className="font-semibold" style={{color: '#1e3a8a'}}>
                          Hobbies:{' '}
                        </span>
                        {data.hobbies}
                      </div>
                    )}
                    {data.strengths.trim() && (
                      <div>
                        <span className="font-semibold" style={{color: '#1e3a8a'}}>
                          Strengths:{' '}
                        </span>
                        {data.strengths}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Footer Declaration */}
      <footer
        className="px-9 py-5 mt-4"
        style={{backgroundColor: '#eff6ff', borderTop: '2px solid #1e3a8a'}}
      >
        {data.declaration.trim() && (
          <p className="text-[11px] leading-relaxed mb-3" style={{color: '#334155'}}>
            <span className="font-bold" style={{color: '#1e3a8a'}}>
              Declaration:{' '}
            </span>
            {data.declaration}
          </p>
        )}
        <div className="flex items-center justify-between text-[11.5px]">
          <div className="tabular-nums" style={{color: '#1e293b'}}>
            <span className="font-semibold" style={{color: '#1e3a8a'}}>
              Place:
            </span>{' '}
            {data.place || '________'}
            <span className="mx-2">·</span>
            <span className="font-semibold" style={{color: '#1e3a8a'}}>
              Date:
            </span>{' '}
            {formatDisplayDate(data.declarationDate) || '________'}
          </div>
          <div className="font-bold" style={{color: '#1e3a8a'}}>
            {data.name || 'Authorized Signature'}
          </div>
        </div>
      </footer>
    </div>
  );
};
