import React from 'react';
import {Check, Eye} from 'lucide-react';
import {FORMAT_OPTIONS} from '../data/defaultBioData';
import {BioData, BioDataFormat} from '../types/biodata';

interface FormatSelectorProps {
  selected: BioDataFormat;
  onSelect: (format: BioDataFormat) => void;
  data?: BioData;
  onPreviewFormat?: (format: BioDataFormat) => void;
}

const MiniSheetPreview: React.FC<{id: BioDataFormat; data?: BioData}> = ({id, data}) => {
  const displayName = data?.name?.trim() || 'Rohan Kulkarni';
  const displayRole = data?.headline?.trim() || 'Professional Profile';

  if (id === 'classic') {
    return (
      <div
        className="w-[144px] h-[184px] rounded-sm shadow-lg overflow-hidden p-1.5 flex flex-col shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
        style={{
          backgroundColor: '#fffdf9',
          border: '1.5px solid #7f1d1d',
        }}
      >
        <div
          className="flex-1 p-2 flex flex-col justify-between"
          style={{border: '0.75px solid #d97706', backgroundColor: '#ffffff'}}
        >
          <div>
            {/* Cream & Burgundy Header */}
            <div
              className="px-1.5 py-1.5 mb-2 flex items-start justify-between gap-1.5"
              style={{
                backgroundColor: '#fffbeb',
                borderBottom: '1.5px solid #7f1d1d',
              }}
            >
              <div className="min-w-0 flex-1">
                <div
                  className="text-[5px] font-bold tracking-[0.2em] uppercase"
                  style={{color: '#b45309'}}
                >
                  Bio-Data
                </div>
                <div
                  className="font-serif-heading text-[8.5px] font-bold truncate leading-tight mt-0.5"
                  style={{color: '#7f1d1d'}}
                >
                  {displayName}
                </div>
                <div className="text-[5.5px] truncate" style={{color: '#78350f'}}>
                  {displayRole}
                </div>
              </div>
              {data?.photoUrl ? (
                <img
                  src={data.photoUrl}
                  alt=""
                  className="w-5 h-6 object-cover rounded-[1px] shrink-0"
                  style={{border: '0.75px solid #7f1d1d'}}
                />
              ) : (
                <div
                  className="w-5 h-6 rounded-[1px] shrink-0"
                  style={{backgroundColor: '#fef3c7', border: '0.75px solid #b45309'}}
                />
              )}
            </div>

            {/* Ribbon 1 */}
            <div
              className="px-1.5 py-0.5 text-[5px] font-bold uppercase tracking-wider mb-1.5"
              style={{backgroundColor: '#7f1d1d', color: '#ffffff'}}
            >
              Personal Details
            </div>
            <div className="space-y-1 mb-2 px-0.5">
              <div className="flex gap-1.5 items-center">
                <span className="h-1 w-9 rounded-full" style={{backgroundColor: '#b45309'}} />
                <span className="h-1 flex-1 rounded-full" style={{backgroundColor: '#e7e5e4'}} />
              </div>
              <div className="flex gap-1.5 items-center">
                <span className="h-1 w-7 rounded-full" style={{backgroundColor: '#b45309'}} />
                <span className="h-1 flex-1 rounded-full" style={{backgroundColor: '#e7e5e4'}} />
              </div>
              <div className="flex gap-1.5 items-center">
                <span className="h-1 w-10 rounded-full" style={{backgroundColor: '#b45309'}} />
                <span className="h-1 flex-1 rounded-full" style={{backgroundColor: '#e7e5e4'}} />
              </div>
            </div>

            {/* Ribbon 2 + Mini Table */}
            <div
              className="px-1.5 py-0.5 text-[5px] font-bold uppercase tracking-wider mb-1"
              style={{backgroundColor: '#7f1d1d', color: '#ffffff'}}
            >
              Qualification
            </div>
            <div style={{border: '0.5px solid #e7d3b5'}}>
              <div className="h-2.5 px-1 flex items-center" style={{backgroundColor: '#fef3c7'}}>
                <span className="h-1 w-full rounded-full" style={{backgroundColor: '#d97706'}} />
              </div>
              <div className="h-2.5 px-1 flex items-center" style={{borderTop: '0.5px solid #f3e8d6'}}>
                <span className="h-1 w-4/5 rounded-full" style={{backgroundColor: '#d6d3d1'}} />
              </div>
              <div className="h-2.5 px-1 flex items-center" style={{borderTop: '0.5px solid #f3e8d6'}}>
                <span className="h-1 w-3/4 rounded-full" style={{backgroundColor: '#d6d3d1'}} />
              </div>
            </div>
          </div>

          <div
            className="pt-1 flex justify-between items-center"
            style={{borderTop: '0.75px solid #d97706'}}
          >
            <span className="h-1 w-8 rounded-full" style={{backgroundColor: '#a8a29e'}} />
            <span className="h-1 w-9 rounded-full" style={{backgroundColor: '#7f1d1d'}} />
          </div>
        </div>
      </div>
    );
  }

  if (id === 'modern') {
    return (
      <div
        className="w-[144px] h-[184px] rounded-sm shadow-lg overflow-hidden flex shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
        style={{backgroundColor: '#ffffff', border: '1px solid #99f6e4'}}
      >
        {/* Left Gradient Sidebar */}
        <div
          className="w-[46px] p-2 flex flex-col justify-between shrink-0"
          style={{
            background: 'linear-gradient(175deg, #115e59 0%, #134e4a 55%, #0f2f2d 100%)',
          }}
        >
          <div className="space-y-2">
            {data?.photoUrl ? (
              <img
                src={data.photoUrl}
                alt=""
                className="w-7 h-8 mx-auto object-cover rounded-sm"
                style={{border: '1px solid #5eead4'}}
              />
            ) : (
              <div
                className="w-7 h-8 mx-auto rounded-sm"
                style={{backgroundColor: '#0f766e', border: '1px solid #5eead4'}}
              />
            )}
            <div className="space-y-1">
              <div className="h-1 w-6 rounded-full" style={{backgroundColor: '#5eead4'}} />
              <div className="h-1 w-full rounded-full" style={{backgroundColor: '#99f6e4', opacity: 0.65}} />
              <div className="h-1 w-4/5 rounded-full" style={{backgroundColor: '#99f6e4', opacity: 0.65}} />
            </div>
            <div className="space-y-1 pt-1">
              <div className="h-1 w-7 rounded-full" style={{backgroundColor: '#5eead4'}} />
              <div className="h-1 w-full rounded-full" style={{backgroundColor: '#ccfbf1', opacity: 0.55}} />
              <div className="h-1 w-3/4 rounded-full" style={{backgroundColor: '#ccfbf1', opacity: 0.55}} />
            </div>
          </div>
          <div className="h-1 w-5 rounded-full" style={{backgroundColor: '#5eead4', opacity: 0.7}} />
        </div>

        {/* Right Main White Pane */}
        <div className="flex-1 p-2.5 flex flex-col justify-between min-w-0">
          <div className="space-y-2">
            <div className="pb-1.5" style={{borderBottom: '1.5px solid #0d9488'}}>
              <div
                className="text-[8.5px] font-bold truncate leading-tight"
                style={{color: '#134e4a'}}
              >
                {displayName}
              </div>
              <div className="text-[5.5px] font-semibold truncate mt-0.5" style={{color: '#0f766e'}}>
                {displayRole}
              </div>
            </div>

            <div className="p-1.5 rounded-[2px]" style={{backgroundColor: '#f0fdfa'}}>
              <div className="h-1 w-3/4 rounded-full mb-1" style={{backgroundColor: '#0d9488'}} />
              <div className="h-1 w-full rounded-full" style={{backgroundColor: '#cbd5e1'}} />
            </div>

            <div className="space-y-1">
              <div className="h-1 w-10 rounded-full" style={{backgroundColor: '#0f766e'}} />
              <div className="h-2.5 rounded-[1px]" style={{backgroundColor: '#f0fdfa', borderBottom: '0.5px solid #5eead4'}} />
              <div className="h-2 rounded-[1px]" style={{backgroundColor: '#f8fafc'}} />
              <div className="h-2 rounded-[1px]" style={{backgroundColor: '#f8fafc'}} />
            </div>
          </div>

          <div className="pt-1 flex justify-end" style={{borderTop: '0.75px solid #99f6e4'}}>
            <span className="h-1 w-10 rounded-full" style={{backgroundColor: '#134e4a'}} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-[144px] h-[184px] rounded-sm shadow-lg overflow-hidden flex flex-col justify-between shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
      style={{backgroundColor: '#ffffff', border: '1px solid #bfdbfe'}}
    >
      <div>
        {/* Sapphire Gradient Masthead */}
        <div
          className="px-2.5 py-2 flex items-center justify-between gap-1.5"
          style={{
            background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 55%, #1d4ed8 100%)',
            borderBottom: '2px solid #60a5fa',
          }}
        >
          <div className="min-w-0 flex-1">
            <div className="text-[4.5px] font-bold uppercase tracking-widest" style={{color: '#93c5fd'}}>
              Academic CV
            </div>
            <div className="text-[8.5px] font-bold truncate leading-tight mt-0.5" style={{color: '#ffffff'}}>
              {displayName}
            </div>
            <div className="text-[5.5px] truncate" style={{color: '#dbeafe'}}>
              {displayRole}
            </div>
          </div>
          {data?.photoUrl ? (
            <img
              src={data.photoUrl}
              alt=""
              className="w-5 h-6 object-cover rounded-[2px] shrink-0"
              style={{border: '0.75px solid #93c5fd'}}
            />
          ) : null}
        </div>

        {/* Modular Bento Particulars + Cobalt Table */}
        <div className="p-2.5 space-y-2">
          <div className="grid grid-cols-3 gap-1">
            <div className="h-4 rounded-[2px]" style={{backgroundColor: '#eff6ff', border: '0.5px solid #dbeafe'}} />
            <div className="h-4 rounded-[2px]" style={{backgroundColor: '#eff6ff', border: '0.5px solid #dbeafe'}} />
            <div className="h-4 rounded-[2px]" style={{backgroundColor: '#eff6ff', border: '0.5px solid #dbeafe'}} />
          </div>

          <div className="space-y-1">
            <div className="h-1 w-12 rounded-full" style={{backgroundColor: '#1e3a8a'}} />
            <div className="h-2.5 rounded-[1px]" style={{backgroundColor: '#dbeafe'}} />
            <div className="h-2 rounded-[1px]" style={{backgroundColor: '#f8fafc'}} />
            <div className="h-2 rounded-[1px]" style={{backgroundColor: '#f8fafc'}} />
          </div>

          <div className="space-y-1">
            <div className="h-1 w-10 rounded-full" style={{backgroundColor: '#1e3a8a'}} />
            <div className="h-2.5 rounded-[1px]" style={{backgroundColor: '#dbeafe'}} />
            <div className="h-2 rounded-[1px]" style={{backgroundColor: '#f8fafc'}} />
          </div>
        </div>
      </div>

      <div
        className="px-2.5 py-1.5 flex items-center justify-between"
        style={{backgroundColor: '#eff6ff', borderTop: '1px solid #1e3a8a'}}
      >
        <span className="h-1 w-8 rounded-full" style={{backgroundColor: '#60a5fa'}} />
        <span className="h-1 w-9 rounded-full" style={{backgroundColor: '#1e3a8a'}} />
      </div>
    </div>
  );
};

export const FormatSelector: React.FC<FormatSelectorProps> = ({
  selected,
  onSelect,
  data,
  onPreviewFormat,
}) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {FORMAT_OPTIONS.map((option, index) => {
        const isActive = selected === option.id;

        const stageGradient =
          option.id === 'classic'
            ? 'linear-gradient(135deg, #fef3c7 0%, #fde68a 45%, #f5d0a9 100%)'
            : option.id === 'modern'
              ? 'linear-gradient(135deg, #ccfbf1 0%, #99f6e4 50%, #a7f3d0 100%)'
              : 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #c7d2fe 100%)';

        return (
          <div
            key={option.id}
            style={
              isActive
                ? {
                    borderColor: option.primaryColor,
                    boxShadow: `0 0 0 1.5px ${option.primaryColor}`,
                  }
                : undefined
            }
            className={`group rounded-3xl border bg-white overflow-hidden transition-all ${
              isActive ? 'shadow-md' : 'border-slate-200 shadow-sm'
            }`}
          >
            {/* Interactive Visual Stage */}
            <button
              type="button"
              onClick={() => onSelect(option.id)}
              aria-pressed={isActive}
              style={{background: stageGradient}}
              className="w-full py-5 px-4 flex items-center justify-center relative cursor-pointer focus:outline-none"
            >
              <MiniSheetPreview id={option.id} data={data} />

              <span
                className="absolute top-3 left-3.5 text-[11px] font-bold tabular-nums tracking-wide"
                style={{color: option.primaryColor}}
              >
                0{index + 1}
              </span>

              <div
                style={
                  isActive
                    ? {backgroundColor: option.primaryColor, borderColor: option.primaryColor}
                    : {backgroundColor: '#ffffff', borderColor: '#cbd5e1'}
                }
                className={`absolute top-3 right-3.5 w-8 h-8 rounded-full flex items-center justify-center border shadow-sm transition-colors ${
                  isActive ? 'text-white' : 'text-transparent'
                }`}
                aria-hidden="true"
              >
                <Check className="w-4 h-4" />
              </div>
            </button>

            {/* Card Footer Details & Actions */}
            <div className="p-4 space-y-3" style={{backgroundColor: isActive ? option.surfaceTint : '#ffffff'}}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {option.accentLabel}
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 mt-0.5">
                    {option.name}
                  </h3>
                </div>

                {/* Theme Ink Swatch Trio */}
                <div className="flex items-center gap-1 pt-1 shrink-0" aria-hidden="true">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/10"
                    style={{backgroundColor: option.primaryColor}}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/10"
                    style={{backgroundColor: option.secondaryColor}}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15"
                    style={{backgroundColor: option.surfaceTint}}
                  />
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{option.subtitle}</p>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onSelect(option.id)}
                  style={
                    isActive
                      ? {backgroundColor: option.primaryColor, color: '#ffffff'}
                      : undefined
                  }
                  className={`flex-1 min-h-[44px] px-4 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                    isActive
                      ? ''
                      : 'bg-slate-900 text-white active:bg-slate-800'
                  }`}
                >
                  {isActive ? 'Selected Format' : 'Select Format'}
                </button>

                {onPreviewFormat && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(option.id);
                      onPreviewFormat(option.id);
                    }}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-xl active:bg-slate-100 transition-colors shrink-0 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
