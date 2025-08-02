import React from 'react'

const Productcart = ({img, discount, name, category, newPrice, }) => {
  return (
    <div>
  <div className="shadow-lg p-3"> 
          <div className="flex items-start"> 
            <img src={img} alt={name} className="w-full h-auto "
            />
            <div className="bg-red-400 rounded-full w-12 h-12 
            flex items-center justify-center 
             text-white font-bold -ml-16 mt-4">
              {discount}
            </div>
          </div>
          <div className="mt-2 px-2">
            <h1 className=" font-bold " >{name}</h1>
            <p className="font-light text-gray-400 text-[0.7rem]">{category}</p>
            <h1 className="font-bold">Tk:{newPrice}</h1>
          </div>
        </div>
         

    </div>
  )
}

export default Productcart