import html2canvas from 'html2canvas-pro';
import {jsPDF} from 'jspdf';
import {buildPdfFileName} from './formatters';

export async function exportBioDataToPdf(
  element: HTMLElement,
  candidateName: string
): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const canvas = await html2canvas(element, {
    scale: 2.5,
    useCORS: true,
    allowTaint: false,
    backgroundColor: '#ffffff',
    logging: false,
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidthMm = 210;
  const pageHeightMm = 297;
  const imgWidthMm = pageWidthMm;
  const imgHeightMm = (canvas.height * imgWidthMm) / canvas.width;

  const imgData = canvas.toDataURL('image/jpeg', 0.96);

  let remainingHeightMm = imgHeightMm;
  let positionY = 0;

  pdf.addImage(imgData, 'JPEG', 0, positionY, imgWidthMm, imgHeightMm);
  remainingHeightMm -= pageHeightMm;

  // Handle multi-page overflow cleanly when a candidate adds many entries
  while (remainingHeightMm > 2) {
    positionY -= pageHeightMm;
    pdf.addPage();
    pdf.addImage(imgData, 'JPEG', 0, positionY, imgWidthMm, imgHeightMm);
    remainingHeightMm -= pageHeightMm;
  }

  pdf.save(buildPdfFileName(candidateName));
}
