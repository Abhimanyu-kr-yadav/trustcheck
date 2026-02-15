# TrustCheck.ai - Testing Instructions

## 🌐 Live Application URL
**http://162.133.142.117**

---

## Quick Test Flow (5 minutes)

### Step 1: Create a Client
1. Go to **Upload** → Click **"Add New Client"**
2. Fill in company details (e.g., "Test Corp", "HR Manager", email, phone)
3. Click **Submit**

### Step 2: Add an Employee Case
1. Select your newly created client
2. Click **"Add Employee"**
3. Enter candidate details (name, email, education/employment info)
4. Click **Create Case**

### Step 3: Upload Documents
1. Navigate to the case → Select a check (Education/Employment)
2. Upload sample documents:
   - **Education Check**: Upload a marksheet or degree certificate (PDF/image)
   - **Employment Check**: Upload a payslip or offer letter
3. Watch the AI extract data automatically

### Step 4: Execute Verification
1. Click **"Execute Check"** on any check
2. The system will:
   - Analyze documents with Gemini 3
   - Send verification email to registrar/HR
   - Generate risk assessment

### Step 5: View Results
- **Supervisor Dashboard**: See all checks with status
- **Email Inbox**: View sent/received verification emails
- **Check Details**: See extracted data, forensics report, and risk score

---

## Sample Test Documents
You can use any PDF payslip, marksheet, or offer letter for testing. The AI will extract relevant information automatically.

## API Health Check
```
GET http://162.133.142.117/api/clients
```
Should return a JSON array of existing clients.

---

*No login required - open access for hackathon demo*
