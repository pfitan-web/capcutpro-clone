export default function FeaturesGrid() {
    const features = [
      { icon: 'fas fa-film', title: 'Montage Vidéo', desc: 'Coupez, fusionnez et ajustez la vitesse.' },
      { icon: 'fas fa-magic', title: 'Effets Pro', desc: 'Bibliothèque complète d\'effets visuels.' },
      { icon: 'fas fa-music', title: 'Audio Qualité', desc: 'Mixage et synchronisation audio.' },
      { icon: 'fas fa-text-height', title: 'Texte & Anim', desc: 'Titres animés et typographie.' },
      { icon: 'fas fa-robot', title: 'IA Avancée', desc: 'Retrait d\'arrière-plan automatique.' },
      { icon: 'fas fa-cloud-upload-alt', title: 'Export 4K', desc: 'Export sans limite de durée.' }
    ];
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 animate-fade-in">
        {features.map((f, i) => (
          <div key={i} className="bg-card rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300">
            <i className={`${f.icon} text-3xl text-primary mb-4`}></i>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray">{f.desc}</p>
          </div>
        ))}
      </div>
    )
  }