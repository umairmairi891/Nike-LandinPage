import React,{useEffect} from 'react'
import { products } from '../Constant'
import ProductCard from '../Components/ProductCard'
import AOS from 'aos'
const PopularProducts = () => {
  useEffect(()=>{
    AOS.init({
      duration:1200,
    })
  },[])
  return (
    <section id='product' className='pt-20 mt-10  mb-10 px-10  '>
      <div className="flex flex-col justify-start gap-5" data-aos='fade-up'>
        <h2 className='text-4xl font-bold font-palanquin text-red-950'>Our <span className='text-orange-700'>Popular</span> Products</h2>
        <p className="mt-2 sm:max-w-2xl leading-7 text-slate-400 text-lg ">Experience top-notch quality and style with our sought-after
          selections. Discover a world of comfort, design, and value
        </p>
      </div>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-center items-center gap-10 ">
        {products.map((product) => (
          <ProductCard img={product.imgURL} rating={product.rating} price={product.price} title={product.name} />
        ))}
      </div>
    </section>
  )
}

export default PopularProducts