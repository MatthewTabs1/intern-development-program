# Brinkmann Constructors – Construction Intern Taskbook

A lightweight, GitHub Pages-ready starter application for the selected 35-task Construction Intern Development & Qualification Program.

## What's included

- Seven selected task categories and 35 tasks.
- Task detail pages with objective, qualified personnel, discussion questions, reference documents, practical exercise, submission requirements, and evaluation criteria.
- Per-task qualification records and status tracking.
- Participant and evaluator attestation checkboxes.
- Overall and category progress dashboard.
- Export of browser-stored progress as JSON.
- Responsive layout and print-friendly task pages.

## Run locally

Because the app loads `tasks.json` with `fetch`, run it through a local web server rather than opening `index.html` directly.

For example, with Python installed:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Preview or publish with GitHub Pages

The application is static and does not require a build step. This repository is private for review. Before enabling GitHub Pages, confirm with your GitHub organization/IT team that the site can remain appropriately restricted; depending on account and organization settings, a Pages site may be publicly accessible even when its source repository is private.

If approved, open **Settings → Pages**, select **Deploy from a branch**, choose the `main` branch and `/ (root)` folder, and save. Use your organization's approved internal hosting if GitHub Pages is unavailable or does not meet access requirements.

## Important data and security limitations

This is a prototype. Task progress is stored in the browser's `localStorage` on the device and browser where it is entered.

- Records are not shared between interns, evaluators, or devices.
- Clearing browser data can remove locally stored records.
- The export function downloads a JSON backup of the current browser's records.
- There is no login, role-based authorization, centralized database, audit trail, file upload storage, or verified electronic signature.
- Do not enter confidential project information, personal information, contract-sensitive data, or other restricted company information into this prototype.

For a production Brinkmann deployment, add company authentication (such as approved Microsoft Entra ID/SSO), a secure database, server-side authorization, evaluator permissions by task, durable file storage, audit logs, retention controls, and IT/Security review. The browser-only prototype must not be treated as an official company qualification record.

## Editing task content

All task content is in `tasks.json`. Each task uses this structure:

```json
{
  "id": "01.1",
  "categoryCode": "01",
  "category": "Project Management & Administration",
  "title": "RFI Development & Creation",
  "objective": "...",
  "qualifiedPersonnel": "...",
  "discussionQuestions": ["..."],
  "referenceDocuments": ["..."],
  "practicalExercise": "...",
  "submissionRequirements": "...",
  "evaluationCriteria": ["..."],
  "safetyNote": "",
  "participantAttestation": "...",
  "evaluatorAttestation": "..."
}
```

The initial task content is a web-friendly working version of the selected taskbook. Have the relevant Brinkmann departments validate their procedures, forms, legal requirements, and approval authority before using it operationally.
