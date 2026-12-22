# 🚀 Internship Offer Letter Automation

![Google Apps Script](https://img.shields.io/badge/Google-Apps%20Script-4285F4)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E)
![Project](https://img.shields.io/badge/Project-HR%20Automation-success)

## 📌 Project Overview

A real-world HR process automation project implemented at SocialTek AI & ML Business Solutions Pvt Ltd.

This project automates personalized internship offer letter generation, PDF creation, email distribution, and status tracking using Google Apps Script and Google Workspace.

Designed to support a batch of approximately 70 interns while reducing repetitive manual work.

## 🎯 Project Objectives

- Reduce manual offer letter preparation.
- Generate personalized internship offer letters.
- Automate PDF creation and email distribution.
- Track email sending status and timestamps.
- Avoid resending letters to rows marked as Sent.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Google Sheets | Intern data management |
| Google Apps Script | Automation logic |
| JavaScript | Scripting language |
| Google Docs | Dynamic offer letter template |
| Google Drive | PDF storage |
| Gmail | Email distribution |

## ⚙️ Automation Workflow

```mermaid
flowchart TD
    A[Google Sheets - Intern Data] --> B[Google Apps Script]
    B --> C[Google Docs Template]
    C --> D[Personalized PDF Generation]
    D --> E[Google Drive Storage]
    E --> F[Email with PDF Attachment]
    F --> G[Update Status and Timestamp]
```

## ✨ Key Features

- Personalized intern names and internship domains.
- Dynamic document generation.
- Automatic PDF creation and storage.
- Test email verification.
- One-click bulk email distribution.
- Email status and timestamp tracking.
- Skip previously sent rows.
- Error handling and execution safeguards.

## 📊 Google Sheet Structure

| Column | Field |
|---|---|
| A | Name |
| B | Email |
| C | Domain |
| D | Status |
| E | Sent Date |
| F | PDF Link |

## 🖼️ Project Visuals

### 1. Project Overview
![Project Overview](screenshots/01-project-overview.png)

### 2. Automation Workflow
![Automation Workflow](screenshots/02-automation-workflow.png)

### 3. Practical Implementation
![Practical Implementation](screenshots/03-implementation.png)

### 4. Key Outcomes and Learnings
![Key Outcomes](screenshots/04-key-outcomes.png)

> These are illustrative project visuals. No actual intern records or confidential company data are displayed.

## 📈 Business Benefits

- Reduced repetitive manual tasks.
- Improved operational efficiency.
- Centralized email status tracking.
- Reusable automation workflow.
- No additional paid automation software required.

## 🚀 Installation and Setup

### Prerequisites

- Google Account
- Google Sheets
- Google Docs
- Google Apps Script
- Google Drive and Gmail access

### Setup Instructions

1. Create a Google Sheet with the required columns.
2. Import the sample-intern-data.csv file.
3. Create a Google Docs offer letter template.
4. Add the {{Name}} and {{Domain}} placeholders.
5. Open Extensions > Apps Script in Google Sheets.
6. Copy the contents of Code.gs into the script editor.
7. Update the template ID and company configuration.
8. Save the script and run the onOpen function.
9. Authorize the required Google Workspace permissions.
10. Refresh the Google Sheet.

### Running the Automation

1. Open the Offer Letter Automation menu.
2. Select Send Test Email.
3. Verify the generated PDF and email formatting.
4. Replace sample data with authorized recipient data.
5. Check for duplicate email addresses.
6. Select Send All Offer Letters.
7. Monitor the status, timestamp, and PDF links.

### Safety Notes

- Always test before bulk email distribution.
- Never send emails to demonstration addresses.
- Verify Sending and Review statuses before retrying.
- Google Apps Script execution limits and email quotas apply.
- Keep generated PDFs private.

### Testing Status

The original workflow was tested in a real business environment.

This sanitized public version includes additional safeguards and requires independent testing before production use.

## 🔒 Data Privacy

This public repository is intended for educational and portfolio purposes.

Actual intern records, email addresses, confidential documents, and private Google Workspace identifiers must not be published.

## 📚 Key Learnings

- Google Workspace integration.
- JavaScript-based business automation.
- Dynamic document and PDF generation.
- Bulk email workflow management.
- Testing, formatting validation, and error handling.

## 👨‍💻 Developer

**Hemkumar Reddy**

- Organization: SocialTek AI & ML Business Solutions Pvt Ltd
- Project Date: 22 December 2026
- GitHub: [Hemkumar0973](https://github.com/Hemkumar0973)

---

⭐ Small automations can make a big difference in everyday business operations.
