import React from 'react'

const Button = ({ label, imgUrl }) => {
  return (
    
    <button className='px-7 py-3 bg-orange-700 text-white rounded-full flex justify-center items-center font-bold font-montserrat gap-6 '>
      {label} 
      {imgUrl &&(<img src={imgUrl} alt="ArrowRight" className='ml-2 rounded-full  bg-white w-10 h-10' 
      />
      )
      }
    </button>

  )
}

export default Button;