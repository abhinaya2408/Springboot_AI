let currentUrl = ''
let scannedCookies = null

const website = document.getElementById('website')
const scanBtn = document.getElementById('scanBtn')
const statusEl = document.getElementById('status')
const results = document.getElementById('results')
const welcome = document.querySelector('.welcome')
const dashboardBtn = document.getElementById('dashboardBtn')

// Check whether expanded mode is enabled

const expandedMode =
    new URLSearchParams(location.search)
        .get('expanded') === 'true'

dashboardBtn.disabled = true

// Expanded window

if (expandedMode) {

    document.body.classList.add('expanded')

    dashboardBtn.hidden = true

    chrome.storage.session.get('latestScan')
        .then(({ latestScan }) => {

            if (!latestScan) {
                statusEl.textContent =
                    'No scan results available'
                return
            }

            currentUrl = latestScan.url

            website.textContent =
                new URL(currentUrl).hostname

            scannedCookies = latestScan.cookies

            welcome.hidden = true

            scanBtn.disabled = false
            scanBtn.textContent = 'Scan Again'

            statusEl.textContent = '✓ Scan completed'
            statusEl.className = 'success'

            displayResults(scannedCookies)

        })
        .catch(() => {
            statusEl.className = 'error'
            statusEl.textContent =
                'Unable to load saved scan results.'
        })

} else {

    // Automatically detect current website

    chrome.tabs.query(
        { active: true, currentWindow: true },
        function (tabs) {

            const tabUrl = tabs[0]?.url || ''

            if (!/^https?:\/\//i.test(tabUrl)) {
                website.textContent =
                    'Unsupported website'
                return
            }

            const url = new URL(tabUrl)

            currentUrl = url.origin

            website.textContent = url.hostname

            scanBtn.disabled = false
        }
    )
}

// Scan website

scanBtn.addEventListener('click', async function () {

    scanBtn.disabled = true
    scanBtn.textContent = 'Scanning...'

    dashboardBtn.disabled = true
    scannedCookies = null

    welcome.hidden = true

    results.replaceChildren()

    statusEl.textContent =
        'Analyzing website cookies...'

    statusEl.className = 'loading'

    try {

        const response = await fetch(
            'http://localhost:8080/api/scan?url='
            + encodeURIComponent(currentUrl)
        )

        if (!response.ok) {
            throw new Error(
                'Unable to scan this website'
            )
        }

        const cookies = await response.json()

        scannedCookies = cookies

        statusEl.className = 'success'

        statusEl.textContent = '✓ Scan completed'

        displayResults(cookies)

        dashboardBtn.disabled = false

    } catch (error) {

        scannedCookies = null

        statusEl.className = 'error'

        statusEl.textContent =
            'Scan failed. Check Spring Boot and try again.'

        welcome.hidden = false

    } finally {

        scanBtn.disabled = false

        scanBtn.textContent = 'Scan Again'

    }
})

// Display scan results

