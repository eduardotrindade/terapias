import jsPDF from 'jspdf';
import { TOOLS_LIBRARY } from './tools-data';
import { WhiteLabelConfig } from './whitelabel';

export function generateClientReportPDF(
  clientName: string,
  toolSlug: string,
  responsesData: Record<string, any>,
  aiInsight: any,
  whiteLabel: WhiteLabelConfig = { clinicName: 'SaaS Terapêuticas', primaryColor: '#16a34a', subdomain: 'pro', footerText: '', showPlatformBranding: true }
) {
  const doc = new jsPDF();
  const tool = TOOLS_LIBRARY.find(t => t.slug === toolSlug);
  const toolTitle = tool ? tool.title : toolSlug;

  // Cabeçalho White-Label
  doc.setFontSize(20);
  doc.setTextColor(22, 163, 74);
  doc.text(whiteLabel.clinicName, 14, 20);

  doc.setFontSize(11);
  doc.setTextColor(100, 100, 100);
  doc.text(`Relatório Clínico e Terapêutico`, 14, 27);
  doc.text(`Data de Geração: ${new Date().toLocaleDateString('pt-BR')}`, 14, 33);

  // Informações do Paciente
  doc.setFontSize(14);
  doc.setTextColor(30, 30, 30);
  doc.text(`Paciente: ${clientName}`, 14, 46);
  doc.text(`Ferramenta Utilizada: ${toolTitle}`, 14, 54);

  // Resumo de IA
  doc.setFontSize(14);
  doc.setTextColor(22, 163, 74);
  doc.text('Síntese e Insights Clínicos (IA)', 14, 68);

  doc.setFontSize(10);
  doc.setTextColor(50, 50, 50);
  const splitSummary = doc.splitTextToSize(aiInsight.clinical_summary || 'Sem resumo disponível.', 180);
  doc.text(splitSummary, 14, 76);

  // Intervenções Sugeridas
  doc.setFontSize(14);
  doc.setTextColor(22, 163, 74);
  doc.text('Sugestões de Intervenção', 14, 115);

  doc.setFontSize(10);
  doc.setTextColor(50, 50, 50);
  let y = 123;
  if (aiInsight.suggested_interventions) {
    aiInsight.suggested_interventions.forEach((item: string, index: number) => {
      const splitItem = doc.splitTextToSize(`${index + 1}. ${item}`, 180);
      doc.text(splitItem, 14, y);
      y += (splitItem.length * 6) + 2;
    });
  }

  // Respostas Detalhadas
  doc.addPage();
  doc.setFontSize(16);
  doc.setTextColor(22, 163, 74);
  doc.text('Respostas Detalhadas do Cliente', 14, 20);

  y = 30;
  if (tool && tool.questions) {
    tool.questions.forEach((q) => {
      const val = responsesData[q.id];
      if (val !== undefined) {
        doc.setFontSize(11);
        doc.setTextColor(30, 30, 30);
        const qText = doc.splitTextToSize(`• ${q.label}`, 180);
        doc.text(qText, 14, y);
        y += (qText.length * 6) + 2;

        doc.setFontSize(10);
        doc.setTextColor(90, 90, 90);
        const aText = doc.splitTextToSize(`Resposta: ${val}`, 175);
        doc.text(aText, 18, y);
        y += (aText.length * 6) + 6;

        if (y > 270) {
          doc.addPage();
          y = 20;
        }
      }
    });
  }

  return doc;
}
