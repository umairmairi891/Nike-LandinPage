import React from 'react'
import ServiceCard from '../Components/ServiceCard'
import { services } from '../Constant'

const Services = () => {
  return (
    <section className='flex flex-col justify-center   flex-wrap mt-10 gap-10'>
      <div className="flex gap-10 flex-col lg:flex-row justify-center items-center px-10  ">
        {services.map((product)=>(
        <ServiceCard key={product.label} imgURL={product.imgURL} label={product.label} desp={product.subtext} />
        ))}
      </div>
    </section>
  )
}

export default Services