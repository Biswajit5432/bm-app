import React from 'react';
import {BioData} from '../../types/biodata';
import {formatDisplayDate, splitCommaList} from '../../utils/formatters';

interface TemplateProps {
  data: BioData;
}

export const ModernExecutiveTemplate: React.FC<TemplateProps> = ({data}) => {
  const filledEducation = data.education.filter(
    (e) => e.examPassed || e.year || e.board || e.percentage
  );
  const filledTechnical = data.technical.filter(
    (t) => t.qualification || t.institute || t.year || t.grade
  );
  const filledExperience = data.experience.filter(
    (x) => x.organization || x.role || x.duration || x.description
  );

  const skillItems = splitCommaList(data.skills);
  const hobbyItems = splitCommaList(data.hobbies);
  const languageItems = splitCommaList(data.languages);

  return (
    <div
      className="a4-sheet font-sans-doc flex items-stretch overflow-hidden"
      style={{backgroundColor: '#ffffff', color: '#0f172a'}}
    >
      {/* Left Deep Teal Gradient Sidebar */}
      <aside
        className="w-[254px] shrink-0 p-7 flex flex-col justify-between"
        style={{
          background: 'linear-gradient(175deg, #115e59 0%, #134e4a 55%, #0f2f2d 100%)',
          color: '#f0fdfa',
        }}
      >
        <div className="space-y-6">
          {/* Portrait */}
          {data.photoUrl && (
            <div className="flex justify-center pb-1">
              <div
                className="w-[118px] h-[138px] rounded-xl overflow-hidden"
                style={{border: '2.5px solid #5eead4', backgroundColor: '#0f3f3c'}}
              >
                <img
                  src={data.photoUrl}
                  alt={data.name || 'Candidate portrait'}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          )}

          {/* Contact */}
          <div>
            <h2
              className="text-[10.5px] font-bold uppercase tracking-[0.16em] pb-1.5 mb-3"
              style={{color: '#5eead4', borderBottom: '1px solid #0f766e'}}
            >
              Contact
            </h2>
            <div className="space-y-2.5 text-[11.5px] leading-snug" style={{color: '#f0fdfa'}}>
              {data.contactNumber && (
                <div>
                  <div className="text-[10px] uppercase tracking-wider" style={{color: '#99f6e4'}}>
                    Phone
                  </div>
                  <div className="font-mono-num tabular-nums mt-0.5">{data.contactNumber}</div>
                </div>
              )}
              {data.email && (
                <div>
                  <div className="text-[10px] uppercase tracking-wider" style={{color: '#99f6e4'}}>
                    Email
                  </div>
                  <div className="break-all mt-0.5">{data.email}</div>
                </div>
              )}
              {data.address && (
                <div>
                  <div className="text-[10px] uppercase tracking-wider" style={{color: '#99f6e4'}}>
                    Address
                  </div>
                  <div className="mt-0.5">{data.address}</div>
                </div>
              )}
            </div>
          </div>

          {/* Personal & Family Particulars */}
          <div>
            <h2
              className="text-[10.5px] font-bold uppercase tracking-[0.16em] pb-1.5 mb-3"
              style={{color: '#5eead4', borderBottom: '1px solid #0f766e'}}
            >
              Personal Profile
            </h2>
            <dl className="space-y-2 text-[11.5px]" style={{color: '#f0fdfa'}}>
              {data.fatherName && (
                <div>
                  <dt className="text-[10px]" style={{color: '#99f6e4'}}>
                    Father&apos;s Name
                  </dt>
                  <dd className="font-medium">{data.fatherName}</dd>
                </div>
              )}
              {data.motherName && (
                <div>
                  <dt className="text-[10px]" style={{color: '#99f6e4'}}>
                    Mother&apos;s Name
                  </dt>
                  <dd className="font-medium">{data.motherName}</dd>
                </div>
              )}
              {data.dob && (
                <div>
                  <dt className="text-[10px]" style={{color: '#99f6e4'}}>
                    Date of Birth
                  </dt>
                  <dd className="font-mono-num tabular-nums">{formatDisplayDate(data.dob)}</dd>
                </div>
              )}
              {(data.gender || data.maritalStatus) && (
                <div>
                  <dt className="text-[10px]" style={{color: '#99f6e4'}}>
                    Gender / Status
                  </dt>
                  <dd>{[data.gender, data.maritalStatus].filter(Boolean).join(' · ')}</dd>
                </div>
              )}
              {data.nationality && (
                <div>
                  <dt className="text-[10px]" style={{color: '#99f6e4'}}>
                    Nationality
                  </dt>
                  <dd>{data.nationality}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Skills */}
          {skillItems.length > 0 && (
            <div>
              <h2
                className="text-[10.5px] font-bold uppercase tracking-[0.16em] pb-1.5 mb-2.5"
                style={{color: '#5eead4', borderBottom: '1px solid #0f766e'}}
              >
                Core Skills
              </h2>
              <ul className="space-y-1 text-[11.5px]" style={{color: '#f0fdfa'}}>
                {skillItems.map((skill, idx) => (
                  <li key={idx} className="leading-snug">
                    • {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Languages */}
          {languageItems.length > 0 && (
            <div>
              <h2
                className="text-[10.5px] font-bold uppercase tracking-[0.16em] pb-1.5 mb-2"
                style={{color: '#5eead4', borderBottom: '1px solid #0f766e'}}
              >
                Languages
              </h2>
              <p className="text-[11.5px] leading-relaxed" style={{color: '#f0fdfa'}}>
                {languageItems.join(' · ')}
              </p>
            </div>
          )}

          {/* Hobbies */}
          {hobbyItems.length > 0 && (
            <div>
              <h2
                className="text-[10.5px] font-bold uppercase tracking-[0.16em] pb-1.5 mb-2"
                style={{color: '#5eead4', borderBottom: '1px solid #0f766e'}}
              >
                Hobbies
              </h2>
              <p className="text-[11.5px] leading-relaxed" style={{color: '#f0fdfa'}}>
                {hobbyItems.join(' · ')}
              </p>
            </div>
          )}
        </div>

        <div className="pt-4 text-[10px]" style={{color: '#99f6e4', borderTop: '1px solid #0f766e'}}>
          Executive Bio-Data
        </div>
      </aside>

      {/* Right Main Column */}
      <main className="flex-1 p-8 flex flex-col justify-between" style={{backgroundColor: '#ffffff'}}>
        <div className="space-y-5">
          {/* Header */}
          <div className="pb-4" style={{borderBottom: '3px solid #0d9488'}}>
            <h1 className="text-[28px] font-bold tracking-tight leading-tight" style={{color: '#134e4a'}}>
              {data.name || 'Candidate Name'}
            </h1>
            {data.headline && (
              <p className="text-[13.5px] font-semibold mt-1" style={{color: '#0f766e'}}>
                {data.headline}
              </p>
            )}
          </div>

          {/* Objective */}
          {data.objective.trim() && (
            <div className="p-3.5 rounded-lg" style={{backgroundColor: '#f0fdfa'}}>
              <h2
                className="text-[11px] font-bold uppercase tracking-[0.14em] mb-1.5"
                style={{color: '#0f766e'}}
              >
                Profile &amp; Objective
              </h2>
              <p className="text-[12px] leading-relaxed" style={{color: '#1e293b'}}>
                {data.objective}
              </p>
            </div>
          )}

          {/* Work Experience */}
          {(data.isFresher || filledExperience.length > 0) && (
            <div>
              <h2
                className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5"
                style={{color: '#0f766e', borderBottom: '1.5px solid #99f6e4'}}
              >
                Experience
              </h2>
              {data.isFresher ? (
                <p className="text-[12px] font-medium" style={{color: '#334155'}}>
                  Fresher — Seeking an entry-level opportunity to apply academic and technical skills.
                </p>
              ) : (
                <div className="space-y-3">
                  {filledExperience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="text-[12.5px] font-bold" style={{color: '#134e4a'}}>
                          {exp.role || 'Designation'}
                        </div>
                        {exp.duration && (
                          <div
                            className="text-[11px] font-mono-num tabular-nums shrink-0 font-semibold"
                            style={{color: '#0d9488'}}
                          >
                            {exp.duration}
                          </div>
                        )}
                      </div>
                      {exp.organization && (
                        <div className="text-[11.5px] font-semibold" style={{color: '#475569'}}>
                          {exp.organization}
                        </div>
                      )}
                      {exp.description && (
                        <p className="mt-1 text-[11.5px] leading-relaxed" style={{color: '#334155'}}>
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Education Qualification */}
          {filledEducation.length > 0 && (
            <div>
              <h2
                className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5"
                style={{color: '#0f766e', borderBottom: '1.5px solid #99f6e4'}}
              >
                Education Qualification
              </h2>
              <table className="w-full border-collapse text-[11.5px]">
                <thead>
                  <tr style={{backgroundColor: '#f0fdfa', borderBottom: '1px solid #5eead4', color: '#115e59'}}>
                    <th className="text-left font-bold py-1.5 px-2">Exam Passed</th>
                    <th className="text-left font-bold py-1.5 px-2 w-[56px]">Year</th>
                    <th className="text-left font-bold py-1.5 px-2">Board / University</th>
                    <th className="text-right font-bold py-1.5 px-2 w-[82px]">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {filledEducation.map((edu) => (
                    <tr key={edu.id} style={{borderBottom: '1px solid #e2e8f0'}}>
                      <td className="py-1.5 px-2 font-semibold" style={{color: '#0f172a'}}>
                        {edu.examPassed || '—'}
                      </td>
                      <td className="py-1.5 px-2 font-mono-num tabular-nums" style={{color: '#334155'}}>
                        {edu.year || '—'}
                      </td>
                      <td className="py-1.5 px-2" style={{color: '#334155'}}>
                        {edu.board || '—'}
                      </td>
                      <td
                        className="py-1.5 px-2 text-right font-mono-num tabular-nums font-bold"
                        style={{color: '#0f766e'}}
                      >
                        {edu.percentage || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Technical Qualification */}
          {filledTechnical.length > 0 && (
            <div>
              <h2
                className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5"
                style={{color: '#0f766e', borderBottom: '1.5px solid #99f6e4'}}
              >
                Technical Qualification
              </h2>
              <table className="w-full border-collapse text-[11.5px]">
                <thead>
                  <tr style={{backgroundColor: '#f0fdfa', borderBottom: '1px solid #5eead4', color: '#115e59'}}>
                    <th className="text-left font-bold py-1.5 px-2">Course / Certification</th>
                    <th className="text-left font-bold py-1.5 px-2">Institute</th>
                    <th className="text-left font-bold py-1.5 px-2 w-[54px]">Year</th>
                    <th className="text-right font-bold py-1.5 px-2 w-[82px]">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {filledTechnical.map((tech) => (
                    <tr key={tech.id} style={{borderBottom: '1px solid #e2e8f0'}}>
                      <td className="py-1.5 px-2 font-semibold" style={{color: '#0f172a'}}>
                        {tech.qualification || '—'}
                      </td>
                      <td className="py-1.5 px-2" style={{color: '#334155'}}>
                        {tech.institute || '—'}
                      </td>
                      <td className="py-1.5 px-2 font-mono-num tabular-nums" style={{color: '#334155'}}>
                        {tech.year || '—'}
                      </td>
                      <td
                        className="py-1.5 px-2 text-right font-mono-num tabular-nums font-bold"
                        style={{color: '#0f766e'}}
                      >
                        {tech.grade || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Key Strengths */}
          {data.strengths.trim() && (
            <div>
              <h2
                className="text-[11px] font-bold uppercase tracking-[0.14em] pb-1 mb-1.5"
                style={{color: '#0f766e', borderBottom: '1.5px solid #99f6e4'}}
              >
                Key Strengths
              </h2>
              <p className="text-[12px]" style={{color: '#334155'}}>
                {data.strengths}
              </p>
            </div>
          )}
        </div>

        {/* Footer Declaration */}
        <div className="pt-4 mt-6" style={{borderTop: '1.5px solid #99f6e4'}}>
          {data.declaration.trim() && (
            <p className="text-[11px] leading-relaxed mb-4" style={{color: '#475569'}}>
              <span className="font-semibold" style={{color: '#134e4a'}}>
                Declaration:{' '}
              </span>
              {data.declaration}
            </p>
          )}
          <div className="flex items-end justify-between text-[11.5px]">
            <div style={{color: '#334155'}}>
              <span>{data.place || 'Place'}</span>
              {data.declarationDate ? ` · ${formatDisplayDate(data.declarationDate)}` : ''}
            </div>
            <div className="text-right">
              <div className="font-bold" style={{color: '#134e4a'}}>
                {data.name || 'Signature'}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
