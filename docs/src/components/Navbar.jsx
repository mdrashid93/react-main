import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full px-20 py-8 flex justify-between items-center'>
      <div></div>
      <div className='links flex gap-12'>
        {["services","our works","aboutus","insights","contact"].map((item,index)=>(
            <a key={index} className={`text-md capitalize font-light $ {index===4 &&"ml-32"}`}></a>
        ))}
      </div>
    </div>
  )
}

export default Navbar
