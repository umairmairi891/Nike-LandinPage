import React, { useEffect } from 'react'
import { reviews } from '../Constant'
import ReviewCard from '../Components/ReviewCard'
import AOS from 'aos'
const CustomerReview = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
    })
  }, [])
  return (
    <section className=' mt-24 '>
       <div className="" data-aos='fade-up'>

      <h2 className='text-4xl text-center font-palanquin'>What Our <span className='text-orange-700 '>Customer</span> Say? </h2>
      <p className="mt-4 m-auto text-xl text-center max-w-lg">        Hear genuine stories from our satisfied customers about their
        exceptional experiences with us.
      </p>
       </div>
      <div className="flex gap-10 flex-1 justify-evenly mt-24 flex-col md:flex-row ">
        {reviews.map((review, index) => (
          <ReviewCard key={index} imgURL={review.imgURL}
            name={review.customerName} rating={review.rating} feedback={review.feedback}
          />

        ))}
      </div>

    </section>
  )
}

export default CustomerReview