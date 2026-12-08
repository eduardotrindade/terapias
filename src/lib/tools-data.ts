export interface ToolQuestion {
  id: string;
  type: 'scale' | 'text' | 'textarea' | 'multiple_choice' | 'wheel' | 'ranking';
  label: string;
  description?: string;
  min?: number;
  max?: number;
  minLabel?: string;
  maxLabel?: string;
  options?: string[];
  required?: boolean;
}

export interface ToolDefinition {
  slug: string;
  title: string;
  category: 'Autoconhecimento' | 'Emoções' | 'Cognição' | 'Relacionamentos' | 'Trauma e Luto' | 'Desenvolvimento';
  description: string;
  instructions: string;
  questions: ToolQuestion[];
}

export const TOOLS_LIBRARY: ToolDefinition[] = [
  {
    slug: 'roda-da-vida-terapeutica',
    title: 'Roda da Vida Terapêutica',
    category: 'Autoconhecimento',
    description: 'Avaliação visual e quantitativa dos diferentes pilares da vida atual do cliente.',
    instructions: 'Atribua uma nota de 1 a 10 para o seu nível de satisfação atual em cada área da vida.',
    questions: [
      { id: 'saude', type: 'scale', label: 'Saúde e Vitalidade', min: 1, max: 10, minLabel: 'Muito Insatisfeito', maxLabel: 'Plenamente Satisfeito', required: true },
      { id: 'emocional', type: 'scale', label: 'Equilíbrio Emocional', min: 1, max: 10, minLabel: 'Instável', maxLabel: 'Equilibrado', required: true }
    ]
  }
  ,
  {
    slug: 'registro-pensamentos-disfuncionais',
    title: 'Registro de Pensamentos Disfuncionais (RPD)',
    category: 'Cognição',
    description: 'Ferramenta clássica da TCC para identificar situações e reestruturar pensamentos.',
    instructions: 'Descreva uma situação recente e analise os pensamentos associados.',
    questions: [
      { id: 'situacao', type: 'textarea', label: 'Situação: Onde você estava e o que aconteceu?', required: true },
      { id: 'pensamento', type: 'textarea', label: 'Pensamento Automático:', required: true }
    ]
  }

];
