import React,{useEffect} from 'react'
import Button from '../Components/Buttons'
import AOS from 'aos'
const Subscribe = () => {
  useEffect(()=>{
    AOS.init({
      duration:1200,
    })
  },[])
  return (
    <section className='flex flex-col mt-10 justify-between gap-10 items-center'>

      <h3 className='text-4xl leading-17 px-5 md:px-0 lg:max-w-md font-palanquin font-bold' data-aos='fade-up'>
        Sign Up for
        <span className='text-orange-700'> Updates </span>& Newsletter
      </h3>
      <div className=" flex lg:max-w-[40%] w-full justify-around items-center gap-5 p-2.5 sm:border sm:border-slate-400 rounded-full" data-aos='fade-up'>
        <input type='text' placeholder='subscribe@nike.com' className='input' />
        <div className='flex justify-end items-center max-sm:w-full'>
          <Button label='Sign Up' fullWidth />
        </div>

      </div>

    </section>
  )
}

export default Subscribe