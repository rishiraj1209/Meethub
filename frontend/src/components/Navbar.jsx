import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center py-8 px-2 md:px-12'>
      <h1 className='font-bold sm:text-lg md:text-2xl lg:text-4xl text-white text-shadow-md'>MeetSpace</h1>
      <div className='flex items-center gap-4 md:gap-8 text-white md:font-semibold text-sm md:text-base lg:text-lg'>
        <button className='hover:scale-105 transition-all duration-300 cursor-pointer'>Join as Guest</button>
        <button className='hover:scale-105 transition-all duration-300 cursor-pointer'>Register</button>
        <button className='px-4 py-1 rounded-lg bg-amber-600 shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300'>Login</button>
      </div>
    </nav>
  )
}

export default Navbar
