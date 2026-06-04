# HSE Accident Reporter Pro

**Professional HSE accident reporting system — Officer mobile app + Manager dashboard**

Built by [HSEDocsPro.com](https://hsedocspro.com) · ISO 45001 Ready · Firebase-powered · Zero monthly cost

---

## What It Does

| Role | Device | What They Do |
|---|---|---|
| HSE Officer | Mobile Phone | Fills accident report, attaches photos, signs digitally, submits |
| HSE Manager | Laptop / Desktop | Sees report live, updates status, exports PDF & Excel |

Real-time sync via Firebase (your own free account). No server. No monthly bill.

---

## Quick Start

1. Open **`START-HERE.html`** in your browser
2. Follow the 4-step setup wizard (5 minutes, no coding)
3. Officer opens `officer-app/index.html` on phone
4. Manager opens `manager-dashboard/index.html` on laptop

---

## Features

- OSHA / ISO 45001 compliant report fields
- Real-time sync between officer and manager (Firebase Firestore)
- Photo capture with automatic compression (up to 5 photos)
- Digital signature capture
- Offline mode — auto-submits when reconnected
- One-click PDF export per report
- Excel export of all reports (.xlsx)
- Status management: Open / In Progress / Closed
- Manager notes, assignment & review tracking
- Zero monthly hosting cost

---

## File Structure

```
HSE-Accident-Reporter-Pro/
├── START-HERE.html              ← Open this first — setup wizard
├── config.js                    ← Firebase config (fill your keys here)
├── firebase-init.js             ← Shared Firebase initialisation
├── officer-app/
│   └── index.html               ← Mobile officer app
├── manager-dashboard/
│   └── index.html               ← Manager dashboard
├── firebase-rules/
│   ├── firestore.rules          ← Firestore security rules
│   └── storage.rules            ← Storage security rules
└── docs/
    ├── setup-guide.pdf          ← Step-by-step Firebase setup
    ├── README.pdf               ← Product overview
    └── sample-report.pdf        ← Example PDF report output
```

---

## Setup

See [`docs/setup-guide.pdf`](docs/setup-guide.pdf) for full instructions with screenshots, or open `START-HERE.html` for the interactive wizard.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Database | Firebase Firestore (free tier) |
| File Storage | Firebase Storage (Blaze plan, free quota) |
| Authentication | Firebase Authentication |
| Frontend | Vanilla JS · Inter font · No framework |
| PDF Export | jsPDF |
| Excel Export | SheetJS (xlsx) |
| Signatures | signature_pad.js |
| Photo Compression | browser-image-compression |

---

## License

Single-company use. Do not resell or redistribute.  
© HSEDocsPro.com
