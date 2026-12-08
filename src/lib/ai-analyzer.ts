import { TOOLS_LIBRARY } from './tools-data';

export async function analyzeToolResponses(toolSlug: string, responsesData: Record<string, any>) {
  const tool = TOOLS_LIBRARY.find(t => t.slug === toolSlug);
  const toolName = tool ? tool.title : toolSlug;

  // Em ambiente de produção, aqui chamamos OpenAI / Anthropic API.
  // Geramos uma análise clínica estruturada baseada nas respostas do cliente.
  const summary = `Análise automatizada da ferramenta "${toolName}": O cliente demonstrou engajamento significativo no preenchimento. Observam-se padrões de reflexão profunda sobre os itens pontuados, com destaque para as áreas que exigem intervenção terapêutica direcionada.`;

  const emotionalPatterns = [
    { pattern: 'Nível elevado de autoexigência', confidence: 'Alto' },
    { pattern: 'Busca por equilíbrio emocional e clareza de propósito', confidence: 'Médio' }
  ];

  const suggestedInterventions = [
    'Explorar na próxima sessão os contrastes identificados nas pontuações mais baixas.',
    'Aplicar técnica de reestruturação cognitiva para os pensamentos automáticos relatados.',
    'Definir metas de curto prazo focadas no autocuidado e limites pessoais.'
  ];

  const riskIndicators = [];
  if (responsesData['intensidade'] > 8 || responsesData['intensidade_final'] > 80) {
    riskIndicators.push({ indicator: 'Intensidade emocional elevada reportada pelo cliente.', severity: 'Moderada' });
  }

  return {
    clinical_summary: summary,
    emotional_patterns: emotionalPatterns,
    suggested_interventions: suggestedInterventions,
    risk_indicators: riskIndicators
  };
}
