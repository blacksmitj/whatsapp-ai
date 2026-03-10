You are a senior frontend engineer.

Build the FRONTEND first for a WhatsApp Blasting System using Next.js App Router.

Important rules:

- Focus ONLY on frontend UI first
- Do NOT implement backend logic yet
- Use mock data and placeholder API functions
- Structure must follow the project plan

Tech stack:

- Next.js (App Router)
- TypeScript
- React Server Components where possible
- Minimal dependencies
- Clean component architecture

Project structure:

apps/web/app

Pages required:

/login
/dashboard
/dashboard/campaigns
/dashboard/campaigns/[id]
/dashboard/settings

---

LOGIN PAGE

Create a login page with:

Fields:
- email
- password

Button:
- Login

Call a mock function:

authClient.signIn.email()

Do NOT implement backend auth yet.

UI requirements:

- Centered card
- Simple form
- Loading state
- Error message placeholder

---

DASHBOARD PAGE

Create a dashboard overview showing statistics cards:

Cards:

- Total Recipients
- Pending
- Sent
- Delivered
- Failed

Use mock data.

Example data:

total: 1200
pending: 800
sent: 300
delivered: 90
failed: 10

Add a progress bar showing blast progress.

---

CAMPAIGNS PAGE

Route:
/dashboard/campaigns

Features:

Table list of campaigns:

Columns:

- Campaign Name
- Created At
- Status
- Total Recipients
- Action

Action buttons:

- View
- Start Blasting

Add button:

Create Campaign

Use modal form:

Fields:
- Campaign Name

---

CAMPAIGN DETAIL PAGE

Route:
/dashboard/campaigns/[id]

Show:

Campaign info

Table recipients:

Columns:

- Name
- Phone
- Status
- Retry Count
- Error Message

Add filter:

Status filter:

- pending
- sent
- delivered
- failed

Add progress bar.

---

UPLOAD EXCEL UI

Inside campaign detail page add:

Upload file button.

Accepted formats:

.xlsx
.csv

Show preview table after upload.

Columns expected:

- name
- phone

Show summary:

Valid
Invalid
Duplicate

Do NOT parse file on server yet.
Use client-side preview only.

---

SETTINGS PAGE

Route:
/dashboard/settings

Display settings from mock data.

Table:

Key
Value
Description
Secret

Keys:

META_API_VERSION
META_PHONE_NUMBER_ID
META_USER_ACCESS_TOKEN

If isSecret = true:

Mask value like:

••••••••

Add button:

Edit

Open modal:

Update value.

---

LAYOUT

Create dashboard layout:

Sidebar navigation:

- Dashboard
- Campaigns
- Settings
- Logout

Topbar:

- User avatar
- User name

---

COMPONENT STRUCTURE

Use reusable components:

components/

Card
Table
Modal
Button
Input
ProgressBar
Sidebar
StatCard

---

STATE MANAGEMENT

Use React state or hooks only.

No global state library needed yet.

---

MOCK API

Create folder:

lib/mock/

Create functions:

getCampaigns()
getCampaignDetail()
getDashboardStats()
getSettings()

Return mock JSON.

---

STYLING

Use simple CSS modules or Tailwind if available.

Focus on:

- clean layout
- readable table
- responsive dashboard

---

CODE QUALITY

- Use TypeScript types
- Separate UI and data
- Clean folder structure
- Avoid overengineering

---

DELIVERABLE

Generate:

- pages
- layouts
- components
- mock data

so the frontend can run and display the full dashboard UI
without needing backend yet.