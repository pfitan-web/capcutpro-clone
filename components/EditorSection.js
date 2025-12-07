import { useState } from 'react';
  export default function EditorSection() {
    const [activeTab, setActiveTab] = useState('Montage');
    const [tool, setTool] = useState(null);
    const tabs = ['Montage', 'Audio', 'Texte', 'Effets', 'Export'];
    const tools = [
      {icon: 'cut', name: 'Couper'}, {icon: 'crop', name: 'Rogner'}, 
      {icon: 'adjust', name: 'Ajuster'}, {icon: 'sliders-h', name: 'Couleur'}
    ];

    return (
      <section className="bg-card rounded-2xl p-6 mb-8 animate-fade-in">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Éditeur Temps Réel</h2>
          <span className="bg-gradient-to-r from-primary to-secondary px-3 py-1 rounded-full text-xs font-bold">PRO</span>
        </div>
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} 
              className={`px-5 py-2 rounded-full border ${activeTab === t ? 'bg-primary border-primary' : 'border-gray text-gray'}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
          <div className="bg-black/30 rounded-xl p-4">
            {tools.map(t => (
              <div key={t.name} onClick={() => setTool(t.name)} 
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer mb-2 ${tool === t.name ? 'bg-primary/30' : 'hover:bg-white/10'}`}>
                <i className={`fas fa-${t.icon} text-primary w-6`}></i><span>{t.name}</span>
              </div>
            ))}
          </div>
          <div className="bg-black/50 rounded-xl flex items-center justify-center relative">
            <div className="text-center text-gray">
              <i className="fas fa-play-circle text-5xl text-primary mb-3"></i>
              <p>Zone d'aperçu {activeTab}</p>
            </div>
          </div>
          <div className="bg-black/30 rounded-xl p-4">
            {['Glitch', 'Vignette', 'Blur', 'HDR'].map(e => (
              <div key={e} className="bg-white/10 p-3 rounded-lg mb-2 text-center hover:bg-white/20 cursor-pointer">{e}</div>
            ))}
          </div>
        </div>
      </section>
    )
  }