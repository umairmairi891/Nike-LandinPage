import React from 'react'
import Button from '../Components/Buttons'
const Subscribe = () => {
  return (
    <section className='flex flex-col mt-10 justify-between gap-10 items-center'>

      <h3 className='text-4xl leading-17 px-5 md:px-0 lg:max-w-md font-palanquin font-bold'>
        Sign Up for
        <span className='text-orange-700'> Updates </span>& Newsletter
      </h3>
      <div className=" flex lg:max-w-[40%] w-full  items-center gap-5 p-2.5 sm:border sm:border-slate-400 rounded-full">
        <input type='text' placeholder='subscribe@nike.com' className='input' />
        <div className='flex justify-end items-center max-sm:w-full'>
          <Button label='Sign Up' fullWidth />
        </div>

      </div>

    </section>
  )
}

export default Subscribe