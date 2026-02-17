import React, { useEffect } from 'react'
import { star } from '../assets/icons'
import AOS from 'aos'
const ReviewCard = ({ imgURL, name, rating, feedback }) => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
    })
  }, [])
  return (
    <div className='flex flex-col delay-300 duration-600 taos:translate-y-full taos:opacity-0  justify-center  items-center' data-aos='fade-up'>
      <img src={imgURL} alt={name} className='rounded-full object-cover w-30 h-30 '
      />
      <p className='mt-6 max-w-sm  px-5 md:px-0 text-center info-text'>{feedback}</p>
      <div className="flex gap-3 mt-4">
        <img src={star} />
        <p>{rating}</p>
      </div>
      <h3 className='mt-1 font-palanquin text-3xl text-center font-bold'>
        {name}
      </h3>

    </div>
  )
}

export default ReviewCard