import { useState } from 'react'
import Navbar from './Components/Navbar'
import { Hero, PopularProducts, SuperQuality, Services, SpecialOffer, CustomerReview, Subscribe, Footer } from './Sections'

function App() {
  return (
    <>

      <main className="relative">
        <Navbar />
        <section>
          <Hero />
        </section>
        <section>
          <PopularProducts />
        </section>
        <section>
          <SuperQuality />
        </section>
        <section>
          <Services />
        </section>
        <section>
          <SpecialOffer />
        </section>
        <section>
          <CustomerReview />
        </section>
        <section>
          <Subscribe />
        </section>
        <section>
          <Footer />
        </section>
      </main>
    </>
  )
}

export default App
