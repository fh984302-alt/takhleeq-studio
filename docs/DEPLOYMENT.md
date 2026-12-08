# Deployment

A GitHub Actions workflow is included at `.github/workflows/pages.yml` to publish the static web app to GitHub Pages.

## One-time repository setting
In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source. Then open **Actions** and check the Pages workflow run.

When the workflow succeeds, GitHub displays the published site address in **Settings → Pages**. Do not assume a public URL until GitHub reports a successful deployment.

## Scope
GitHub Pages can host the static HTML/CSS/JS app. It does not provide a private backend, user accounts, database, AI API proxy or secure secret storage. Those require a separate server-side service.