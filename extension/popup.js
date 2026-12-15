let currentUrl = ''

const website = document.getElementById('website')
const scanBtn = document.getElementById('scanBtn')
const status = document.getElementById('status')

chrome.tabs.query(
    {
        active: true,
        currentWindow: true
    },
    function(tabs) {

        const tabUrl = tabs[0]?.url || ''

        if (!/^https?:\/\//i.test(tabUrl)) {
            website.textContent = 'Unsupported website'
            return
        }

        const url = new URL(tabUrl)

        currentUrl = url.origin

        website.textContent = url.hostname

        scanBtn.disabled = false
    }
)

scanBtn.addEventListener('click', function() {

    status.textContent =
        'Website detected successfully!'

})

document.getElementById('dashboardBtn')
    .addEventListener('click', function() {

        chrome.tabs.create({
            url: 'http://localhost:5173/'
        })

    })