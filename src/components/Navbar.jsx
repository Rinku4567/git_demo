import React from 'react'

const Navbar = () => {
  return (
    < >
    <div className='h-10 bg-blue-200'>
        <ul className='flex gap-5 pt-2 ps-5 text-md font-bold font-serif'>
        <li className='cursor-pointer'>Home</li>
        <li className='cursor-pointer'>About</li>
        <li className='cursor-pointer'>Services</li>
        <li className='cursor-pointer'>Contact</li>
      </ul>
    </div>
     
    </>
  )
}

export default Navbar
