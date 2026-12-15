import { useState, useEffect } from 'react'

function ScanHistory() {

  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadHistory() {

    setLoading(true)
    setError('')

    try {

      const response = await fetch('/api/history')

      if (!response.ok) {
        throw new Error('Unable to retrieve scan history')
      }

      const data = await response.json()

      data.sort((a, b) =>
        b.scannedAt.localeCompare(a.scannedAt)
      )

      setHistory(data)

    } catch (err) {

      setError(err.message)

    } finally {

      setLoading(false)
    }
  }

  useEffect(() => {
    loadHistory()
  }, [])

  async function deleteHistory(id) {

    const confirmed = window.confirm(
      'Are you sure you want to delete this scan?'
    )

    if (!confirmed) return

    setLoading(true)
    setError('')

    try {

      const response = await fetch(
        `/api/history/${id}`,
        {
          method: 'DELETE'
        }
      )

      if (!response.ok) {
        throw new Error('Unable to delete scan')
      }

      setHistory(previous =>
        previous.filter(item => item.id !== id)
      )

    } catch (err) {

      setError(err.message)

    } finally {

      setLoading(false)
    }
  }

  return (
    <section>

      <div className="history-heading">

        <h2>Scan History</h2>

        <button
          onClick={loadHistory}
          disabled={loading}>
          Refresh
        </button>

      </div>

      <p>View and manage your previous website scans.</p>

      {loading && (
        <p className="loading">
          Processing... Please wait.
        </p>
      )}

      {error && (
        <p className="error">{error}</p>
      )}

      {!loading && !error && history.length === 0 && (
        <p>No scan history available.</p>
      )}

      {history.map(item => (

        <div className="cookie-card" key={item.id}>

          <h3>{item.websiteUrl}</h3>

          <div className="stats">

            <div className="stat">
              <p>Total Cookies</p>
              <h2>{item.totalCookies}</h2>
            </div>

            <div className="stat low">
              <p>Low Risk</p>
              <h2>{item.lowRiskCookies}</h2>
            </div>

            <div className="stat medium">
              <p>Medium Risk</p>
              <h2>{item.mediumRiskCookies}</h2>
            </div>

            <div className="stat high">
              <p>High Risk</p>
              <h2>{item.highRiskCookies}</h2>
            </div>

          </div>

          <div className="history-footer">

            <p>
              Scanned at: {
                new Date(item.scannedAt).toLocaleString()
              }
            </p>

            <button
              className="delete-btn"
              disabled={loading}
              onClick={() => deleteHistory(item.id)}>
              Delete
            </button>

          </div>

        </div>

      ))}

    </section>
  )
}

export default ScanHistory