function displayResults(cookies) {

    const total = cookies.length

    const low = cookies.filter(
        c => c.riskLevel === 'Low'
    ).length

    const medium = cookies.filter(
        c => c.riskLevel === 'Medium'
    ).length

    const high = cookies.filter(
        c => c.riskLevel === 'High'
    ).length

    const accept = cookies.filter(
        c => c.recommendation === 'Accept'
    ).length

    const reject = cookies.filter(
        c => c.recommendation === 'Reject'
    ).length

    const customize = cookies.filter(
        c => c.recommendation === 'Customize'
    ).length

    const lowPercent =
        total ? low / total * 100 : 0

    const mediumPercent = total
        ? (low + medium) / total * 100
        : 0

    results.innerHTML = `

        <div class="risk-card">

            <div class="donut" style="background:
                ${total ? `conic-gradient(
                    #4ade80 0% ${lowPercent}%,
                    #facc15 ${lowPercent}% ${mediumPercent}%,
                    #f87171 ${mediumPercent}% 100%
                )` : '#334155'}">

                <div class="donut-center">

                    <strong>${total}</strong>

                    <span>Cookies</span>

                </div>

            </div>

            <div class="legend">

                <p class="low">
                    ● Low Risk
                    <b>${low}</b>
                </p>

                <p class="medium">
                    ● Medium Risk
                    <b>${medium}</b>
                </p>

                <p class="high">
                    ● High Risk
                    <b>${high}</b>
                </p>

            </div>

        </div>

        <h4>CONSENT RECOMMENDATIONS</h4>

        <div class="recommendations">

            <div class="recommendation low">

                <span>✓</span>

                <strong>${accept}</strong>

                <small>Accept</small>

            </div>

            <div class="recommendation high">

                <span>✕</span>

                <strong>${reject}</strong>

                <small>Reject</small>

            </div>

            <div class="recommendation medium">

                <span>⚙</span>

                <strong>${customize}</strong>

                <small>Customize</small>

            </div>

        </div>

        <details class="cookie-section"
            ${expandedMode ? 'open' : ''}>

            <summary>View Individual Cookies</summary>

            <div id="cookieList"></div>

        </details>

        <p class="disclaimer">
            Recommendations only.
            Cookies are not automatically blocked.
        </p>

    `

    displayCookies(cookies)

if (expandedMode) {
    displayAnalytics(cookies)
}
}

// Display individual cookies

function displayCookies(cookies) {
        if (expandedMode) {
        displayCookieTable(cookies)
        return
    }

    const list = document.getElementById('cookieList')

    if (cookies.length === 0) {

        list.textContent = 'No cookies observed.'

        return
    }

    cookies.forEach(cookie => {

        const card = document.createElement('div')

        card.className = 'cookie-item'

        const name = document.createElement('h3')

        name.textContent = cookie.name

        const category = document.createElement('p')

        category.textContent =
            'Category: ' + cookie.category

        const risk = document.createElement('p')

        risk.textContent =
            'Risk: ' + cookie.riskLevel
            + ' (' + cookie.riskScore + '/100)'

        risk.className =
            cookie.riskLevel.toLowerCase()

        const recommendation =
            document.createElement('p')

        recommendation.textContent =
            'Recommendation: ' + cookie.recommendation

        if (cookie.recommendation === 'Accept') {

            recommendation.className = 'low'

        } else if (cookie.recommendation === 'Reject') {

            recommendation.className = 'high'

        } else {

            recommendation.className = 'medium'
        }

        const details = document.createElement('details')

        const summary = document.createElement('summary')

        summary.textContent = 'View AI Explanation'

        const explanation = document.createElement('p')

        explanation.textContent = cookie.aiExplanation

        const reason = document.createElement('p')

        reason.textContent = cookie.recommendationReason

        details.append(
            summary,
            explanation,
            reason
        )

        card.append(
            name,
            category,
            risk,
            recommendation,
            details
        )

        list.appendChild(card)

    })
}

// Expand the same CookieLens interface

dashboardBtn.addEventListener('click', async function () {

    if (scannedCookies === null) {
        return
    }

    dashboardBtn.disabled = true

    try {

        // Temporarily store existing scan results

        await chrome.storage.session.set({

            latestScan: {

                url: currentUrl,

                cookies: scannedCookies

            }

        })

        // Open the same interface in a maximized window

        await chrome.windows.create({

            url: chrome.runtime.getURL(
                'popup.html?expanded=true'
            ),

            type: 'popup',

            state: 'maximized'

        })

    } catch (error) {

        statusEl.className = 'error'

        statusEl.textContent =
            'Unable to expand analysis. Please try again.'

    } finally {

        dashboardBtn.disabled = false

    }

})

// Additional analytics for expanded dashboard

