import Head from 'next/head'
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
  }