import React from 'react'
import { navLinks } from "../Constant/index";
import { headerLogo } from "../assets/images";

import { Menu } from 'lucide-react'
const Navbar = () => {
  return (
    <header className='w-full rounded-2xl py-3 bg-slate-100 '>
      <nav className='flex justify-between items-center px-10 md:px-20'>
        <img src={headerLogo} alt="NikeLogo" width={129} height={29} />
        <ul className='md:flex  gap-16 hidden'>
        {navLinks.map((item)=>(
           <li key={item.label}>
            <a className='cursor-pointer hover:border-b-2 border-black hover:duration-100 hover:text-red-950 ' href={item.href}>
              {item.label}
            </a>
           </li>
        ))}
        
        </ul>
        <div className='flex gap-2 text-lg leading-normal font-medium font-montserrat max-lg:hidden wide:mr-24'>
          <a href='/'>Sign in</a>
          <span>/</span>
          <a href='/'>Explore now</a>
        </div>
        <Menu className='w-6 h-6 bock md:hidden' />
      </nav>
    </header>
  )
}

export default Navbar