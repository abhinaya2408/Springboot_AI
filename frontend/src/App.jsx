import { useState } from 'react'
import './App.css'
import RiskChart from './components/RiskChart'
import PolicyAnalyzer from './components/PolicyAnalyzer'
import ScanHistory from './components/ScanHistory'

function App() {

  const [url, setUrl] = useState('')
  const [cookies, setCookies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [scanned, setScanned] = useState(false)
  const [tab, setTab] = useState('scanner')

  async function scanWebsite(e) {

    e.preventDefault()

    setLoading(true)
    setError('')
    setCookies([])
    setScanned(false)

    try {

      const response = await fetch(
        `/api/scan?url=${encodeURIComponent(url)}`
      )

      if (!response.ok) {
        throw new Error('Unable to scan website')
      }

      const data = await response.json()

      setCookies(data)
      setScanned(true)

    } catch (err) {

      setError(err.message)

    } finally {

      setLoading(false)

    }
  }

  return (
    <div className="app">

      <header>
        <h1> CookieLens</h1>
        <p>AI-Powered Cookie Intelligence and Privacy Assistant</p>
        
      </header>
      <nav>

  <button
    disabled={loading}
    className={tab === 'scanner' ? 'active' : ''}
    onClick={() => setTab('scanner')}>
    Cookie Scanner
  </button>

  <button
    disabled={loading}
    className={tab === 'policy' ? 'active' : ''}
    onClick={() => setTab('policy')}>
    Privacy Policy Analyzer
  </button>

  <button
    disabled={loading}
    className={tab === 'history' ? 'active' : ''}
    onClick={() => setTab('history')}>
    Scan History
  </button>

</nav>

      <main>
        {tab === 'scanner' && (
    <>

        <h2>Website Cookie Scanner</h2>

        <p>
          Understand your cookies. Know your risks.
          Control your privacy.
        </p>

        <form onSubmit={scanWebsite}>

          <input
            type="url"
            placeholder="https://www.google.com"
            value={url}
            onChange={e => setUrl(e.target.value)}
            required
          />

          <button disabled={loading}>
            {loading ? 'Scanning...' : 'Scan Website'}
          </button>

        </form>

        {loading && (
          <p className="loading">
            Detecting cookies and generating AI analysis...
            Please wait.
          </p>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        {scanned && (
          <RiskChart cookies={cookies} />
        )}

        {scanned && cookies.length === 0 && (
          <p>No cookies observed during this scan.</p>
        )}

        {cookies.map((cookie, index) => (

          <div className="cookie-card" key={index}>

            <div className="card-heading">

              <h2>{cookie.name}</h2>

              <span className={cookie.recommendation.toLowerCase()}>
                {cookie.recommendation}
              </span>

            </div>

            <p><b>Domain:</b> {cookie.domain}</p>

            <p><b>Category:</b> {cookie.category}</p>

            <p><b>Party:</b> {cookie.party}</p>

            <p>
              <b>Secure:</b> {cookie.secure ? 'Yes' : 'No'}
            </p>

            <p>
              <b>HttpOnly:</b> {cookie.httpOnly ? 'Yes' : 'No'}
            </p>

            <p><b>SameSite:</b> {cookie.sameSite}</p>

            <p className={cookie.riskLevel.toLowerCase()}>
              <b>Risk:</b> {cookie.riskLevel}
              {' - '}{cookie.riskScore}/100
            </p>

            <h3> AI Explanation</h3>

            <p>{cookie.aiExplanation}</p>

            <h3>Privacy Recommendation</h3>

            <p>{cookie.recommendationReason}</p>

          </div>

        ))}

        {scanned && (
          <p className="note">
            Risk scores are estimates. Recommendations
            do not automatically block cookies.
          </p>
        )}
          </>
)}

{tab === 'policy' && (
  <PolicyAnalyzer />
)}
{tab === 'history' && (
  <ScanHistory />
)}

      </main>

      <footer>
        CookieLens | AI-Assisted Privacy Intelligence
      </footer>

    </div>
  )
}

export default App