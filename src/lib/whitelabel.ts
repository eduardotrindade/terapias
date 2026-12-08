export interface WhiteLabelConfig {
  clinicName: string;
  logoUrl?: string;
  primaryColor: string;
  subdomain: string;
  customDomain?: string;
  footerText: string;
  showPlatformBranding: boolean;
}

export const defaultWhiteLabel: WhiteLabelConfig = {
  clinicName: 'SaaS Terapêuticas',
  primaryColor: '#16a34a',
  subdomain: 'profissional',
  footerText: 'Plataforma licenciada para uso clínico e terapêutico.',
  showPlatformBranding: true
};
