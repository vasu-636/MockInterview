import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Form from './Components/Form'
import BlogList from './Components/BlogList'
import BlogDetails from './Components/BlogDetails'

export const App = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleBlogSubmitted = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <BrowserRouter>
      <nav className='bg-linear-to-r from-purple-600 to-blue-600 text-white p-4 shadow-lg'>
        <div className='max-w-7xl mx-auto flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>Blog Platform</h1>
          <div className='flex gap-4'>
            <NavLink
              to='/submit'
              className={({ isActive }) => `px-4 py-2 rounded-lg font-medium transition duration-200 ${isActive ? 'bg-white text-purple-600' : 'hover:bg-white hover:bg-opacity-20'}`}
            >
              Submit Blog
            </NavLink>
            <NavLink
              to='/blogs'
              className={({ isActive }) => `px-4 py-2 rounded-lg font-medium transition duration-200 ${isActive ? 'bg-white text-purple-600' : 'hover:bg-white hover:bg-opacity-20'}`}
            >
              View All Blogs
            </NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path='/' element={<Navigate to='/blogs' replace />} />
        <Route path='/submit' element={<Form onBlogSubmitted={handleBlogSubmitted} />} />
        <Route path='/blogs' element={<BlogList refreshTrigger={refreshTrigger} />} />
        <Route path='/blogs/:id' element={<BlogDetails />} />
      </Routes>
    </BrowserRouter>
  )
}
