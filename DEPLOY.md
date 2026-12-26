# Deploying Aniket-3D-Portfolio on Vercel (Free Tier)

## Before You Deploy (Optional Assets)
1. Place your resume PDF at `public/Aniket_Sawant_Resume.pdf`.
2. Optionally add BudgetWise screenshots or demo video under `public/projects/budgetwise/`:
   - `public/projects/budgetwise/screenshot-1.png`
   - `public/projects/budgetwise/screenshot-2.png`
   - `public/projects/budgetwise/demo.mp4`
3. After deploying, update `<link rel="canonical">`, `og:image`, and `twitter:image` in `index.html` with your live `https://your-site.vercel.app` URL.

## Step-by-Step Vercel Deployment
1. Push this repository (including the `real-content` branch or merge into `main`) to **GitHub**.
2. Sign in to [vercel.com](https://vercel.com) with your GitHub account.
3. Click **Add New... -> Project** and import your `Aniket-3D-Portfolio` repository.
4. Confirm the build settings (Vercel detects Vite automatically):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Vercel will build and publish your site to a free `*.vercel.app` HTTPS URL.
6. Verify `/Aniket_Sawant_Resume.pdf`, GitHub, LinkedIn, BudgetWise repo links, and the Google Drive Certificates links on the deployed URL.
