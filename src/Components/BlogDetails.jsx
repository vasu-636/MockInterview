import React from 'react'

const BlogDetails = ({ blog, onBack }) => {
    if (!blog) return null

    return (
        <div className='bg-linear-to-br from-blue-50 to-purple-100 min-h-screen py-8'>
            <div className='max-w-3xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden'>
                <div className='h-64 overflow-hidden'>
                    <img
                        src={blog.image}
                        alt={blog.title}
                        className='w-full h-full object-cover'
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/800x400?text=No+Image' }}
                    />
                </div>
                <div className='p-6'>
                    <div className='mb-4'>
                        <span className='inline-block bg-linear-to-r from-purple-600 to-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full'>
                            {blog.categories}
                        </span>
                    </div>
                    <h1 className='text-3xl font-bold text-gray-800 mb-2'>{blog.title}</h1>
                    <p className='text-sm text-gray-600 mb-4'>
                        <span className='font-medium'>By:</span> {blog.name}
                    </p>
                    <p className='text-gray-700 text-base whitespace-pre-line'>{blog.message}</p>
                    <button
                        onClick={onBack}
                        className='mt-6 bg-linear-to-r from-purple-600 to-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:from-purple-700 hover:to-blue-700 transition duration-200'
                    >
                        ← Back to list
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BlogDetails
