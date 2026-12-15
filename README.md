
# CookieLens – AI-Powered Cookie Intelligence and Privacy Assistant

**Understand your cookies. Know your risks. Control your privacy.**

## Overview

CookieLens is an AI-powered privacy assistant that helps users understand website cookies, identify potential privacy risks and make informed privacy decisions.

The application combines automated cookie detection, rule-based risk assessment, AI-generated explanations and Retrieval-Augmented Generation (RAG) to simplify cookie information and complex privacy policies.

CookieLens provides a Chrome extension and an interactive React dashboard supported by a Spring Boot backend and MySQL database.

---

## Problem Statement

Internet users frequently accept website cookies without understanding their purpose, tracking behaviour or privacy implications.

Additionally, lengthy and complex privacy policies make it difficult for users to understand how websites collect, use, store and share their personal information.

There is a need for a user-friendly privacy assistant that simplifies this information and helps users make informed decisions.

## Proposed Solution

CookieLens analyses website cookies, identifies their probable purpose, evaluates privacy risks and provides Accept, Reject or Customize recommendations.

It also automatically discovers privacy policies and generates simplified AI-powered summaries supported by original policy excerpts.

The system maintains website scan history and restores previously analysed results, reducing unnecessary repeated scans.

---

## Key Features

| Feature | Description |
|---|---|
| Automatic Website Detection | Identifies the currently active website |
| Cookie Detection | Detects website cookies using Playwright |
| Cookie Classification | Categorizes cookies based on their probable purpose |
| Party Identification | Identifies probable first-party and third-party cookies |
| AI Explanations | Generates understandable cookie explanations |
| Privacy Risk Assessment | Calculates privacy risk scores from 0 to 100 |
| Smart Recommendations | Provides Accept, Reject or Customize suggestions |
| Interactive Dashboard | Displays cookie statistics and visualizations |
| Search and Filters | Filters cookies by category, risk and recommendation |
| Expanded Analysis | Provides detailed analysis in a larger dashboard |
| Privacy Policy Discovery | Automatically identifies probable privacy policy URLs |
| RAG-Based Policy Analysis | Generates simplified privacy summaries |
| Supporting Evidence | Displays relevant original policy excerpts |
| Scan History | Stores website scan statistics in MySQL |
| Duplicate Prevention | Updates existing records instead of creating duplicates |
| Persistent Scan Results | Restores previously analysed cookie information |
| Error Handling | Provides user-friendly error messages |

---

## Technology Stack

| Component | Technology |
|---|---|
| Programming Language | Java |
| Backend Framework | Spring Boot |
| Frontend | React.js, HTML, CSS, JavaScript |
| Database | MySQL |
| Artificial Intelligence | Groq API |
| AI Model | openai/gpt-oss-20b |
| AI Technique | Retrieval-Augmented Generation (RAG) |
| Browser Automation | Playwright |
| Browser Extension | Chrome Extension APIs, Manifest V3 |
| Database Integration | Spring Data JPA, Hibernate |
| API Communication | REST APIs |
| Web Server | Embedded Apache Tomcat |
| Data Visualization | Recharts, CSS |
| Build Tools | Maven, Vite |
| Development Tools | Eclipse, VS Code |
| API Testing | Postman |
| Version Control | Git, GitHub |

---

## System Architecture

CookieLens follows a layered monolithic architecture with a client-server model.

The architecture separates the user interface, request handling, business logic and database operations.

```
                         User
                           |
            +--------------+--------------+
            |                             |
     Chrome Extension              React Dashboard
            |                             |
            +--------------+--------------+
                           |
                       REST APIs
                           |
                    Embedded Tomcat
                           |
                    DispatcherServlet
                           |
                    Controller Layer
                           |
                      Service Layer
                           |
         +-----------------+-----------------+
         |                 |                 |
     Playwright         Groq API        Repository
         |                 |                 |
   Cookie Detection   AI Explanations     Hibernate
   Policy Extraction  Policy Summaries       |
                                           MySQL
```

The Chrome extension also uses Chrome Local Storage to save and restore detailed cookie analysis results.

### Architecture Components

| Component | Responsibility |
|---|---|
| Presentation Layer | Handles user interaction and displays results |
| Tomcat | Receives HTTP requests |
| DispatcherServlet | Routes requests to appropriate controller methods |
| Controller Layer | Handles REST API requests |
| Service Layer | Performs business logic and privacy analysis |
| Repository Layer | Manages database operations |
| Playwright | Detects cookies and extracts privacy policy text |
| Groq API | Generates AI explanations and summaries |
| MySQL | Stores website scan summaries |
| Chrome Local Storage | Stores detailed extension scan results |

