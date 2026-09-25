# AI Dataset Intelligence

Frontend for an AI-based intelligent dataset enhancement and benchmarking framework.

This project is a React + Vite demo dashboard for profiling datasets, evaluating quality, recommending features, simulating enhancement, benchmarking models, comparing efficiency, and generating analysis reports.

## Run locally

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
```

## Mock data and backend integration

The interface currently uses realistic demonstration values. Mock data is centralized in `src/mockData.js`, while replaceable service functions live in `src/services.js`.

Connect those service functions to a FastAPI or Flask backend when the API is ready. The frontend can read a backend URL from `VITE_API_BASE_URL`.

## Publish to GitHub

Create an empty repository on GitHub, then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Build AI dataset intelligence dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Deploy to GitHub Pages

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. After pushing to `main`:

1. Open the repository on GitHub.
2. Go to **Settings -> Pages**.
3. Set the source to **GitHub Actions**.
4. Wait for the workflow to finish under the **Actions** tab.

The app will be available at `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/`.

## Deployment note

PDF/HTML report generation, model execution, sustainability measurement, and dataset processing are currently mocked and clearly labeled in the UI. Replace the functions in `src/services.js` with API calls to enable the real workflow.
