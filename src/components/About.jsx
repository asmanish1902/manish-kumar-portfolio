import React from 'react'
import { easeOut, motion } from 'framer-motion'
import { aboutInfo, assets } from '../assets/assets'

const About = () => {
    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                viewport={{ once: true }}
                id='about'
                className='py-20 bg-dark-200'
            >
                <div className="container mx-0 px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
                        About
                        <span className='text-purple'> Me</span>
                    </h2>
                    <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
                        Get to know more about me, my skills, and my passion for development, as I share my journey and experiences in the world of coding.
                    </p>


                    <div className='flex flex-col md:flex-row items-center gap-12'>
                        <div className='md:w-1/2 rounded-2xl overflow-hidden'>
                            <motion.img
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.9, ease: 'easeOut' }}
                                viewport={{ once: false, amount: 0.2 }}
                                src={assets.profileImg}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* content */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                            viewport={{ once: false, amount: 0.2 }}
                            className="md:w-1/2"
                        >
                            <div className="rounded-2xl p-8">
                                <h3 className="text-2xl font-semibold mb-6">My Journey</h3>

                                <p className="text-gray-300 mb-6 leading-relaxed">
                                    I'm a passionate Full Stack Developer with 4.5 years of experience in building scalable and responsive web applications. My programming journey started with C and Java, where I learned core programming and problem-solving concepts. Later, I moved into web development with HTML, CSS, JavaScript, and PHP for backend development, eventually working with frameworks like Laravel and CodeIgniter along with Node.js for server-side applications.

                                    I have worked on ecommerce platforms, import-export systems, REST APIs, admin panels, and business applications with complex logic and large datasets. I also work with React, Bootstrap, Tailwind CSS, MySQL, MongoDB, Redis caching, API integrations, and performance optimization to build modern and efficient applications.
                                </p>

                                <p className="text-gray-300 mb-12 leading-relaxed">
                                    Along with development, I’m continuously exploring DevOps and deployment technologies to strengthen my full stack development skills. I’m learning Linux, Docker, Nginx, CI/CD pipelines, cloud deployment, and server management to better understand production workflows and complete application architecture. I believe in continuous learning and pushing the boundaries of what’s possible on the web while building efficient, scalable, and impactful digital solutions.
                                </p>

                                {/* cards */}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {
                                        aboutInfo.map((item, index) => (
                                            <div key={index} className='bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer'>
                                                <div className='text-purple text-4xl mb-4'>
                                                    <item.icon />

                                                </div>
                                                <h3 className='text-xl font-semibold mb-3'>{item.title}</h3>
                                                <p className='text-gray-400'>{item.description}</p>
                                            </div>
                                        ))
                                    }
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>




            </motion.div>
        </>
    )
}

export default About