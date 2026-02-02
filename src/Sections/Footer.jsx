import React from 'react'
import { footerLogo } from "../assets/images";
import { copyrightSign } from "../assets/icons";
import { footerLinks, socialMedia } from '../Constant';

const Footer = () => {
  return (
    <footer className='bg-black flex flex-col w-full items-start py-10 mt-10 '>
      <div className="flex flex-col px-10">
        <div className="">
          <img src={footerLogo} alt="" width={150}
            height={46}
            className='w-20 h20' />
        </div>
          <p className='mt-6 text-base leading-7 font-montserrat text-white-400 sm:max-w-sm'>
            Get shoes ready for the new term at your nearest Nike store. Find
            Your perfect Size In Store. Get Rewards
          </p>

        <div className="flex justify-between gap-10 px-10 mt-10">
          {socialMedia.map((social) => (
            <div className="flex justify-center bg-white rounded-full w-12 h-12">
              <img src={social.src} alt="" width={30} height={30} />
            </div>
          ))}
        </div>
        <div className="flex justify-around flex-col md:flex-row mt-10 gap-10 px-6">
          {footerLinks.map((link) => (
            <div className="">
              <h2 className='text-white text-2xl font-[Roboto] font-bold'>{link.title}</h2>
              <ul className='text-white mt-5'>
                {link.links.map((li) => (
                  <li className='py-1 text-lg font-[Itel] hover:text-slate-400 cursor-pointer'>{li.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-center px-20 md:px-0  md:justify-around  w-full mt-5">
        <div className="text-white flex gap-3 items-center">
          <img src={copyrightSign} alt="" />
          <p>Copyright. All rights reserved.</p>
        </div>
        <p className='text-white'>Terms & Conditions</p>
      </div>
    </footer>
  )
}

export default Footer