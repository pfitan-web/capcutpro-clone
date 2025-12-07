export default function Hero() {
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
  }