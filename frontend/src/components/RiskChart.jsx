import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts'

function RiskChart({ cookies }) {

  const low = cookies.filter(
    c => c.riskLevel === 'Low'
  ).length

  const medium = cookies.filter(
    c => c.riskLevel === 'Medium'
  ).length

  const high = cookies.filter(
    c => c.riskLevel === 'High'
  ).length

  const riskData = [
    { name: 'Low Risk', value: low, color: '#4ade80' },
    { name: 'Medium Risk', value: medium, color: '#facc15' },
    { name: 'High Risk', value: high, color: '#f87171' }
  ]

  const recommendationData = [
    {
      name: 'Accept',
      count: cookies.filter(
        c => c.recommendation === 'Accept'
      ).length,
      color: '#4ade80'
    },
    {
      name: 'Reject',
      count: cookies.filter(
        c => c.recommendation === 'Reject'
      ).length,
      color: '#f87171'
    },
    {
      name: 'Customize',
      count: cookies.filter(
        c => c.recommendation === 'Customize'
      ).length,
      color: '#facc15'
    }
  ]

  return (
    <section>

      <h2>Privacy Overview</h2>

      <div className="stats">

        <div className="stat">
          <p>Total Cookies</p>
          <h2>{cookies.length}</h2>
        </div>

        <div className="stat low">
          <p>Low Risk</p>
          <h2>{low}</h2>
        </div>

        <div className="stat medium">
          <p>Medium Risk</p>
          <h2>{medium}</h2>
        </div>

        <div className="stat high">
          <p>High Risk</p>
          <h2>{high}</h2>
        </div>

      </div>

      {cookies.length > 0 && (
        <div className="charts">

          <div className="chart-card">

            <h3>Privacy Risk Distribution</h3>

            <ResponsiveContainer width="100%" height={280}>

              <PieChart>

                <Pie
                  data={riskData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                >

                  {riskData.map(item => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}

                </Pie>

                <Tooltip />
                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

          <div className="chart-card">

            <h3>Consent Recommendations</h3>

            <ResponsiveContainer width="100%" height={280}>

              <BarChart data={recommendationData}>

                <XAxis dataKey="name" stroke="#94a3b8" />

                <YAxis
                  allowDecimals={false}
                  stroke="#94a3b8"
                />

                <Tooltip />

                <Bar dataKey="count" radius={[6, 6, 0, 0]}>

                  {recommendationData.map(item => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}

                </Bar>

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>
      )}

    </section>
  )
}

export default RiskChart