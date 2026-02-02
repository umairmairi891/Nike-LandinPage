import React from 'react'

const ShoeCard = ({ imgURL, changeBigShoeImage, bigShoeImg }) => {
    const handleClick=()=>{
        if(bigShoeImg!==imgURL.bigShoe){
            changeBigShoeImage(imgURL.bigShoe)
        }
    }
    return (
        <div className={`border-2 rounded-xl ${bigShoeImg===imgURL.bigShoe ? 'border-coral-red':'border-transparent'} cursor-pointer`} onClick={handleClick}>
            <div className="flex justify-center items-center bg-card bg-center bg-cover rounded-xl w-10 sm:w-40 p-1 sm:p-4">
                <img           src={imgURL.thumbnail}
          alt='shoe colletion'
          width={150}
          height={103.34}
          className='object-contain'

                />
            </div>

        </div>
    )
}

export default ShoeCard