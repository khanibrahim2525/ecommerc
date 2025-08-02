import React from 'react'
import { Link} from 'react-router-dom';
const Navbar = () => {
  return (
        <nav >
      <div className='flex w-full px-3 py-4 md:py-3 items-center
       justify-between mx-auto   '>
       
          <div className='flex'>
             <p>iii</p>
            <Link to="/">MyStore</Link>
          </div>
      
          <div className='flex gap-[2.5rem]'>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className='flex justify-between items-center gap-3'>
            <button>icon 1</button>
            <button>icon 1</button>
            <button>icon 1</button>
            <button>icon 1</button>
          </div>
      </div>
    </nav>
  )
}

export default Navbar