function displayAnalytics(cookies) {

    const total = cookies.length

    const low = cookies.filter(
        c => c.riskLevel === 'Low'
    ).length

    const medium = cookies.filter(
        c => c.riskLevel === 'Medium'
    ).length

    const high = cookies.filter(
        c => c.riskLevel === 'High'
    ).length

    const categories = [
        'Essential',
        'Functional',
        'Analytics',
        'Advertising',
        'Unknown'
    ]

    const colors = [
        '#4ade80',
        '#60a5fa',
        '#a78bfa',
        '#f87171',
        '#94a3b8'
    ]

    const analytics = document.createElement('div')

    analytics.className = 'analytics-overview'

    analytics.innerHTML = `

        <h2 class="dashboard-heading">
            Website Privacy Overview
        </h2>

        <div class="overview-grid">

            <div class="overview-card">
                <p>Total Cookies</p>
                <h2 class="teal">${total}</h2>
            </div>

            <div class="overview-card">
                <p>Low Risk</p>
                <h2 class="low">${low}</h2>
            </div>

            <div class="overview-card">
                <p>Medium Risk</p>
                <h2 class="medium">${medium}</h2>
            </div>

            <div class="overview-card">
                <p>High Risk</p>
                <h2 class="high">${high}</h2>
            </div>

        </div>
    `

    results.prepend(analytics)

    const categoryCard = document.createElement('div')

    categoryCard.className = 'category-card'

    categoryCard.innerHTML = `
        <h3>Cookie Categories</h3>
    `

    categories.forEach((category, index) => {

        const count = cookies.filter(
            c => c.category === category
        ).length

        const percentage =
            total ? count / total * 100 : 0

        const row = document.createElement('div')

        row.className = 'category-row'

        row.innerHTML = `

            <span>${category}</span>

            <div class="bar-track">

                <div class="bar-fill" style="
                    width: ${percentage}%;
                    background: ${colors[index]};
                "></div>

            </div>

            <strong>${count}</strong>
        `

        categoryCard.appendChild(row)

    })

    const riskCard = results.querySelector('.risk-card')

    const chartGrid = document.createElement('div')

    chartGrid.className = 'chart-grid'

    riskCard.before(chartGrid)

    const riskTitle = document.createElement('h3')

    riskTitle.textContent = 'Risk Distribution'

    riskCard.prepend(riskTitle)

    chartGrid.append(riskCard, categoryCard)
}
// Searchable cookie table

function displayCookieTable(cookies) {

    const list = document.getElementById('cookieList')

    list.innerHTML = `

        <div class="filter-panel">

            <input
                type="text"
                id="cookieSearch"
                placeholder="Search cookie name or domain..."
            >

            <select id="riskFilter">
                <option value="">All Risk Levels</option>
                <option value="Low">Low Risk</option>
                <option value="Medium">Medium Risk</option>
                <option value="High">High Risk</option>
            </select>

            <select id="categoryFilter">
                <option value="">All Categories</option>
                <option>Essential</option>
                <option>Functional</option>
                <option>Analytics</option>
                <option>Advertising</option>
                <option>Unknown</option>
            </select>

            <select id="recommendationFilter">
                <option value="">All Recommendations</option>
                <option>Accept</option>
                <option>Reject</option>
                <option>Customize</option>
            </select>

            <button id="resetFilters">
                Reset
            </button>

        </div>

        <p id="matchingCount"></p>

        <div class="table-container">

            <table class="cookie-table">

                <thead>
                    <tr>
                        <th>Cookie Name</th>
                        <th>Category</th>
                        <th>Party</th>
                        <th>Risk Level</th>
                        <th>Risk Score</th>
                        <th>Recommendation</th>
                        <th>AI Analysis</th>
                    </tr>
                </thead>

                <tbody id="cookieTableBody"></tbody>

            </table>

        </div>
    `

    const search =
        document.getElementById('cookieSearch')

    const risk =
        document.getElementById('riskFilter')

    const category =
        document.getElementById('categoryFilter')

    const recommendation =
        document.getElementById('recommendationFilter')

    function applyFilters() {

        const keyword =
            search.value.trim().toLowerCase()

        const filtered = cookies.filter(cookie => {

            const matchesSearch =
                (cookie.name || '')
                    .toLowerCase().includes(keyword)
                ||
                (cookie.domain || '')
                    .toLowerCase().includes(keyword)

            const matchesRisk =
                !risk.value ||
                cookie.riskLevel === risk.value

            const matchesCategory =
                !category.value ||
                cookie.category === category.value

            const matchesRecommendation =
                !recommendation.value ||
                cookie.recommendation === recommendation.value

            return matchesSearch &&
                   matchesRisk &&
                   matchesCategory &&
                   matchesRecommendation
        })

        document.getElementById('matchingCount')
            .textContent =
                `Showing ${filtered.length} of ${cookies.length} cookies`

        renderCookieRows(filtered)
    }

    search.addEventListener('input', applyFilters)

    risk.addEventListener('change', applyFilters)

    category.addEventListener('change', applyFilters)

    recommendation.addEventListener(
        'change',
        applyFilters
    )

    document.getElementById('resetFilters')
        .addEventListener('click', function () {

            search.value = ''
            risk.value = ''
            category.value = ''
            recommendation.value = ''

            applyFilters()
        })

    applyFilters()
}
// Render filtered cookie rows

