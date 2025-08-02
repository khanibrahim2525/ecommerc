import React from 'react'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import AppRoutes from './component/AppRoutes'
import Range from './component/Range'
import Ourproduct from './component/Ourproduct'

const App = () => {
  return (
    <div className='m-0 min-h-screen p-0'>
    <Navbar/>
      <main className="flex-1">
     <AppRoutes/>
        </main>
        <Hero/>
        <Range/>
        <Ourproduct/>
      </div>
  )
}

export default App