import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Form = ({ onBlogSubmitted }) => {
    const [formData, setFormData] = useState({
        title: '',
        name: '',
        categories: '',
        image: '',
        message: ''
    })

    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const validateForm = () => {
        const newErrors = {}

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required'
        } else if (formData.title.trim().length < 3) {
            newErrors.title = 'Title must be at least 3 characters'
        }
        if (!formData.name.trim()) {
            newErrors.name = 'Blogger name is required'
        }
        if (!formData.categories) {
            newErrors.categories = 'Please select a category'
        }
        if (!formData.image.trim()) {
            newErrors.image = 'Image URL is required'
        } else if (!/^https?:\/\/.+/.test(formData.image)) {
            newErrors.image = 'Please enter a valid URL'
        }
        if (!formData.message.trim()) {
            newErrors.message = 'Message is required'
        } else if (formData.message.trim().length < 3) {
            newErrors.message = 'Message must be at least 3 characters'
        }

        return newErrors
    }

    const handleChange = (e) => {
        const { id, value } = e.target
        setFormData(prev => ({
            ...prev,
            [id]: value
        }))
        if (errors[id]) {
            setErrors(prev => ({
                ...prev,
                [id]: ''
            }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const newErrors = validateForm()

        if (Object.keys(newErrors).length === 0) {
            setLoading(true)
            setServerError('')
            try {
                const response = await axios.post('http://localhost:3000/blogs', formData)
                console.log('Blog posted successfully:', response.data)
                setSubmitted(true)
                setFormData({ title: '', name: '', categories: '', image: '', message: '' })
                if (onBlogSubmitted) onBlogSubmitted()
                // navigate to blogs list after successful submit
                navigate('/blogs')
                setTimeout(() => setSubmitted(false), 3000)
            } catch (error) {
                console.error('Error posting blog:', error)
                setServerError(error.response?.data?.message || 'Error posting blog. Please try again.')
            } finally {
                setLoading(false)
            }
        } else {
            setErrors(newErrors)
        }
    }

    return (
        <div className='bg-linear-to-br from-blue-50 to-purple-100 min-h-screen py-8'>
            <h1 className='text-center text-6xl py-2 text-purple-800 font-bold'>Form for Blog : </h1>
            {submitted && <div className='text-center text-green-600 mb-4 font-medium'>Form submitted successfully!</div>}
            {serverError && <div className='text-center text-red-600 mb-4 font-medium'>{serverError}</div>}
            <form className='mx-auto px-50 py-6' onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title" className="block mb-2.5 text-sm font-medium text-heading">Title Of Blog : </label>
                    <input type="text" id="title" value={formData.title} onChange={handleChange} className={`bg-neutral-secondary-medium border ${errors.title ? 'border-red-500' : 'border-default-medium'} text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-2.5 py-2 shadow-xs placeholder:text-body`} placeholder="" />
                    {errors.title && <p className='text-red-500 text-xs mt-1'>{errors.title}</p>}
                </div>
                <div>
                    <label htmlFor="name" className="block mb-2.5 text-sm font-medium text-heading">Blogger Name: </label>
                    <input type="text" id="name" value={formData.name} onChange={handleChange} className={`bg-neutral-secondary-medium border ${errors.name ? 'border-red-500' : 'border-default-medium'} text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body`} placeholder="" />
                    {errors.name && <p className='text-red-500 text-xs mt-1'>{errors.name}</p>}
                </div>
                <div>
                    <label htmlFor="categories" className="block mb-2.5 text-sm font-medium text-heading">Select Category of Blog : </label>
                    <select id="categories" value={formData.categories} onChange={handleChange} className={`block w-full px-3 py-2.5 bg-neutral-secondary-medium border ${errors.categories ? 'border-red-500' : 'border-default-medium'} text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body`}>
                        <option value="">Choose a category</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Technology">Technology</option>
                        <option value="Sports">Sports</option>
                        <option value="Business">Business</option>
                        <option value="Health">Health</option>
                        <option value="Science">Science</option>
                    </select>
                    {errors.categories && <p className='text-red-500 text-xs mt-1'>{errors.categories}</p>}
                </div>
                <div>
                    <label htmlFor="image" className="block mb-2.5 text-sm font-medium text-heading">Image URL : </label>
                    <input type="text" id="image" value={formData.image} onChange={handleChange} className={`bg-neutral-secondary-medium border ${errors.image ? 'border-red-500' : 'border-default-medium'} text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body`} placeholder="https://example.com/image.jpg" />
                    {errors.image && <p className='text-red-500 text-xs mt-1'>{errors.image}</p>}
                </div>
                <div className='mb-5'>
                    <label htmlFor="message" className="block mb-2.5 text-sm font-medium text-heading">Your message</label>
                    <textarea id="message" rows="4" value={formData.message} onChange={handleChange} className={`bg-neutral-secondary-medium border ${errors.message ? 'border-red-500' : 'border-default-medium'} text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body`} placeholder="Write your thoughts here..."></textarea>
                    {errors.message && <p className='text-red-500 text-xs mt-1'>{errors.message}</p>}
                </div>
                <button type="submit" disabled={loading} className="bg-linear-to-r from-purple-600 to-blue-600 text-white box-border border border-transparent hover:from-purple-700 hover:to-blue-700 focus:ring-4 focus:ring-purple-300 shadow-lg font-medium leading-5 rounded-lg text-sm px-6 py-2.5 focus:outline-none transition duration-200">
                    {loading ? 'Submitting...' : 'Submit'}
                </button>
            </form>
        </div>
    )
}

export default Form