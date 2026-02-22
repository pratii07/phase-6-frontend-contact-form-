import { useState } from 'react'
import ContactForm from './components/ContactForm'
import ContactsList from './components/ContactsList'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('form')
  const [refreshContacts, setRefreshContacts] = useState(0)

  const handleFormSubmit = () => {
    setRefreshContacts(prev => prev + 1)
  }

  return (
    <div className="app-container">
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'form' ? 'active' : ''}`}
          onClick={() => setActiveTab('form')}
        >
          Submit Form
        </button>
        <button 
          className={`tab-button ${activeTab === 'contacts' ? 'active' : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          View Submissions
        </button>
      </div>

      {activeTab === 'form' && <ContactForm onSubmitSuccess={handleFormSubmit} />}
      {activeTab === 'contacts' && <ContactsList refresh={refreshContacts} />}
    </div>
  )
}

export default App
