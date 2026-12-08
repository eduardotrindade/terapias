'use client';

import React, { useState } from 'react';
import { TOOLS_LIBRARY } from '@/lib/tools-data';
import { defaultWhiteLabel, WhiteLabelConfig } from '@/lib/whitelabel';
import { generateWhatsAppShareLink } from '@/lib/integrations';

export default function DashboardPage() {
  const [tab, setTab] = useState('overview');
  const [clients, setClients] = useState([{ id: '1', name: 'Ana Silva', phone: '(11) 98765-4321' }]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [whiteLabel, setWhiteLabel] = useState<WhiteLabelConfig>(defaultWhiteLabel);
  const [customToolTitle, setCustomToolTitle] = useState('');
  const [customTools, setCustomTools] = useState<any[]>([]);

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r p-6 space-y-4">
        <h2 className="font-bold text-lg text-emerald-600">{whiteLabel.clinicName}</h2>
        <button onClick={() => setTab('overview')} className="block w-full text-left p-2 rounded hover:bg-gray-100 font-medium">Visão Geral</button>
        <button onClick={() => setTab('clients')} className="block w-full text-left p-2 rounded hover:bg-gray-100 font-medium">Clientes</button>
        <button onClick={() => setTab('tools')} className="block w-full text-left p-2 rounded hover:bg-gray-100 font-medium">Biblioteca</button>
        <button onClick={() => setTab('whitelabel')} className="block w-full text-left p-2 rounded hover:bg-gray-100 font-medium">White-Label</button>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-6 capitalize">Painel: {tab}</h1>
        
        {tab === 'overview' && (
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded border"><p>Clientes</p><p className="text-2xl font-bold">{clients.length}</p></div>
            <div className="bg-white p-6 rounded border"><p>Ferramentas</p><p className="text-2xl font-bold">{TOOLS_LIBRARY.length + customTools.length}</p></div>
            <div className="bg-white p-6 rounded border"><p>Marca</p><p className="text-sm font-bold text-emerald-600">{whiteLabel.clinicName}</p></div>
          </div>
        )}

        {tab === 'clients' && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Nome" className="border p-2 rounded flex-1" />
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="WhatsApp" className="border p-2 rounded w-40" />
              <button onClick={() => { if(name){ setClients([...clients, {id: Date.now().toString(), name, phone: phone || '(11) 90000-0000'}]); setName(''); setPhone(''); }}} className="bg-emerald-600 text-white px-4 py-2 rounded">Adicionar</button>
            </div>
            <div className="bg-white rounded border divide-y">
              {clients.map(c => (
                <div key={c.id} className="p-4 flex items-center justify-between">
                  <div><p className="font-bold">{c.name}</p><p className="text-sm text-gray-500">{c.phone}</p></div>
                  <a href={generateWhatsAppShareLink(c.phone, c.name, 'Roda da Vida', 'http://localhost:3000/t/tok-exemplo')} target="_blank" rel="noreferrer" className="text-xs bg-green-100 text-green-800 font-bold px-3 py-1.5 rounded-lg">WhatsApp</a>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'tools' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded border space-y-4">
              <h3 className="font-bold">Criar Ferramenta Personalizada</h3>
              <div className="flex gap-2">
                <input value={customToolTitle} onChange={e => setCustomToolTitle(e.target.value)} placeholder="Título" className="border p-2 rounded flex-1" />
                <button onClick={() => { if(customToolTitle){ setCustomTools([...customTools, {slug: 'c-'+Date.now(), title: customToolTitle, category: 'Personalizada', description: 'Personalizada'}]); setCustomToolTitle(''); }}} className="bg-emerald-600 text-white px-4 py-2 rounded">Adicionar</button>
              </div>
            </div>
            <div className="grid gap-4">
              {[...TOOLS_LIBRARY, ...customTools].map((t, idx) => (
                <div key={idx} className="bg-white p-4 rounded border">
                  <span className="text-xs bg-emerald-50 text-emerald-700 font-semibold px-2.5 py-0.5 rounded-full">{t.category}</span>
                  <h3 className="font-bold mt-2">{t.title}</h3>
                  <p className="text-sm text-gray-600">{t.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'whitelabel' && (
          <div className="bg-white p-6 rounded border space-y-4 max-w-xl">
            <h3 className="font-bold text-lg">Configurações White-Label</h3>
            <div>
              <label className="block text-sm font-medium mb-1">Nome da Clínica</label>
              <input value={whiteLabel.clinicName} onChange={e => setWhiteLabel({...whiteLabel, clinicName: e.target.value})} className="border p-2 rounded w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Subdomínio</label>
              <input value={whiteLabel.subdomain} onChange={e => setWhiteLabel({...whiteLabel, subdomain: e.target.value})} className="border p-2 rounded w-full" />
            </div>
            <button onClick={() => alert('Salvo com sucesso!')} className="bg-emerald-600 text-white px-6 py-2 rounded">Salvar</button>
          </div>
        )}
      </main>
    </div>
  );
}

