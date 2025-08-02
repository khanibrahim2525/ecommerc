import React from 'react'
import Doining from '../img/range/dining.jpg'
import Living from '../img/range/living.jpg'

const Range = () => {
  return (
  
    <div className='max-w-screen-2xl mt-10  mx-auto px-6 py-2 bg-[#F5F5F5]' >
<div  className=' flex flex-col items-center mb-[3rem] ' >
    <h1 className='mt-0'
     style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 600,
            fontSize: "2.25rem",
            lineHeight: "4.0625rem",
             color: "black",
          }}>
Browse The Range
    </h1>
    <p  >  I love to shopmg this is huge  </p>
</div>

<div className='grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 gap-4 '>
  <div className='flex flex-col items-center justify-center bg-[#F5F5F5] p-4  rounded-lg shadow-lg'>
    <img src={Doining} alt="" className='rounded-2xl' />
    <p className='mt-3'>Dining</p>
    </div>  
    
   <div className='flex flex-col items-center justify-center bg-[#F5F5F5] p-4  rounded-lg shadow-lg'>
    <img src={Living } alt="" className='rounded-2xl' />
    <p className='mt-3'>Living</p>
    </div> 
<div className='flex flex-col items-center justify-center bg-[#F5F5F5] p-4  rounded-lg shadow-lg'>
    <img src={Living } alt="" className='rounded-2xl' />
    <p className='mt-3'>Bedroom</p>
    </div> 

</div>
    </div>
  )
}

export default Range