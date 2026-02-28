import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const BlogList = ({ refreshTrigger }) => {
    const [blogs, setBlogs] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchBlogs()
    }, [refreshTrigger])

    const fetchBlogs = async () => {
        try {
            setLoading(true)
            const response = await axios.get('http://localhost:3000/blogs')
            setBlogs(response.data)
            setError('')
        } catch (err) {
            console.error('Error fetching blogs:', err)
            setError('Error fetching blogs. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    // selected category for client-side filtering
    const [selectedCategory, setSelectedCategory] = useState('')

    // derive filtered list based on selected category
    const filteredBlogs = selectedCategory
        ? blogs.filter((b) => b.categories === selectedCategory)
        : blogs

    if (loading) {
        return <div className='text-center py-8 text-xl text-purple-800'>Loading blogs...</div>
    }

    return (
        <div className='bg-linear-to-br from-blue-50 to-purple-100 min-h-screen py-8'>
            <h1 className='text-center text-6xl py-2 text-purple-800 font-bold'>All Blogs</h1>
            {error && <div className='text-center text-red-600 mb-4 font-medium'>{error}</div>}
            <div className='max-w-7xl mx-auto px-4 mb-6 flex justify-end'>
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className='bg-white border border-gray-300 rounded-md px-3 py-2 text-sm'
                >
                    <option value=''>All Categories</option>
                    {Array.from(new Set(blogs.map((b) => b.categories).filter(Boolean))).map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>
            {filteredBlogs.length === 0 ? (
                <div className='text-center py-8 text-lg text-gray-600'>No blogs found for selected category.</div>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto max-w-7xl px-4 py-8'>
                    {filteredBlogs.map((blog) => (
                        <div key={blog._id || blog.id} className='bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300'>
                            <div className='h-48 overflow-hidden'>
                                <img 
                                    src={blog.image} 
                                    alt={blog.title} 
                                    className='w-full h-full object-cover hover:scale-105 transition duration-300'
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x200?text=No+Image' }}
                                />
                            </div>
                            <div className='p-6'>
                                <div className='mb-2'>
                                    <span className='inline-block bg-linear-to-r from-purple-600 to-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full'>
                                        {blog.categories}
                                    </span>
                                </div>
                                <h2 className='text-xl font-bold text-gray-800 mb-2 truncate'>{blog.title}</h2>
                                <p className='text-sm text-gray-600 mb-4'>
                                    <span className='font-medium'>By:</span> {blog.name}
                                </p>
                                <p className='text-gray-700 text-sm line-clamp-3 mb-4'>
                                    {blog.message}
                                </p>
                                <Link
                                    to={`/blogs/${blog._id || blog.id}`}
                                    className='w-full inline-block text-center bg-linear-to-r from-purple-600 to-blue-600 text-white font-medium py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition duration-200'
                                >
                                    Read More
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default BlogList
