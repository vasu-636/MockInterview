import React, { useState } from 'react'
import Form from './Components/Form'
import BlogList from './Components/BlogList'
import BlogDetails from './Components/BlogDetails'

export const App = () => {
  const [currentPage, setCurrentPage] = useState('form')
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [selectedBlog, setSelectedBlog] = useState(null)

  const handleBlogSubmitted = () => {
    setRefreshTrigger(prev => prev + 1)
    setCurrentPage('blogs')
  }

  const handleReadMore = (blog) => {
    setSelectedBlog(blog)
    setCurrentPage('details')
  }

  return (
    <div>
      {/* Navigation */}
      <nav className='bg-linear-to-r from-purple-600 to-blue-600 text-white p-4 shadow-lg'>
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>Blog Platform</h1>
          <div className='flex gap-4'>
            <button
              onClick={() => setCurrentPage('form')}
              className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
                currentPage === 'form'
                  ? 'bg-white text-purple-600'
                  : 'hover:bg-white hover:bg-opacity-20'
              }`}
            >
              Submit Blog
            </button>
            <button
              onClick={() => setCurrentPage('blogs')}
              className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
                currentPage === 'blogs' || currentPage === 'details'
                  ? 'bg-white text-purple-600'
                  : 'hover:bg-white hover:bg-opacity-20'
              }`}
            >
              View All Blogs
            </button>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      {currentPage === 'form' && <Form onBlogSubmitted={handleBlogSubmitted} />}
      {currentPage === 'blogs' && (
        <BlogList refreshTrigger={refreshTrigger} onReadMore={handleReadMore} />
      )}
      {currentPage === 'details' && (
        <BlogDetails blog={selectedBlog} onBack={() => setCurrentPage('blogs')} />
      )}
    </div>
  )
}
