const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log("🚀 Démarrage de l'installation de CapCut Pro Clone...");

// 1. Structure des fichiers et contenu
const files = {
  'package.json': JSON.stringify({
    "name": "capcut-pro-clone",
    "version": "1.0.0",
    "scripts": {
      "dev": "next dev",
      "build": "next build",
      "start": "next start"
    },
    "dependencies": {
      "next": "^14.0.0",
      "react": "^18.2.0",
      "react-dom": "^18.2.0"
    },
    "devDependencies": {
      "autoprefixer": "^10.4.0",
      "postcss": "^8.4.0",
      "tailwindcss": "^3.3.0"
    }
  }, null, 2),

  'tailwind.config.js': `module.exports = {
    content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
    theme: {
      extend: {
        colors: {
          primary: '#ff2d55',
          secondary: '#5856d6',
          dark: '#1c1c1e',
          light: '#f2f2f7',
          gray: '#8e8e93',
          card: '#2c2c2e'
        }
      },
    },
    plugins: [],
  }`,

  'postcss.config.js': `module.exports = { plugins: { tailwindcss: {}, autoprefixer: {}, }, }`,

  'styles/globals.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --primary: #ff2d55;
  --secondary: #5856d6;
}

body {
  background: #1c1c1e;
  color: white;
}

/* Animations extraites du HTML */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.6s ease forwards;
}`,

  'components/Header.js': `export default function Header() {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1c1c1e]/90 backdrop-blur-xl px-5 py-4 border-b border-white/10 flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          CapCut Pro
        </div>
        <div className="hidden md:flex gap-4">
          <button className="bg-primary text-white px-5 py-2 rounded-full font-semibold hover:-translate-y-0.5 transition-transform shadow-lg shadow-primary/40">Connexion</button>
          <button className="bg-secondary text-white px-5 py-2 rounded-full font-semibold hover:-translate-y-0.5 transition-transform">Télécharger</button>
        </div>
      </header>
    )
  }`,

  'components/Hero.js': `export default function Hero() {
    return (
      <section className="text-center py-12 px-6 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl mb-8 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Éditeur Vidéo & Photo Professionnel
        </h1>
        <p className="text-gray-400 text-lg mb-6">Toutes les fonctionnalités premium sans limitations ni filigranes</p>
        <button className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-primary/40 transition-all">
          <i className="fas fa-download mr-2"></i> Commencer l'Édition
        </button>
      </section>
    )
  }`,

  'components/FeaturesGrid.js': `export default function FeaturesGrid() {
    const features = [
      { icon: 'fas fa-film', title: 'Montage Vidéo', desc: 'Coupez, fusionnez et ajustez la vitesse.' },
      { icon: 'fas fa-magic', title: 'Effets Pro', desc: 'Bibliothèque complète d\\'effets visuels.' },
      { icon: 'fas fa-music', title: 'Audio Qualité', desc: 'Mixage et synchronisation audio.' },
      { icon: 'fas fa-text-height', title: 'Texte & Anim', desc: 'Titres animés et typographie.' },
      { icon: 'fas fa-robot', title: 'IA Avancée', desc: 'Retrait d\\'arrière-plan automatique.' },
      { icon: 'fas fa-cloud-upload-alt', title: 'Export 4K', desc: 'Export sans limite de durée.' }
    ];
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 animate-fade-in">
        {features.map((f, i) => (
          <div key={i} className="bg-card rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300">
            <i className={\`\${f.icon} text-3xl text-primary mb-4\`}></i>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray">{f.desc}</p>
          </div>
        ))}
      </div>
    )
  }`,

  'components/EditorSection.js': `import { useState } from 'react';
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
              className={\`px-5 py-2 rounded-full border \${activeTab === t ? 'bg-primary border-primary' : 'border-gray text-gray'}\`}>
              {t}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
          <div className="bg-black/30 rounded-xl p-4">
            {tools.map(t => (
              <div key={t.name} onClick={() => setTool(t.name)} 
                className={\`flex items-center gap-3 p-3 rounded-lg cursor-pointer mb-2 \${tool === t.name ? 'bg-primary/30' : 'hover:bg-white/10'}\`}>
                <i className={\`fas fa-\${t.icon} text-primary w-6\`}></i><span>{t.name}</span>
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
  }`,

  'pages/index.js': `import Head from 'next/head'
  import Header from '../components/Header'
  import Hero from '../components/Hero'
  import FeaturesGrid from '../components/FeaturesGrid'
  import EditorSection from '../components/EditorSection'

  export default function Home() {
    return (
      <div className="min-h-screen bg-dark text-white selection:bg-primary">
        <Head>
          <title>CapCut Pro Clone</title>
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        </Head>
        <Header />
        <main className="pt-24 pb-10 container mx-auto px-4 max-w-6xl">
          <Hero />
          <FeaturesGrid />
          <EditorSection />
        </main>
        <footer className="text-center text-gray py-8 border-t border-white/10">
          <p>Clone CapCut Pro - Généré automatiquement</p>
        </footer>
      </div>
    )
  }`
};

// 2. Création des dossiers et écriture des fichiers
Object.keys(files).forEach(fileName => {
  const dir = path.dirname(fileName);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(fileName, files[fileName]);
  console.log(`✅ Créé: ${fileName}`);
});

// 3. Installation des dépendances
console.log("\n📦 Installation des modules (cela peut prendre 1 à 2 minutes)...");
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log("\n✨ Installation terminée avec succès !");
  console.log("👉 Lancez le fichier 'lancer.bat' pour démarrer l'appli.");
} catch (error) {
  console.error("❌ Erreur lors de l'installation des dépendances.", error);
}