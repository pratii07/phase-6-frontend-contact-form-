import { useState } from 'react'
import axios from 'axios'
import './ContactForm.css'

function ContactForm({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [alert, setAlert] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await axios.post('/api/submit-contact', formData)
      
      setAlert({
        type: 'success',
        message: '✓ ' + response.data.message
      })
      
      setFormData({ name: '', email: '', message: '' })
      onSubmitSuccess()
      
      setTimeout(() => setAlert({ type: '', message: '' }), 5000)
    } catch (error) {
      const errorMsg = error.response?.data?.errors?.join(', ') || 
                      error.response?.data?.message || 
                      'Error submitting form. Make sure the server is running.'
      
      setAlert({
        type: 'error',
        message: '✕ ' + errorMsg
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-container">
      <h1>Contact Us</h1>
      <p className="subtitle">We'd love to hear from you. Send us a message!</p>

      {alert.message && (
        <div className={`alert alert-${alert.type}`}>
          {alert.message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Your Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            required
          />
          <span>Maximum 100 characters</span>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
          <span>We'll never share your email</span>
        </div>

        <div className="form-group">
          <label htmlFor="message">Your Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us what's on your mind..."
            required
            rows="6"
          ></textarea>
          <span>Between 10 and 5000 characters</span>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}

export default ContactForm