function renderCookieRows(cookies) {

    const tableBody =
        document.getElementById('cookieTableBody')

    tableBody.replaceChildren()

    if (cookies.length === 0) {

        const row = tableBody.insertRow()

        const cell = row.insertCell()

        cell.colSpan = 7

        cell.className = 'empty-table'

        cell.textContent = 'No matching cookies found.'

        return
    }

    cookies.forEach(cookie => {

        const row = tableBody.insertRow()

        // Cookie name and domain

        const nameCell = row.insertCell()

        const name = document.createElement('strong')

        name.textContent = cookie.name

        const domain = document.createElement('small')

        domain.textContent = cookie.domain

        domain.className = 'cookie-domain'

        nameCell.append(name, domain)

        // Category

        row.insertCell().textContent =
            cookie.category

        // First-party or third-party

        row.insertCell().textContent =
            cookie.party || 'Unknown'

        // Risk level

        const riskCell = row.insertCell()

        riskCell.textContent = cookie.riskLevel

        riskCell.className =
            (cookie.riskLevel || '').toLowerCase()

        // Risk score

        row.insertCell().textContent =
            cookie.riskScore + '/100'

        // Recommendation

        const recommendationCell = row.insertCell()

        recommendationCell.textContent =
            cookie.recommendation

        if (cookie.recommendation === 'Accept') {

            recommendationCell.className = 'low'

        } else if (cookie.recommendation === 'Reject') {

            recommendationCell.className = 'high'

        } else {

            recommendationCell.className = 'medium'
        }

        // AI explanation button

        const actionCell = row.insertCell()

        const button = document.createElement('button')

        button.textContent = 'View Details'

        button.className = 'details-btn'

        actionCell.appendChild(button)

        // Expandable AI explanation row

        const detailsRow = tableBody.insertRow()

        detailsRow.hidden = true

        detailsRow.className = 'explanation-row'

        const detailsCell = detailsRow.insertCell()

        detailsCell.colSpan = 7

        const heading = document.createElement('h3')

        heading.textContent = 'AI Cookie Explanation'

        const explanation = document.createElement('p')

        explanation.textContent =
            cookie.aiExplanation || 'Explanation unavailable.'

        const reasonHeading = document.createElement('h3')

        reasonHeading.textContent = 'Recommendation Reason'

        const reason = document.createElement('p')

        reason.textContent =
            cookie.recommendationReason || 'Reason unavailable.'

        const metadata = document.createElement('p')

        metadata.textContent =
            'Secure: ' + cookie.secure +
            ' | HttpOnly: ' + cookie.httpOnly +
            ' | SameSite: ' + (cookie.sameSite || 'Unknown')

        detailsCell.append(
            heading,
            explanation,
            reasonHeading,
            reason,
            metadata
        )

        button.addEventListener('click', function () {

            detailsRow.hidden = !detailsRow.hidden

            button.textContent = detailsRow.hidden
                ? 'View Details'
                : 'Hide Details'
        })

    })
}
// Privacy Policy Analysis Integration

