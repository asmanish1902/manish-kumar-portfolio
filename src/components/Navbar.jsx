import React, { useState } from 'react'
import { Link } from 'react-scroll'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'

const Navbar = () => {

    const [menuIsOpen, setMenuIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Projects', to: 'projects' },
        { name: 'Experience', to: 'experiences' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav className='fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg'>

            <div className="container mx-auto flex items-center justify-between">

                {/* Logo */}
                <div>
                    <a href="#" className='text-3xl font-bold text-white'>
                        Manish <span className='text-purple'>Kumar</span>
                        <div className="w-4 h-4 bg-purple rounded-full"></div>
                    </a>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-10">

                    {
                        navLinks.map((link, index) => (

                            <Link
                                key={index}
                                to={link.to}
                                spy={true}
                                smooth={true}
                                offset={-80}
                                duration={500}
                                activeClass="active"
                                className='relative text-white/80 transition-all duration-300 hover:text-purple group cursor-pointer'
                            >

                                <span>{link.name}</span>

                                <span className='absolute left-0 -bottom-1 h-0.5 bg-purple transition-all duration-300 w-0 group-hover:w-full group-[.active]:w-full'></span>

                            </Link>

                        ))
                    }

                </div>

                {/* Mobile Menu Button */}
                <div className='md:hidden text-white'>

                    {
                        menuIsOpen ?

                            <FaXmark
                                className='text-2xl cursor-pointer'
                                onClick={() => setMenuIsOpen(false)}
                            />

                            :

                            <FaBars
                                className='text-2xl cursor-pointer'
                                onClick={() => setMenuIsOpen(true)}
                            />
                    }

                </div>

            </div>

            {/* Mobile Menu */}

            {
                menuIsOpen && (

                    <div className='md:hidden mt-4 bg-dark-300 rounded-lg p-6 flex flex-col space-y-6 text-center'>

                        {
                            navLinks.map((link, index) => (

                                <Link
                                    key={index}
                                    to={link.to}
                                    spy={true}
                                    smooth={true}
                                    offset={-80}
                                    duration={500}
                                    activeClass="text-purple"
                                    onClick={() => setMenuIsOpen(false)}
                                    className='text-white/80 hover:text-purple transition-all duration-300 cursor-pointer text-lg'
                                >
                                    {link.name}
                                </Link>

                            ))
                        }

                    </div>

                )
            }

        </nav>
    )
}

export default Navbar