import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const BlogDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [blog, setBlog] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                setLoading(true)
                const res = await axios.get(`http://localhost:3000/blogs/${id}`)
                setBlog(res.data)
                setError('')
            } catch (err) {
                console.error('Error fetching blog:', err)
                setError('Error fetching blog. Please try again.')
            } finally {
                setLoading(false)
            }
        }
        fetchBlog()
    }, [id])

    if (loading) return <div className='text-center py-8 text-xl text-purple-800'>Loading...</div>
    if (error) return <div className='text-center text-red-600 py-8'>{error}</div>
    if (!blog) return <div className='text-center py-8'>Blog not found.</div>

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
                        onClick={() => navigate('/blogs')}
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
