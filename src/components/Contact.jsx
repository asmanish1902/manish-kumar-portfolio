import React from 'react'
import { easeOut, motion } from 'framer-motion'
import { FaUser, FaEnvelope, FaPhoneAlt, FaCommentDots, FaLinkedin, FaTwitter, FaDribbble } from "react-icons/fa";
import { FaMapMarkerAlt, FaGithub } from "react-icons/fa";

const Contact = () => {
    return (
        <div>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                viewport={{ once: false, amount: 0.2 }}
                id="contact"
                className='py-20 bg-dark-100'
            >
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-4">
                        Get In
                        <span className='text-purple'> Touch</span></h2>
                    <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                        Feel free to reach out to me if you have any questions or would like to collaborate!
                    </p>

                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
                        {/* Contact Form */}
                        <div>
                            <form action="" className='space-y-6'>
                                <div>
                                    <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>

                                    <div className='relative'>
                                        <FaUser className='absolute left-4 top-1/2 -translate-y-1/2 text-purple' />
                                        <input
                                            type="text"
                                            id="name"
                                            className='w-full bg-dark-300 border border-dark-400 rounded-lg pl-12 pr-4 py-3 outline-none'
                                            placeholder='Your Name'
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="email" className='block text-gray-300 mb-2'>Your Email</label>

                                    <div className='relative'>
                                        <FaEnvelope className='absolute left-4 top-1/2 -translate-y-1/2 text-purple' />
                                        <input
                                            type="email"
                                            id="email"
                                            className='w-full bg-dark-300 border border-dark-400 rounded-lg pl-12 pr-4 py-3 outline-none'
                                            placeholder='Your Email'
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="contact" className='block text-gray-300 mb-2'>Your Contact</label>

                                    <div className='relative'>
                                        <FaPhoneAlt className='absolute left-4 top-1/2 -translate-y-1/2 text-purple' />
                                        <input
                                            type="number"
                                            id="contact"
                                            className='w-full bg-dark-300 border border-dark-400 rounded-lg pl-12 pr-4 py-3 outline-none'
                                            placeholder='Your Contact'
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className='block text-gray-300 mb-2'>Your Message</label>

                                    <div className='relative'>
                                        <FaCommentDots className='absolute left-4 top-4 text-purple' />
                                        <textarea
                                            id="message"
                                            className='w-full h-40 bg-dark-300 border border-dark-400 rounded-lg pl-12 pr-4 py-3 outline-none'
                                            placeholder='Your Message'
                                        >
                                        </textarea>
                                    </div>
                                </div>

                                <button type="submit" className='w-full bg-purple hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300'>
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Information */}

                        {/* <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="text-purple text-2xl mr-4">
                                    <FaMapMarkerAlt />
                                </div>

                                <div>
                                    <h3>Location</h3>
                                    <p>Shahadra, Delhi - 110053</p>
                                </div>
                            </div>
                        </div> */}

                        <div className='bg-dark-300 border border-dark-400 rounded-xl p-6 space-y-6'>

                            <div className='flex items-start gap-4'>
                                <div className='w-12 h-12 rounded-lg bg-purple/20 flex items-center justify-center'>
                                    <FaMapMarkerAlt className='text-purple text-xl' />
                                </div>

                                <div>
                                    <h4 className='font-semibold text-lg text-gray-300'>Location</h4>
                                    <p className='text-gray-400 mt-1'>Shahadra, Delhi-110053, India</p>
                                </div>
                            </div>

                            <div className='flex items-start gap-4'>
                                <div className='w-12 h-12 rounded-lg bg-purple/20 flex items-center justify-center'>
                                    <FaEnvelope className='text-purple text-xl' />
                                </div>

                                <div>
                                    <h4 className='font-semibold text-l text-gray-300'>Email</h4>
                                    <p className='text-gray-400 mt-1'>yourmail@gmail.com</p>
                                </div>
                            </div>

                            <div className='flex items-start gap-4'>
                                <div className='w-12 h-12 rounded-lg bg-purple/20 flex items-center justify-center'>
                                    <FaPhoneAlt className='text-purple text-xl' />
                                </div>

                                <div>
                                    <h4 className='font-semibold text-lg text-gray-300'>Phone</h4>
                                    <p className='text-gray-400 mt-1'>+91 XXXXX XXXXX</p>
                                </div>
                            </div>

                            <div className='pt-2'>
                                <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
                                <div className='flex space-x-4'>
                                    {/* Github */}
                                    <a href="https://github.com/asmanish1902" target="_blank" rel="noopener noreferrer"
                                        className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-gray-300 hover:bg-[#171515] hover:text-white transition duration-300'
                                    >
                                        <FaGithub className='text-3xl' />
                                    </a>

                                    {/* LinkedIn */}
                                    <a href="https://linkedin.com/in/asmanish1902" target="_blank" rel="noopener noreferrer"
                                        className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-colors duration-300'
                                    >
                                        <FaLinkedin className='text-3xl' />
                                    </a>

                                    {/* Twitter */}
                                    <a href="https://twitter.com/asmanish1902" target="_blank" rel="noopener noreferrer"
                                        className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-[#1DA1F2] hover:bg-[#1DA1F2] hover:text-white transition-colors duration-300'
                                    >
                                        <FaTwitter className='text-3xl' />
                                    </a>

                                    {/* Dribbble */}
                                    <a href="https://dribbble.com/asmanish1902" target="_blank" rel="noopener noreferrer"
                                        className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-[#EA4C89] hover:bg-[#EA4C89] hover:text-white transition-colors duration-300'
                                    >
                                        <FaDribbble className='text-3xl' />
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default Contact