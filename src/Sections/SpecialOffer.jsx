import React, { useEffect } from 'react'
import Button from '../Components/Buttons';
import { offer } from '../assets/images';
import AOS from 'aos'
const SpecialOffer = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
    })
  }, [])
  return (
    <section className='flex  md:flex-row flex-col-reverse p-5 mt-10 justify-around w-full '>
      <div className="mt-10 md:mt-0" data-aos='fade-up'>
        <img src={offer} alt="Special Offer image" width={500} />
      </div>
      <div className="" data-aos='fade-up'>
        <h2 className='text-4xl font-palanquin font-bold'>
          <span className='text-orange-700'>Special </span>
          Offer
        </h2>        <p className="mt-5  text-lg text-gray-400 max-w-lg">          Embark on a shopping journey that redefines your experience with
          unbeatable deals. From premier selections to incredible savings, we
          offer unparalleled value that sets us apart.
        </p>
        <p className="mt-5 text-lg text-gray-400 max-w-4xl">          Navigate a realm of possibilities designed to fulfill your unique
          desires, surpassing the loftiest expectations. Your journey with us is
          nothing short of exceptional.
        </p>
        <div className="mt-5">
          <Button label='Special Offer' className='' />
        </div>
      </div>

    </section>
  )
}

export default SpecialOffer;