import React from 'react'
import { star } from '../assets/icons'

const ReviewCard = ({imgURL , name, rating, feedback}) => {
  return (
    <div className='flex flex-col  justify-center  items-center'>
        <img src={imgURL} alt={name}         className='rounded-full object-cover w-30 h-30 '
 />
       <p className='mt-6 max-w-sm  px-5 md:px-0 text-center info-text'>{feedback}</p>

        <div className="flex gap-3 mt-4">
            <img src={star}  />
            <p>{rating}</p>
        </div>
              <h3 className='mt-1 font-palanquin text-3xl text-center font-bold'>
        {name}
      </h3>

    </div>
  )
}

export default ReviewCard