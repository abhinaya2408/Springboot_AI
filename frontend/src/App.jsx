import { useState } from 'react'

function App() {

  const [message, setMessage] = useState('')

  async function checkBackend() {
    try {
      const response = await fetch('/api/hello')

      if (!response.ok) {
        throw new Error('Connection failed')
      }

      const data = await response.text()
      setMessage(data)

    } catch {
      setMessage('Backend connection failed')
    }
  }

  return (
    <div>
      <h1>CookieLens</h1>

      <p>AI-Powered Cookie Intelligence and Privacy Assistant</p>

      <button onClick={checkBackend}>
        Check Backend Connection
      </button>

      <h2>{message}</h2>
    </div>
  )
}

export default App