---

## Application Workflow

```
Open Website
      |
      v
Open CookieLens Extension
      |
      v
Automatically Detect Website URL
      |
      v
Validate Website URL
      |
      v
Scan Website using Playwright
      |
      v
Extract Cookie Metadata
      |
      v
Classify Cookies
      |
      v
Identify First-Party and Third-Party Cookies
      |
      v
Generate AI Explanations
      |
      v
Calculate Privacy Risk Scores
      |
      v
Generate Accept / Reject / Customize Recommendations
      |
      v
Store Scan Summary in MySQL
      |
      v
Display Analysis Dashboard
      |
      v
Save Results in Chrome Local Storage
```

Users can expand the dashboard to access detailed cookie information, privacy policy analysis and scan history.

---

## Sample Workflow

Consider a user visiting `https://www.google.com`.

1. The user opens the CookieLens Chrome extension.
2. CookieLens automatically detects the website URL.
3. The user clicks **Scan Current Website**.
4. Spring Boot receives the request through a REST API.
5. Playwright visits the website and detects cookies.
6. Cookies are classified according to their probable purpose.
7. Groq generates simple cookie explanations.
8. Privacy risk scores and recommendations are calculated.
9. The scan summary is stored in MySQL.
10. The results are displayed in the interactive dashboard.

### Sample Cookie Analysis

| Cookie | Category | Risk Score | Risk Level | Recommendation |
|---|---|---:|---|---|
| AEC | Essential | 0 | Low | Accept |
| NID | Advertising | 55 | Medium | Reject |
| __Secure-STRP | Unknown | 20 | Low | Customize |

### Sample Scan Summary

| Metric | Count |
|---|---:|
| Total Cookies | 3 |
| Low Risk | 2 |
| Medium Risk | 1 |
| High Risk | 0 |
| Accept | 1 |
| Reject | 1 |
| Customize | 1 |

The user can select **Expand Analysis** to view detailed charts, cookie information, AI explanations and recommendations.

The user can also analyse the website's privacy policy and access saved scan history.

When the extension is reopened, previously saved results can be restored without performing another scan.

*The above results are illustrative. Actual results may vary depending on website behaviour and scan conditions.*

---

## Cookie Classification

CookieLens classifies cookies into five categories.

| Category | Description |
|---|---|
| Essential | Supports authentication, security and necessary website functionality |
| Functional | Stores user preferences and settings |
| Analytics | Measures website usage and performance |
| Advertising | Supports advertising and potential user tracking |
| Unknown | Purpose cannot be confidently identified |

The classification is based on predefined rules and cookie metadata.

---

## Privacy Risk Assessment

CookieLens uses a rule-based scoring mechanism to estimate potential privacy risks.

Risk scores are calculated based on cookie category, party type, security attributes and expiration duration.

### Risk Scoring Factors

| Risk Factor | Score |
|---|---:|
| Essential Cookie | 0 |
| Functional Cookie | 10 |
| Analytics Cookie | 25 |
| Advertising Cookie | 40 |
| Unknown Cookie | 20 |
| Third-Party Cookie | +25 |
| Secure Attribute Disabled | +15 |
| HttpOnly Attribute Disabled | +10 |
| SameSite=None | +10 |
| Remaining Expiration Beyond One Year | +15 |

The final risk score is capped at 100.

### Risk Levels

| Score Range | Risk Level |
|---|---|
| 0–29 | Low |
| 30–59 | Medium |
| 60–100 | High |

### Sample Risk Calculation

Consider a third-party advertising cookie with the Secure attribute disabled and no other additional risk factors.

```
Advertising Category     = 40
Third-Party Cookie       = 25
Secure Attribute Disabled = 15
                           ----
Total Risk Score         = 80

Risk Level               = High
Recommendation           = Reject
```

These scores are project-specific heuristic estimates rather than standardized privacy or security ratings.

### Cookie Recommendations

| Recommendation | Description |
|---|---|
| Accept | Cookie is generally necessary or useful |
| Reject | Cookie may be unnecessary or associated with tracking |
| Customize | Cookie requires review based on user preferences |

Recommendations assist users in making informed decisions. They do not automatically accept, reject or block cookies.

---

## AI Integration

CookieLens integrates the Groq API to generate understandable explanations of technical cookie information.

