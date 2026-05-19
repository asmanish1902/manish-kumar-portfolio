import { menu } from 'framer-motion/client';
import React, { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'

const Navbar = () => {
    const [menuIsOpen, setMenuIsOpen] = useState(false);
    return (
        <nav className='fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg'>
            <div className="container mx-auto flex items-center justify-between">
                <div>
                    <a href="#" className='text-3xl font-bold text-white'>
                        Manish <span className='text-purple'>Kumar</span>
                        <div className="w-4 h-4 bg-purple rounded-full"></div>
                    </a>
                </div>
                <div className="hidden md:flex space-x-10">
                    <a href="#home" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Home</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>
                    <a href="#about" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>About</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>
                    <a href="#skills" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Skills</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>
                    <a href="#projects" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Projects</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>
                    <a href="#experience" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Experience</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>
                    <a href="#contact" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Contact</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>
                </div>

                {/* mobile menu */}
                <div className='md:hidden'>
                    {
                        menuIsOpen ?
                            <FaXmark className='text-2xl cursor-pointer' onClick={() => setMenuIsOpen(!menuIsOpen)} /> :
                            <FaBars className='text-2xl cursor-pointer' onClick={() => setMenuIsOpen(!menuIsOpen)} />
                    }
                </div>
            </div>

            {/* mobile menu content */}

            {menuIsOpen && (
                <div className='md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex flex-col space-y-5 text-center justify-center-safe'>
                    <a onClick={() => setMenuIsOpen(!menuIsOpen)} href="#home" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Home</span>
                    </a>
                    <a onClick={() => setMenuIsOpen(!menuIsOpen)} href="#about" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>About</span>
                    </a>
                    <a onClick={() => setMenuIsOpen(!menuIsOpen)} href="#skills" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Skills</span>
                    </a>
                    <a onClick={() => setMenuIsOpen(!menuIsOpen)} href="#projects" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Projects</span>
                    </a>
                    <a onClick={() => setMenuIsOpen(!menuIsOpen)} href="#experience" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Experience</span>
                    </a>
                    <a onClick={() => setMenuIsOpen(!menuIsOpen)} href="#contact" className='relative text-white/80 transition-duration-300 hover:text-purple group'>
                        <span>Contact</span>
                    </a>
                </div>
            )}


        </nav >
    )
}

export default Navbar