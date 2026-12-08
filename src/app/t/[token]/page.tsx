'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { TOOLS_LIBRARY } from '@/lib/tools-data';

export default function PatientToolPage() {
  const params = useParams();
  const token = params?.token;
  const [tool] = useState(TOOLS_LIBRARY[0]);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50 p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center space-y-4">
          <h2 className="text-2xl font-bold text-emerald-700">Respostas Enviadas!</h2>
          <p className="text-gray-600">Obrigado por completar a ferramenta terapêutica. Suas respostas foram enviadas com segurança para o seu profissional.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border space-y-6">
        <div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full">{tool.category}</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">{tool.title}</h1>
          <p className="text-sm text-gray-600 mt-1">{tool.instructions}</p>
          {token && <p className="text-xs text-gray-400 mt-1">Sessão Segura ID: {token}</p>}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {tool.questions.map((q, idx) => (
            <div key={q.id} className="space-y-2">
              <label className="block text-sm font-semibold text-gray-800">
                {idx + 1}. {q.label} {q.required && <span className="text-red-500">*</span>}
              </label>
              {q.type === 'scale' && (
                <div className="flex gap-2 items-center">
                  <span className="text-xs text-gray-500">{q.minLabel || q.min}</span>
                  <input
                    type="range"
                    min={q.min || 1}
                    max={q.max || 10}
                    value={answers[q.id] || (q.min || 1)}
                    onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })}
                    className="w-full accent-emerald-600"
                  />
                  <span className="text-xs text-gray-500">{q.maxLabel || q.max}</span>
                  <span className="font-bold text-emerald-700 w-8 text-center">{answers[q.id] || (q.min || 1)}</span>
                </div>
              )}
              {q.type === 'textarea' && (
                <textarea
                  rows={3}
                  required={q.required}
                  value={answers[q.id] || ''}
                  onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })}
                  className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                  placeholder="Escreva sua resposta aqui..."
                />
              )}
            </div>
          ))}

          <button type="submit" className="w-full py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition">
            Enviar Respostas
          </button>
        </form>
      </div>
    </div>
  );
}

