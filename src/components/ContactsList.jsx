import { useState, useEffect } from 'react'
import axios from 'axios'
import './ContactsList.css'

function ContactsList({ refresh }) {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState({ type: '', message: '' })

  useEffect(() => {
    loadContacts()
  }, [refresh])

  const loadContacts = async () => {
    setLoading(true)
    try {
      const response = await axios.get('/api/contacts')
      setContacts(response.data.data || [])
      setAlert({ type: '', message: '' })
    } catch (error) {
      setAlert({
        type: 'error',
        message: '✕ Error loading submissions. Make sure the backend server is running.'
      })
      setContacts([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="contacts-container">
      <h1>All Submissions</h1>
      <p className="subtitle">Messages received from our users</p>

      {alert.message && (
        <div className={`alert alert-${alert.type}`}>
          {alert.message}
        </div>
      )}

      {loading ? (
        <div className="no-contacts">
          <div className="spinner"></div> Loading submissions...
        </div>
      ) : contacts.length > 0 ? (
        <div className="contacts-list">
          {contacts.map(contact => (
            <div key={contact._id} className="contact-item">
              <h3>{contact.name}</h3>
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${contact.email}`} className="contact-email">
                  {contact.email}
                </a>
              </p>
              <p>
                <strong>Message:</strong>
              </p>
              <p>{contact.message}</p>
              <div className="contact-date">
                Submitted: {new Date(contact.submissionDate).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-contacts">No submissions yet</div>
      )}
    </div>
  )
}

export default ContactsList
