export default function Header() {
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
  }