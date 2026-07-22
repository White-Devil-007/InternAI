# InternAI API Documentation

Base URL: `http://localhost:8000/api`

---

## 🔐 Auth API (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user account | No |
| POST | `/api/auth/login` | Authenticate user & return JWT token | No |
| GET | `/api/auth/me` | Fetch current user details | Yes |

---

## 💼 Jobs API (`/api/jobs`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/jobs` | Get all internship listings with pagination & filter | No |
| GET | `/api/jobs/{id}` | Get single job details by ID | No |
| POST | `/api/jobs/scrape` | Trigger AI job scraper for fresh postings | Yes |
| GET | `/api/jobs/recommendations` | Get personalized job recommendations | Yes |

---

## 📄 Resume API (`/api/resume`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/resume/upload` | Upload resume PDF/text & parse skills with Gemini AI | Yes |
| POST | `/api/resume/optimize` | AI optimize resume bullet points | Yes |
| POST | `/api/resume/cover-letter` | Generate tailored AI cover letter | Yes |

---

## 🎯 Application Tracker API (`/api/tracker`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/tracker/applications` | List user's tracked applications | Yes |
| POST | `/api/tracker/applications` | Create new application tracking entry | Yes |
| PUT | `/api/tracker/applications/{id}` | Update application status or details | Yes |
| DELETE | `/api/tracker/applications/{id}` | Delete application tracking entry | Yes |

---

## 🤖 AI & Matching API (`/api/ai`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/ai/match-analysis` | Perform deep match analysis between resume and job | Yes |
| POST | `/api/ai/chat-assistant` | Interactive career coach chat assistant | Yes |

---

## 👤 Profile & Notifications (`/api/profile`, `/api/notifications`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/profile` | Get candidate profile & skills inventory | Yes |
| PUT | `/api/profile` | Update profile information | Yes |
| GET | `/api/notifications` | Fetch user notifications and tips | Yes |