The AI model receives selected cookie metadata and generates explanations describing the probable purpose and potential privacy implications of cookies.

### AI Workflow

```
Cookie Metadata
      |
      v
Construct AI Prompt
      |
      v
Spring Boot REST Client
      |
      v
Groq API
      |
      v
AI Model
      |
      v
Generate Cookie Explanation
      |
      v
Display Explanation to User
```

### Role of Artificial Intelligence

- Explain probable cookie purposes.
- Simplify technical cookie information.
- Describe potential privacy implications.
- Generate privacy policy summaries.

Cookie classification, risk scoring and recommendations are handled using rule-based logic.

Cookie values are not sent to the AI model.

---

## Privacy Policy Analysis Using RAG

CookieLens uses Retrieval-Augmented Generation (RAG) to simplify lengthy and complex privacy policies.

Instead of sending the entire privacy policy to the AI model, the system extracts relevant excerpts and uses them as context for generating summaries.

### RAG Workflow

```
Website URL
      |
      v
Discover Privacy Policy URL
      |
      v
Extract Privacy Policy Text using Playwright
      |
      v
Divide Text into Smaller Chunks
      |
      v
Keyword-Based Relevance Scoring
      |
      v
Retrieve Relevant Policy Excerpts
      |
      v
Construct Prompt with Retrieved Context
      |
      v
Groq AI Model
      |
      v
Generate Simplified Privacy Summary
      |
      v
Display Summary and Supporting Evidence
```

### Privacy Policy Summary

The generated summary covers the following areas:

| Section | Description |
|---|---|
| Data Collection | Information collected by the website |
| Cookies and Tracking | Use of cookies and tracking technologies |
| Personalized Ads | Use of information for advertising |
| Data Sharing | Sharing information with other organizations |
| Data Retention | How long information may be stored |
| Privacy Rights | Available user privacy rights |
| Practical Suggestions | Actions users can consider to protect privacy |

Users can also view the original retrieved policy excerpts to understand the information used during AI analysis.

---

## Database Management

CookieLens uses MySQL to store the latest website scan statistics.

### Scan History Table

**Table Name:** `scan_history`

| Column | Description |
|---|---|
| id | Unique record identifier |
| website_url | Scanned website URL |
| total_cookies | Total number of detected cookies |
| low_risk_cookies | Number of low-risk cookies |
| medium_risk_cookies | Number of medium-risk cookies |
| high_risk_cookies | Number of high-risk cookies |
| scanned_at | Latest scan timestamp |

### Duplicate Prevention Workflow

```
          Website Scan Completed
                    |
                    v
          Check Existing Website URL
                    |
           +--------+--------+
           |                 |
         Exists          Does Not Exist
           |                 |
           v                 v
     Update Record     Insert New Record
           |                 |
           +--------+--------+
                    |
                    v
              MySQL Database
```

A unique database constraint prevents duplicate records for the same exact website URL.

When an existing website is scanned again, its cookie statistics and timestamp are updated instead of creating a duplicate record.

---

## Chrome Local Storage

Detailed cookie analysis results are stored locally using Chrome Extension Storage APIs.

```
        User Opens CookieLens
                  |
                  v
          Detect Website URL
                  |
                  v
          Check Local Storage
                  |
         +--------+--------+
         |                 |
    Results Found     Results Not Found
         |                 |
         v                 v
   Restore Results    Show Scan Button
         |                 |
         v                 v
   Display Dashboard   Perform New Scan
```

This reduces unnecessary repeated scans and AI API requests.

Users can manually refresh the results using the Scan Again option.

When website history is deleted through the extension, the system also attempts to remove the corresponding cached results.

