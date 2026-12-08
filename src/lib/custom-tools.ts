import { ToolDefinition } from './tools-data';

export interface CustomToolAssignment {
  id: string;
  professionalId: string;
  tool: ToolDefinition;
  isCustom: boolean;
}

export function createCustomTool(title: string, category: 'Autoconhecimento' | 'Emoções' | 'Cognição' | 'Relacionamentos' | 'Trauma e Luto' | 'Desenvolvimento', description: string, instructions: string, questions: any[]): ToolDefinition {
  return {
    slug: 'custom-' + title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
    title,
    category,
    description,
    instructions,
    questions
  };
}
