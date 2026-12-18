# Brinkmann Constructors – Construction Intern Taskbook

A GitHub Pages-ready prototype for the selected 35-task Construction Intern Development & Qualification Program.

## What's included

- Seven selected task categories and 35 tasks, displayed vertically as expandable category sections.
- Each category expands to show its tasks in a dropdown-style list.
- Red status indicators for tasks that are not Qualified / Approved; green indicators for Qualified / Approved tasks.
- Separate sample logins for Intern, Qualified User, and Administrator roles.
- Intern role is view-only and has no task editing, evaluation, or sign-off controls.
- Qualified User role can evaluate tasks and provide Qualified / Approved, Additional Training Required, or Not Evaluated outcomes with an evaluator attestation.
- Administrator role can edit task content, add/remove applicable attachment links, and edit qualification records.
- Per-task Applicable Attachments section.
- Progress dashboard, JSON export for Qualified Users and Administrators, responsive layout, and print-friendly task pages.

## Sample logins

| Role | Username | Password |
|---|---|---|
| Intern | `intern1` | `Intern2026!` |
| Qualified User | `qualified1` | `Qualified2026!` |
| Administrator | `admin` | `Admin2026!` |

These credentials are for demonstration only. Change or remove them before any demonstration outside a controlled environment.

## Run locally

Because the app loads `tasks.json` with `fetch`, run it through a local web server rather than opening `index.html` directly.

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site.

The application is static and does not require a build step.

## Important security and data limitations

**This is a front-end demonstration, not secure authentication or a production qualification-record system.** The sample usernames and passwords are embedded in `app.js`, and role restrictions are enforced only in the browser. A technically capable user can inspect or modify browser code/storage and bypass these controls. Do not use this prototype to protect company records or treat its sign-offs as verified approvals.

Task records, task edits, and attachment links are stored in the browser's `localStorage` on the device/browser where they are entered. They are not shared between users or devices. Clearing browser data can remove locally stored records. Attachment entries are links to files hosted elsewhere; this prototype does not upload or securely store files.

For a production Brinkmann deployment, implement company authentication (such as approved Microsoft Entra ID/SSO), server-side role authorization, a secure shared database, task-specific evaluator permissions, durable file storage, audit logs, retention controls, and IT/Security review. Server-side controls must prevent interns from writing to evaluation/sign-off records regardless of what browser code they run.

## Editing task content

The original task content is in `tasks.json`. Administrators can also edit task content in the prototype UI; those edits are stored locally in that browser. The task content is a web-friendly working version and should be validated by the relevant Brinkmann departments before operational use.
