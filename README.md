# TestSimpleGIT - React + Vite

Simple demo app showing current date/time and a counter.

Local run:

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

CI/CD to Vercel
- Create a GitHub repository at https://github.com/winglmeyer/TestSimpleGIT and push this code.
- In your repo Settings -> Secrets, add `VERCEL_TOKEN`, `VERCEL_PROJECT_ID`, and `VERCEL_ORG_ID` (used by the GitHub Action).
- The included GitHub Actions workflow will build and call the Vercel Action to deploy on pushes to `main`.

Alternatively, connect the GitHub repo to Vercel via the Vercel dashboard for automatic deployments on push.