// Privacy Policy Analysis Integration

if (expandedMode) {
    initializePolicyDashboard()
}

function initializePolicyDashboard() {

    const navigation =
        document.getElementById('dashboardNav')

    const cookieTab =
        document.getElementById('cookieTab')

    const policyTab =
        document.getElementById('policyTab')

    const cookieView =
        document.getElementById('cookieView')

    const policyView =
        document.getElementById('policyView')

    navigation.hidden = false

    // Cookie Analysis navigation

    cookieTab.addEventListener('click', function () {

        cookieView.hidden = false
        policyView.hidden = true

        cookieTab.classList.add('active')
        policyTab.classList.remove('active')
    })

    // Privacy Policy navigation

    policyTab.addEventListener('click', function () {

        cookieView.hidden = true
        policyView.hidden = false

        cookieTab.classList.remove('active')
        policyTab.classList.add('active')
    })

    // Automatically detect privacy policy

    document.getElementById('findPolicyBtn')
        .addEventListener('click', detectPrivacyPolicy)

    // Analyze privacy policy

    document.getElementById('analyzePolicyBtn')
        .addEventListener('click', analyzePrivacyPolicy)
}


// Automatically detect privacy policy URL

async function detectPrivacyPolicy() {

    const button =
        document.getElementById('findPolicyBtn')

    const status =
        document.getElementById('policyStatus')

    const input =
        document.getElementById('policyUrl')

    const analyzeBtn =
        document.getElementById('analyzePolicyBtn')

    if (!currentUrl) {

        status.textContent = 'Website URL unavailable.'
        status.className = 'error'

        return
    }

    button.disabled = true
    analyzeBtn.disabled = true

    button.textContent = 'Detecting...'

    status.className = 'loading'

    status.textContent =
        'Finding the privacy policy...'

    try {

        const response = await fetch(
            'http://localhost:8080/api/policy/discover?url='
            + encodeURIComponent(currentUrl)
        )

        if (!response.ok) {
            throw new Error('Policy not found')
        }

        const data = await response.json()

        input.value = data.policyUrl

        document.getElementById('policyResults')
            .replaceChildren()

        status.className = 'success'

        status.textContent =
            '✓ Privacy policy detected. Review the URL before analyzing.'

    } catch (error) {

        status.className = 'error'

        status.textContent =
            'Could not detect the policy. Please enter its URL manually.'

    } finally {

        button.disabled = false
        analyzeBtn.disabled = false

        button.textContent = 'Detect Privacy Policy'
    }
}


// Analyze privacy policy

async function analyzePrivacyPolicy() {

    const policyUrl =
        document.getElementById('policyUrl')
            .value.trim()

    const policyStatus =
        document.getElementById('policyStatus')

    const policyResults =
        document.getElementById('policyResults')

    const analyzeBtn =
        document.getElementById('analyzePolicyBtn')

    const detectBtn =
        document.getElementById('findPolicyBtn')

    // Validate URL

    try {

        const url = new URL(policyUrl)

        if (!['http:', 'https:'].includes(url.protocol)) {
            throw new Error('Invalid URL')
        }

    } catch (error) {

        policyStatus.className = 'error'

        policyStatus.textContent =
            'Please enter a valid privacy policy URL.'

        return
    }

    analyzeBtn.disabled = true
    detectBtn.disabled = true

    analyzeBtn.textContent = 'Analyzing...'

    policyResults.replaceChildren()

    policyStatus.className = 'loading'

    policyStatus.textContent =
        'Generating a simple privacy summary...'

    try {

        const response = await fetch(
            'http://localhost:8080/api/policy/analyze?url='
            + encodeURIComponent(policyUrl)
        )

        if (!response.ok) {
            throw new Error('Policy analysis failed')
        }

        const data = await response.json()

        displayPolicyResults(data)

        policyStatus.className = 'success'

        policyStatus.textContent =
            '✓ Policy analysis request completed'

    } catch (error) {

        policyStatus.className = 'error'

        policyStatus.textContent =
            'Unable to analyze policy. Check the URL and backend.'

    } finally {

        analyzeBtn.disabled = false
        detectBtn.disabled = false

        analyzeBtn.textContent =
            'Analyze Privacy Policy'
    }
}


