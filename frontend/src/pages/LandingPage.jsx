import React from 'react'
import Navbar from '../components/Navbar'

const LandingPage = () => {
  return (
    <div className='relative h-screen w-full'>
      <img className='absolute h-full w-full object-cover -z-50' src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=911&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="bg-image" />
      <Navbar/>
      <div className='max-w-6xl mx-auto flex flex-col lg:flex-row items-center max-lg:space-y-20 lg:justify-between px-12 mt-20'>
        <div className='text-white text-center lg:text-start'>
            <h2 className='font-semibold text-4xl'><span className='text-amber-600'>Connect</span> with your <br/> Loved Ones</h2>
            <p className='text-neutral-100 font-medium text-lg my-4'>Cover a distance by meetspace video calling</p>
            <button className='px-4 py-1 rounded-lg bg-amber-600 shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300'>Get Started</button>
        </div>
        <img  src="/mobile.png" alt="moblie image" />
      </div>
    </div>
  )
}

export default LandingPage
