import Link from 'next/link';
import { ShieldCheck, HeartPulse, BrainCircuit, FileText, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-6 lg:px-12 h-20 flex items-center justify-between border-b bg-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-gray-900">SaaS Terapêuticas</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 font-medium">Entrar</Link>
          <Link href="/dashboard" className="px-4 py-2.5 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700 transition shadow-sm">
            Área do Profissional
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 px-6 lg:px-12 py-16 lg:py-24 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-sm font-semibold">
            <HeartPulse className="w-4 h-4" /> Para Psicólogos e Psicoterapeutas
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Ferramentas Terapêuticas Interativas com <span className="text-brand-600">Inteligência Artificial</span>
          </h1>
          <p className="text-lg text-gray-600">
            Digitalize exercícios, envie links seguros para seus pacientes, processe respostas automaticamente e gere relatórios clínicos em PDF em segundos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/dashboard" className="px-6 py-3.5 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-600/20">
              Começar Agora <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#recursos" className="px-6 py-3.5 rounded-xl border border-gray-300 font-semibold text-gray-700 hover:bg-gray-50 transition flex items-center justify-center">
              Conhecer Biblioteca
            </a>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
            <div>
              <p className="text-2xl font-bold text-gray-900">30+</p>
              <p className="text-sm text-gray-500">Ferramentas Prontas</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">100%</p>
              <p className="text-sm text-gray-500">Seguro & LGPD</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">PDF</p>
              <p className="text-sm text-gray-500">Relatórios Clínicos</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 space-y-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-brand-600" /> Benefícios para a Prática Clínica
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-600 mt-0.5 shrink-0" />
              <span className="text-gray-700"><strong>Engajamento do Paciente:</strong> Links intuitivos que funcionam perfeitamente no celular ou computador.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-600 mt-0.5 shrink-0" />
              <span className="text-gray-700"><strong>Síntese com IA:</strong> Análise imediata de padrões emocionais e sugestões de intervenção para a sessão.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-600 mt-0.5 shrink-0" />
              <span className="text-gray-700"><strong>Organização Total:</strong> Histórico de todas as respostas dos clientes centralizado em um só lugar.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-8 px-6 text-center text-sm text-gray-500">
        © 2026 SaaS Terapêuticas. Todos os direitos reservados. Plataforma desenvolvida para profissionais de saúde mental.
      </footer>
    </div>
  );
}
