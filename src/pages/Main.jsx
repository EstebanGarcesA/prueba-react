import React from 'react'
import HeaderHero from '../components/HeaderHero'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'
import Card from '../components/Card'

function Main() {
  return (
    <div className="page-layout">
      <header>
        <HeaderHero />
      </header>
      <main className="main-with-sidebar">
        <Sidebar />
        <div className="main-content">
          <h1>Welcome to My Website</h1>
          <p>This is the main content of the website.</p>
          <div className="cards-grid">
            <Card title="Card 1" text="Contenido de prueba de la tarjeta 1." />
            <Card title="Card 2" text="Contenido de prueba de la tarjeta 2." />
            <Card title="Card 3" text="Contenido de prueba de la tarjeta 3." />
          </div>
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  )
}

export default Main