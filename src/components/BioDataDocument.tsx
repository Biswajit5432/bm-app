import React from 'react';
import {BioData, BioDataFormat} from '../types/biodata';
import {AcademicTechnicalTemplate} from './templates/AcademicTechnicalTemplate';
import {ClassicBioDataTemplate} from './templates/ClassicBioDataTemplate';
import {ModernExecutiveTemplate} from './templates/ModernExecutiveTemplate';

interface BioDataDocumentProps {
  data: BioData;
  format: BioDataFormat;
}

export const BioDataDocument: React.FC<BioDataDocumentProps> = ({data, format}) => {
  switch (format) {
    case 'modern':
      return <ModernExecutiveTemplate data={data} />;
    case 'technical':
      return <AcademicTechnicalTemplate data={data} />;
    case 'classic':
    default:
      return <ClassicBioDataTemplate data={data} />;
  }
};
