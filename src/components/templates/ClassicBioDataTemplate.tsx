import React from 'react';
import {BioData} from '../../types/biodata';
import {formatDisplayDate} from '../../utils/formatters';

interface TemplateProps {
  data: BioData;
}

export const ClassicBioDataTemplate: React.FC<TemplateProps> = ({data}) => {
  const filledEducation = data.education.filter(
    (e) => e.examPassed || e.year || e.board || e.percentage
  );
  const filledTechnical = data.technical.filter(
    (t) => t.qualification || t.institute || t.year || t.grade
  );
  const filledExperience = data.experience.filter(
    (x) => x.organization || x.role || x.duration || x.description
  );

  const personalRows = [
    {label: 'Full Name', value: data.name},
    {label: "Father's Name", value: data.fatherName},
    {label: "Mother's Name", value: data.motherName},
    {label: 'Date of Birth', value: formatDisplayDate(data.dob)},
    {label: 'Gender', value: data.gender},
    {label: 'Marital Status', value: data.maritalStatus},
    {label: 'Nationality', value: data.nationality},
    {label: 'Languages Known', value: data.languages},
    {label: 'Contact Number', value: data.contactNumber},
    {label: 'Email Address', value: data.email},
    {label: 'Residential Address', value: data.address},
  ].filter((row) => row.value && row.value.trim().length > 0);

  return (
    <div
      className="a4-sheet font-serif-doc p-[28px]"
      style={{color: '#1c1917', backgroundColor: '#fffdf9'}}
    >
      <div
        className="min-h-[1067px] p-[6px] flex flex-col"
        style={{border: '2.5px solid #7f1d1d', backgroundColor: '#ffffff'}}
      >
        <div
          className="flex-1 p-[22px] flex flex-col justify-between"
          style={{border: '1px solid #d97706'}}
        >
          <div>
            {/* Royal Maroon & Warm Cream Header */}
            <div
              className="flex items-start justify-between gap-6 px-4 py-3.5 mb-5 rounded"
              style={{
                backgroundColor: '#fffbeb',
                borderBottom: '2px solid #7f1d1d',
                borderTop: '1px solid #fde68a',
              }}
            >
              <div className="flex-1">
                <div
                  className="text-[10.5px] font-sans-doc font-bold tracking-[0.22em] uppercase mb-1"
                  style={{color: '#b45309'}}
                >
                  Curriculum Vitae &amp; Particulars
                </div>
                <h1
                  className="font-serif-heading text-[27px] font-bold tracking-tight leading-tight"
                  style={{color: '#7f1d1d'}}
                >
                  BIO-DATA
                </h1>
                {data.name && (
                  <div className="mt-1.5 text-[15px] font-semibold" style={{color: '#1c1917'}}>
                    {data.name}
                    {data.headline ? (
                      <span style={{color: '#9a3412'}}> — {data.headline}</span>
                    ) : null}
                  </div>
                )}
              </div>

              {data.photoUrl && (
                <div
                  className="w-[90px] h-[110px] shrink-0 overflow-hidden rounded-sm"
                  style={{border: '2px solid #7f1d1d', backgroundColor: '#ffffff'}}
                >
                  <img
                    src={data.photoUrl}
                    alt={data.name || 'Candidate portrait'}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>

            {/* Career Objective */}
            {data.objective.trim() && (
              <div className="mb-4">
                <h2
                  className="font-sans-doc text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1 mb-2 rounded-xs"
                  style={{backgroundColor: '#7f1d1d', color: '#ffffff'}}
                >
                  Career Objective
                </h2>
                <p className="text-[12.5px] leading-relaxed px-1" style={{color: '#292524'}}>
                  {data.objective}
                </p>
              </div>
            )}

            {/* Personal & Family Particulars */}
            {personalRows.length > 0 && (
              <div className="mb-4">
                <h2
                  className="font-sans-doc text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1 mb-2 rounded-xs"
                  style={{backgroundColor: '#7f1d1d', color: '#ffffff'}}
                >
                  Personal Details
                </h2>
                <table className="w-full border-collapse text-[12.5px]">
                  <tbody>
                    {personalRows.map((row, idx) => (
                      <tr
                        key={row.label}
                        style={{
                          borderBottom: '1px solid #f5e8d3',
                          backgroundColor: idx % 2 === 0 ? '#ffffff' : '#fffdf7',
                        }}
                      >
                        <td
                          className="py-1.5 px-2 font-semibold w-[190px] align-top"
                          style={{color: '#78350f'}}
                        >
                          {row.label}
                        </td>
                        <td className="py-1.5 pr-2 w-[14px] align-top" style={{color: '#b45309'}}>
                          :
                        </td>
                        <td className="py-1.5 pr-2 align-top tabular-nums" style={{color: '#1c1917'}}>
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Education Qualification */}
            {filledEducation.length > 0 && (
              <div className="mb-4">
                <h2
                  className="font-sans-doc text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1 mb-2 rounded-xs"
                  style={{backgroundColor: '#7f1d1d', color: '#ffffff'}}
                >
                  Educational Qualification
                </h2>
                <table
                  className="w-full border-collapse text-[12px]"
                  style={{border: '1px solid #e7d3b5'}}
                >
                  <thead>
                    <tr style={{backgroundColor: '#fef3c7', borderBottom: '1px solid #d97706'}}>
                      <th
                        className="text-left font-sans-doc font-bold px-2.5 py-1.5"
                        style={{borderRight: '1px solid #e7d3b5', color: '#7f1d1d'}}
                      >
                        Exam Passed
                      </th>
                      <th
                        className="text-left font-sans-doc font-bold px-2.5 py-1.5 w-[74px]"
                        style={{borderRight: '1px solid #e7d3b5', color: '#7f1d1d'}}
                      >
                        Year
                      </th>
                      <th
                        className="text-left font-sans-doc font-bold px-2.5 py-1.5"
                        style={{borderRight: '1px solid #e7d3b5', color: '#7f1d1d'}}
                      >
                        Board / University
                      </th>
                      <th
                        className="text-right font-sans-doc font-bold px-2.5 py-1.5 w-[104px]"
                        style={{color: '#7f1d1d'}}
                      >
                        Percentage
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filledEducation.map((edu) => (
                      <tr key={edu.id} style={{borderBottom: '1px solid #f3e8d6'}}>
                        <td
                          className="px-2.5 py-1.5 font-semibold"
                          style={{borderRight: '1px solid #f3e8d6', color: '#1c1917'}}
                        >
                          {edu.examPassed || '—'}
                        </td>
                        <td
                          className="px-2.5 py-1.5 font-mono-num tabular-nums"
                          style={{borderRight: '1px solid #f3e8d6'}}
                        >
                          {edu.year || '—'}
                        </td>
                        <td className="px-2.5 py-1.5" style={{borderRight: '1px solid #f3e8d6'}}>
                          {edu.board || '—'}
                        </td>
                        <td
                          className="px-2.5 py-1.5 text-right font-mono-num tabular-nums font-bold"
                          style={{color: '#7f1d1d'}}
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
              <div className="mb-4">
                <h2
                  className="font-sans-doc text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1 mb-2 rounded-xs"
                  style={{backgroundColor: '#7f1d1d', color: '#ffffff'}}
                >
                  Technical Qualification
                </h2>
                <table
                  className="w-full border-collapse text-[12px]"
                  style={{border: '1px solid #e7d3b5'}}
                >
                  <thead>
                    <tr style={{backgroundColor: '#fef3c7', borderBottom: '1px solid #d97706'}}>
                      <th
                        className="text-left font-sans-doc font-bold px-2.5 py-1.5"
                        style={{borderRight: '1px solid #e7d3b5', color: '#7f1d1d'}}
                      >
                        Course / Certification
                      </th>
                      <th
                        className="text-left font-sans-doc font-bold px-2.5 py-1.5"
                        style={{borderRight: '1px solid #e7d3b5', color: '#7f1d1d'}}
                      >
                        Institute / Authority
                      </th>
                      <th
                        className="text-left font-sans-doc font-bold px-2.5 py-1.5 w-[66px]"
                        style={{borderRight: '1px solid #e7d3b5', color: '#7f1d1d'}}
                      >
                        Year
                      </th>
                      <th
                        className="text-right font-sans-doc font-bold px-2.5 py-1.5 w-[104px]"
                        style={{color: '#7f1d1d'}}
                      >
                        Grade / %
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filledTechnical.map((tech) => (
                      <tr key={tech.id} style={{borderBottom: '1px solid #f3e8d6'}}>
                        <td
                          className="px-2.5 py-1.5 font-semibold"
                          style={{borderRight: '1px solid #f3e8d6', color: '#1c1917'}}
                        >
                          {tech.qualification || '—'}
                        </td>
                        <td className="px-2.5 py-1.5" style={{borderRight: '1px solid #f3e8d6'}}>
                          {tech.institute || '—'}
                        </td>
                        <td
                          className="px-2.5 py-1.5 font-mono-num tabular-nums"
                          style={{borderRight: '1px solid #f3e8d6'}}
                        >
                          {tech.year || '—'}
                        </td>
                        <td
                          className="px-2.5 py-1.5 text-right font-mono-num tabular-nums font-semibold"
                          style={{color: '#9a3412'}}
                        >
                          {tech.grade || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Work Experience */}
            {(data.isFresher || filledExperience.length > 0) && (
              <div className="mb-4">
                <h2
                  className="font-sans-doc text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1 mb-2 rounded-xs"
                  style={{backgroundColor: '#7f1d1d', color: '#ffffff'}}
                >
                  Work Experience
                </h2>
                {data.isFresher ? (
                  <p className="text-[12.5px] font-medium px-1" style={{color: '#292524'}}>
                    Fresher — Ready to contribute with strong academic and technical training.
                  </p>
                ) : (
                  <div className="space-y-2.5 px-1">
                    {filledExperience.map((exp) => (
                      <div key={exp.id} className="text-[12.5px]">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="font-bold" style={{color: '#7f1d1d'}}>
                            {exp.role || 'Role'}
                            {exp.organization ? (
                              <span style={{color: '#1c1917'}}> — {exp.organization}</span>
                            ) : null}
                          </span>
                          {exp.duration && (
                            <span
                              className="text-[11.5px] font-sans-doc tabular-nums shrink-0 font-semibold"
                              style={{color: '#b45309'}}
                            >
                              {exp.duration}
                            </span>
                          )}
                        </div>
                        {exp.description && (
                          <p className="mt-0.5 text-[12px] leading-snug" style={{color: '#44403c'}}>
                            {exp.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Skills, Hobbies & Strengths */}
            {(data.skills.trim() || data.hobbies.trim() || data.strengths.trim()) && (
              <div className="mb-4">
                <h2
                  className="font-sans-doc text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1 mb-2 rounded-xs"
                  style={{backgroundColor: '#7f1d1d', color: '#ffffff'}}
                >
                  Skills &amp; Personal Interests
                </h2>
                <table className="w-full border-collapse text-[12.5px]">
                  <tbody>
                    {data.skills.trim() && (
                      <tr style={{borderBottom: '1px solid #f5e8d3'}}>
                        <td
                          className="py-1.5 px-2 font-semibold w-[190px] align-top"
                          style={{color: '#78350f'}}
                        >
                          Core Skills
                        </td>
                        <td className="py-1.5 pr-2 w-[14px] align-top" style={{color: '#b45309'}}>
                          :
                        </td>
                        <td className="py-1.5 align-top">{data.skills}</td>
                      </tr>
                    )}
                    {data.hobbies.trim() && (
                      <tr style={{borderBottom: '1px solid #f5e8d3'}}>
                        <td
                          className="py-1.5 px-2 font-semibold w-[190px] align-top"
                          style={{color: '#78350f'}}
                        >
                          Hobbies &amp; Interests
                        </td>
                        <td className="py-1.5 pr-2 w-[14px] align-top" style={{color: '#b45309'}}>
                          :
                        </td>
                        <td className="py-1.5 align-top">{data.hobbies}</td>
                      </tr>
                    )}
                    {data.strengths.trim() && (
                      <tr>
                        <td
                          className="py-1.5 px-2 font-semibold w-[190px] align-top"
                          style={{color: '#78350f'}}
                        >
                          Key Strengths
                        </td>
                        <td className="py-1.5 pr-2 w-[14px] align-top" style={{color: '#b45309'}}>
                          :
                        </td>
                        <td className="py-1.5 align-top">{data.strengths}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Declaration & Signature Footer */}
          <div className="pt-4 mt-4" style={{borderTop: '1.5px solid #d97706'}}>
            {data.declaration.trim() && (
              <div className="mb-5">
                <div
                  className="font-sans-doc text-[11px] font-bold uppercase tracking-[0.12em] mb-1"
                  style={{color: '#7f1d1d'}}
                >
                  Declaration
                </div>
                <p className="text-[12px] leading-relaxed" style={{color: '#44403c'}}>
                  {data.declaration}
                </p>
              </div>
            )}

            <div className="flex items-end justify-between text-[12px] pt-1">
              <div className="space-y-1">
                <div>
                  <span className="font-semibold" style={{color: '#78350f'}}>
                    Place:
                  </span>{' '}
                  <span>{data.place || '________________'}</span>
                </div>
                <div className="tabular-nums">
                  <span className="font-semibold" style={{color: '#78350f'}}>
                    Date:
                  </span>{' '}
                  <span>{formatDisplayDate(data.declarationDate) || '________________'}</span>
                </div>
              </div>

              <div className="text-right">
                <div
                  className="w-[170px] mb-1.5"
                  style={{borderBottom: '1px solid #7f1d1d', height: '24px'}}
                />
                <div className="font-bold" style={{color: '#7f1d1d'}}>
                  {data.name || 'Candidate Signature'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
