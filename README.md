# RSDS Company Page

Modern React workspace for RSD Software (`rsds-company-page`). The signed-in workspace presents applications,
including a distinct AI Job Extractor area, and the Company page carries forward the
legacy marketing content in English and Polish.

## Local development

Requirements: Node.js 24+ and npm.

```powershell
npm install
npm run dev
```

The Vite server runs at `http://localhost:5173`. Its `/api`, `/oauth2`, and `/login`
routes proxy to the Spring Boot backend at `http://localhost:8080`. The frontend's
theme defaults to night; use the header switch to change to day mode.

## Sign-in

The four provider buttons initiate backend OAuth 2.0 / OpenID Connect flows. Start
`rsds-ai-jobs-extractor` with its provider credentials configured to enable real login.
No passwords or provider secrets are collected or stored by this frontend. Provider
callback URLs and setup details are documented in the backend README.

## Production build

```powershell
npm run build
```
