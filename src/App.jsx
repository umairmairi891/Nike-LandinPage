import { useEffect, useState } from 'react'
import Navbar from './Components/Navbar'
import { Hero, PopularProducts, SuperQuality, Services, SpecialOffer, CustomerReview, Subscribe, Footer } from './Sections'
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
  useEffect(()=>{
    AOS.init({
      duration:1200,
    })
  },[])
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
