export function generateWhatsAppShareLink(clientPhone: string, clientName: string, toolTitle: string, link: string): string {
  const message = `Olá ${clientName}, aqui está o link da sua ferramenta terapêutica "${toolTitle}": ${link}. Responda com calma quando puder. Um abraço!`;
  const cleanedPhone = clientPhone.replace(/\D/g, '');
  return `https://wa.me/55${cleanedPhone}?text=${encodeURIComponent(message)}`;
}

export interface ExternalIntegration {
  provider: 'whatsapp' | 'google_calendar' | 'webhook' | 'custom_ehr';
  enabled: boolean;
  apiKey?: string;
  webhookUrl?: string;
}
