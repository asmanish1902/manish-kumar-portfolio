import React from 'react'

const ProjectCard = ({ project }) => {
    return (
        <div className='bg-dark-300 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300 cursor-pointer'>
            <img src={project.image} alt={project.title} className='w-full h-60 object-cover' />
            <div className='p-6'>
                <h3 className='text-xl font-semibold mb-2'>{project.title}</h3>
                <p className='text-gray-400'>{project.description}</p>
                <div className='flex flex-wrap gap-2 mt-4 mb-4'>
                    {
                        project.tech.map((tech, index) => (
                            <span key={index} className='text-sm bg-dark-400 text-gray-300 px-3 py-1 rounded-full'>{tech}</span>
                        ))
                    }
                </div>
                <div className="flex gap-2">
                    <a className='flex-1 text-center px-4 py-2 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300' href="#">View Demo</a>
                    <a className='flex-1 text-center px-4 py-2 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300' href="#">View Code</a>
                </div>
            </div>
        </div>
    )
}

export default ProjectCard