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
}

// Display individual cookies

function displayCookies(cookies) {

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