// Display simplified privacy summary

function displayPolicyResults(data) {

    const container =
        document.getElementById('policyResults')

    container.replaceChildren()

    const heading = document.createElement('h2')

    heading.className = 'dashboard-heading'

    heading.textContent = 'Privacy Policy Summary'

    container.appendChild(heading)

    const grid = document.createElement('div')

    grid.className = 'privacy-summary-grid'

    const topics = [

        ['Data Collection', '📋'],

        ['Cookies and Tracking', '🍪'],

        ['Personalized Ads', '🎯'],

        ['Data Sharing', '👥'],

        ['Data Retention', '🕒'],

        ['Privacy Rights', '🛡️'],

        ['What You Should Do', '💡']

    ]

    const analysis = data.analysis || ''

    const lines = analysis.split('\n')

    const summaries = new Map()

    // Separate each topic and its explanation

    lines.forEach(line => {

        const clean = line
            .replace(/\*\*/g, '')
            .replace(/^\s*(?:\d+[.)]\s*|[-#]+\s*)/, '')
            .trim()

        const separator = clean.indexOf(':')

        if (separator !== -1) {

            const title = clean
                .substring(0, separator)
                .trim()
                .toLowerCase()

            const content = clean
                .substring(separator + 1)
                .trim()

            summaries.set(title, content)
        }
    })

    const recognized = topics.some(([title]) =>
        summaries.has(title.toLowerCase())
    )

    // Generate summary cards

    if (recognized) {

        topics.forEach(([title, icon]) => {

            const card =
                document.createElement('div')

            card.className = 'privacy-summary-card'

            if (title === 'What You Should Do') {

                card.classList.add('suggestion-card')
            }

            const symbol =
                document.createElement('div')

            symbol.className = 'privacy-icon'

            symbol.textContent = icon

            const name =
                document.createElement('h3')

            name.textContent = title

            const description =
                document.createElement('p')

            description.textContent =
                summaries.get(title.toLowerCase())
                || 'Summary unavailable for this topic.'

            card.append(
                symbol,
                name,
                description
            )

            grid.appendChild(card)

        })

        container.appendChild(grid)

    } else {

        // Fallback if AI returns a different format

        const fallback =
            document.createElement('p')

        fallback.className = 'policy-analysis'

        fallback.textContent =
            analysis || 'AI summary unavailable.'

        container.appendChild(fallback)
    }


    // Original policy evidence and technical details

    const evidenceSection =
        document.createElement('details')

    evidenceSection.className = 'policy-evidence'

    const summary =
        document.createElement('summary')

    summary.textContent =
        'View Original Policy Evidence & Technical Details'

    evidenceSection.appendChild(summary)

    // Technical statistics

    const statistics =
        document.createElement('p')

    statistics.className = 'technical-stats'

    statistics.textContent =
        'Extracted characters: ' + data.totalCharacters
        + ' | Retrieved chunks: ' + data.retrievedChunks

    evidenceSection.appendChild(statistics)

    // Retrieved policy excerpts

    const evidence = data.evidence || []

    evidence.forEach((chunk, index) => {

        const card =
            document.createElement('div')

        card.className = 'evidence-card'

        const title =
            document.createElement('h3')

        title.textContent =
            'Excerpt ' + (index + 1)

        const content =
            document.createElement('p')

        content.textContent = chunk

        card.append(title, content)

        evidenceSection.appendChild(card)

    })

    container.appendChild(evidenceSection)

    // Disclaimer

    const disclaimer =
        document.createElement('p')

    disclaimer.className = 'disclaimer'

    disclaimer.textContent =
        'AI-generated summary based on selected policy excerpts. '
        + 'It may not cover the entire privacy policy.'

    container.appendChild(disclaimer)
}