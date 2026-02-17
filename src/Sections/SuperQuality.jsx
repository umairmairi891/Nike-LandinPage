import React,{useEffect} from 'react'
import Button from '../Components/Buttons'
import { shoe8 } from '../assets/images'
import AOS from 'aos'
const SuperQuality = () => {
  useEffect(()=>{
    AOS.init({
      duration:1200,
    })
  },[])
  return (
    <section className='flex flex-col w-full justify-between md:flex-row px-10 gap-10 mt-10'>
      <div className="flex flex-col max-w-lg p-5 mt-10" data-aos='fade-up'>
        <h2 className='font-palanquin capitalize text-4xl lg:max-w-lg font-bold'>
          We Provide You
          <span className='text-orange-700'> Super </span>
          <span className='text-orange-700'>Quality </span> Shoes
        </h2>
        <p className="mt-5  text-lg text-gray-400 max-w-lg">          Ensuring premium comfort and style, our meticulously crafted footwear
          is designed to elevate your experience, providing you with unmatched
          quality, innovation, and a touch of elegance.
        </p>
        <p className="mt-5 text-lg text-gray-400 max-w-4xl">          Our dedication to detail and excellence ensures your satisfaction
        </p>
        <div className="mt-5">
          <Button label='Product'  className='' />

        </div>
      </div>
      <div className="" data-aos='fade-up'>
        <img src={shoe8} alt="" className='object-contain bg-cover' />
      </div>
    </section>
  )
}

export default SuperQuality