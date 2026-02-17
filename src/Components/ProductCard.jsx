import { Star } from "lucide-react"
import { useEffect } from "react";
import AOS from 'aos'
import 'aos/dist/aos.css';


const ProductCard = ({img, rating, price,title}) => {
  useEffect(()=>{
    AOS.init({
      duration:1000,
    })
  },[])
  return (
       <div className="flex flex-col shadow-2xl p-4 rounded items-start justify-start w-full scale-100 hover:scale-110 duration-300 cursor-pointer" data-aos='fade-up'>
        <img src={img} alt={title} className="w-70.5 h-70.5 align-center" />
        <p className="mt-5 flex text-lg "><span><Star className="mr-4 fill-yellow-500 text-yellow-400"/></span>{rating}</p>
        <h2 className="py-2 text-lg font-[Itel] font-semibold">Price : {price}</h2>
        <p className="py-2 text-xl font-bold font-[Lato]">{title}</p>
       </div>
    
  )
}

export default ProductCard