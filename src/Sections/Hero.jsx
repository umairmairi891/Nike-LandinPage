import React, { useState, useEffect } from 'react'
import Button from '../Components/Buttons'
import { ArrowRight } from 'lucide-react'
import { shoes, statistics } from '../Constant'
import { bigShoe1 } from '../assets/images'
import {arrowRight} from '../assets/icons'
import ShoeCard from '../Components/ShoeCard'
import AOS from 'aos'
const Hero = () => {
  const [bigShoeImg, setBigShoeImg] = useState(bigShoe1);
  useEffect(()=>{
    AOS.init({
      duration:1500,
      once:false
    });
  },[])
  return (

    <section id='home' className='w-full flex xl:flex-row flex-col  flex-1 justify-start min-h-screen gap-10  '>
      <div className="px-10 relative pt-28 xl:w-2/5 flex flex-col justify-center items-start w-full" >

        <p className='text-xl font-montserrat text-coral-400'>Our new Collection</p>
        <h1 className='mt-10 font-palinquin font-bold sm:text-8xl text-[72px]'>
          <span className='xl:bg-white xl:whitespace-nowrap relative z-10 pr-10 '>New Arrival Shoes</span>
          <br />
          <span className='text-orange-700 inline-block mt-3'>Nike</span>   shoes
        </h1>
        <p className='font-montserrat text-slate-gray text-lg leading-8 mt-6 mb-14 sm:max-w-sm'>
          Discover stylish Nike arrivals, quality comfort, and innovation for
          your active life.
        </p>
        <Button label='shop Now' imgUrl={arrowRight} />
        <div className="flex justify-start items-start flex-wrap gap-16 mt-20 w-full">

          {statistics.map((stat) => (
            <div className=" ">
              <p className='text-4xl font-palanquin font-bold'>{stat.value}</p>
              <p className='leading-7 font-montserrat  text-slate-400'>{stat.name}</p>
            </div>
          ))}

        </div>

      </div>
      <div className="relative flex-1 flex justify-center items-center xl:min-h-screen py-40 bg-slate-200 bg-cover bg-center" data-aos='fade-in'>
        <img src={bigShoeImg} alt="" width={610}
          height={502}
          className='object-contain relative z-10'
        />
        <div className="absolute -bottom-11.5 z-10 flex gap-3 px-10 md:px-0 ">
        
          {shoes.map((shoe) => (
            <div key={shoe.img} className="p-6 flex bg-slate-400 hover:bg-transparent duration-200 gap-3 rounded-2xl cursor-pointer">
              <ShoeCard 
                imgURL={shoe}
                changeBigShoeImage={(shoe) => setBigShoeImg(shoe)}
                bigShoeImg={bigShoeImg} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero