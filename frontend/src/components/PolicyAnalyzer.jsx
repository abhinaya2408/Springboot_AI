import { useState } from 'react'

function PolicyAnalyzer() {

  const [url, setUrl] = useState('')
  const [policy, setPolicy] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function analyzePolicy(e) {

    e.preventDefault()

    setLoading(true)
    setError('')
    setPolicy(null)

    try {

      const response = await fetch(
        `/api/policy/analyze?url=${encodeURIComponent(url)}`
      )

      if (!response.ok) {
        throw new Error('Unable to analyze privacy policy')
      }

      const data = await response.json()

      setPolicy(data)

    } catch (err) {

      setError(err.message)

    } finally {

      setLoading(false)
    }
  }

  return (
    <section>

      <h2>AI Privacy Policy Analyzer</h2>

      <p>
        Understand complex privacy policies using
        Retrieval-Augmented Generation and AI.
      </p>

      <form onSubmit={analyzePolicy}>

        <input
          type="url"
          placeholder="Enter privacy policy URL"
          value={url}
          onChange={e => setUrl(e.target.value)}
          required
        />

        <button disabled={loading}>
          {loading ? 'Analyzing...' : 'Analyze Privacy Policy'}
        </button>

      </form>

      {loading && (
        <p className="loading">
          Extracting privacy policy, retrieving relevant
          information and generating AI analysis...
          Please wait.
        </p>
      )}

      {error && (
        <p className="error">{error}</p>
      )}

      {policy && (
        <>

          <div className="policy-stats">

            <div className="stat">
              <p>Characters Extracted</p>
              <h2>{policy.totalCharacters}</h2>
            </div>

            <div className="stat">
              <p>Retrieved Chunks</p>
              <h2>{policy.retrievedChunks}</h2>
            </div>

          </div>

          <div className="cookie-card">

            <h2>AI Privacy Policy Report</h2>

            <div className="policy-analysis">
              {policy.analysis}
            </div>

          </div>

          <div className="cookie-card">

            <h2>Supporting Evidence</h2>

            <p>
              Relevant privacy policy excerpts used
              to generate the AI report.
            </p>

            {policy.evidence?.map((text, index) => (

              <details key={index}>

                <summary>
                  Retrieved Excerpt {index + 1}
                </summary>

                <p>{text}</p>

              </details>

            ))}

          </div>

          <p className="note">
            AI analysis is based on retrieved excerpts
            and may not cover the complete privacy policy.
          </p>

        </>
      )}

    </section>
  )
}

export default PolicyAnalyzer