---

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/hello` | Check backend connectivity |
| GET | `/api/scan?url=URL` | Scan and analyse website cookies |
| GET | `/api/policy/discover?url=URL` | Discover privacy policy URL |
| GET | `/api/policy/analyze?url=URL` | Analyse privacy policy |
| GET | `/api/history` | Retrieve scan history |
| DELETE | `/api/history/{id}` | Delete a scan history record |

### Sample API Request

```
GET http://localhost:8080/api/scan?url=https://www.google.com
```

### Sample API Response

```json
[
    {
        "name": "NID",
        "domain": ".google.com",
        "category": "Advertising",
        "party": "First-party",
        "riskScore": 55,
        "riskLevel": "Medium",
        "recommendation": "Reject",
        "aiExplanation": "This cookie may support personalized advertising and user preferences."
    }
]
```

This is a shortened, illustrative API response. The actual response includes additional cookie metadata and recommendation details.

---

## Project Structure

```
CookieLens/
|
|-- src/
|   |-- main/
|       |-- java/com/cookielens/
|       |   |-- controller/
|       |   |-- service/
|       |   |-- repository/
|       |   |-- entity/
|       |   |-- dto/
|       |
|       |-- resources/
|           |-- application.properties
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- App.jsx
|   |
|   |-- package.json
|   |-- vite.config.js
|
|-- extension/
|   |-- icons/
|   |-- manifest.json
|   |-- popup.html
|   |-- popup.css
|   |-- popup.js
|
|-- pom.xml
|-- mvnw
|-- mvnw.cmd
|-- .gitignore
|-- README.md
```

---

## Installation and Setup

### Prerequisites

- Java 25
- Maven or Maven Wrapper
- MySQL Server
- Node.js and npm
- Google Chrome
- Playwright Chromium browser
- Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/abhinaya2408/Springboot_AI.git
cd Springboot_AI
```

### 2. Create MySQL Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE cookielens;
```

### 3. Configure Environment Variables

Open Windows Command Prompt and configure:

```cmd
set "GROQ_API_KEY=your_api_key"
set "DB_USERNAME=root"
set "DB_PASSWORD=your_mysql_password"
```

API keys and database credentials must not be committed to GitHub.

### 4. Install Playwright Chromium

If the required browser binaries are not already installed, execute:

```cmd
mvnw.cmd exec:java -Dexec.mainClass=com.microsoft.playwright.CLI -Dexec.args="install chromium"
```

### 5. Start Spring Boot Backend

```cmd
mvnw.cmd spring-boot:run
```

The backend runs at:

```
http://localhost:8080
```

Alternatively, run the project as a Spring Boot application in Eclipse with the required environment variables configured.

### 6. Start React Frontend

Open a separate terminal in the project directory.

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

```
http://localhost:5173
```

### 7. Install Chrome Extension

1. Open Google Chrome.
2. Navigate to `chrome://extensions`.
3. Enable Developer Mode.
4. Click Load unpacked.
5. Select the project's `extension` folder.
6. Pin CookieLens to the browser toolbar.
7. Visit any supported website.
8. Open CookieLens and start scanning.

---

## Testing

CookieLens can be tested using Postman, MySQL Workbench, the React dashboard and the Chrome extension.

| Test Scenario | Expected Result |
|---|---|
| Backend Connectivity | Server responds successfully |
| Website Scan | Cookie analysis results are returned |
| Cookie Classification | Cookies are assigned probable categories |
| Risk Assessment | Risk scores and levels are generated |
| AI Integration | Cookie explanations are displayed |
| Privacy Policy Discovery | Probable privacy policy URL is identified |
| RAG Analysis | Privacy summary and supporting evidence are displayed |
| New Website Scan | New database record is created |
| Repeated Website Scan | Existing database record is updated |
| History Deletion | Selected database record is removed |
| Extension Reopening | Previously saved results are restored |
| Invalid URL | User-friendly error message is displayed |
| Backend Unavailable | Connection error message is displayed |

---

## Privacy and Security

- Cookie values are not included in AI analysis.
- API credentials are managed using environment variables.
- Website URLs are validated before scanning.
- Detailed extension scan results are stored locally.
- MySQL stores website scan summaries.
- Internal server error details are restricted.
- AI-generated recommendations are advisory.

---

## Current Limitations

- Playwright scans a separate browser context rather than the user's existing browser session.
- Cookie classifications and risk scores are heuristic estimates.
- AI-generated explanations may occasionally be inaccurate.
- Privacy policy summaries are based on selected excerpts.
- Cached results may not reflect current website behaviour.
- Cookie recommendations do not automatically modify consent settings.
- The application is currently designed as a local prototype.

---

## Future Enhancements

- Real-time browser cookie monitoring.
- Automated cookie consent management.
- Tracker detection and blocking.
- Personalized privacy preferences.
- Multilingual privacy explanations.
- Semantic vector-based policy retrieval.
- Historical privacy risk comparisons.
- Production deployment and enhanced security.

---

## Conclusion

CookieLens demonstrates how Spring Boot, artificial intelligence, browser automation and modern web technologies can be combined to improve digital privacy awareness.

By simplifying cookie information and privacy policies, CookieLens helps users better understand potential privacy risks and make informed decisions while browsing websites.

---

**CookieLens — Making digital privacy simpler, smarter and more understandable.**
