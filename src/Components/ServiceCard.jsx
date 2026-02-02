import React from 'react'

const ServiceCard = ({imgURL, label, desp}) => {
  return (
        <div className='flex-1 shadow-2xl  sm:w-87 sm:min-w-87 w-full rounded-[20px]  px-10 py-16'>
      <div className='w-11 h-11 flex justify-center items-center bg-orange-700 rounded-full'>
        <img src={imgURL} alt={label} width={24} height={24} />
      </div>
      <h3 className='mt-5 font-palanquin text-3xl leading-normal font-bold'>
        {label}
      </h3>
      <p className='mt-3 wrap-break-words font-montserrat text-lg leading-normal text-slate-gray'>
        {desp}
      </p>
    </div>
  )
}

export default ServiceCard