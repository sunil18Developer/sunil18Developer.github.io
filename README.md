# Sunil18Developer Website

Static public website for Sunil Bhagwan Otale's developer identity and DevWidget application support pages.

## Public URLs

- Website: https://sunil18developer.github.io/
- DevWidget: https://sunil18developer.github.io/devwidget/
- Privacy: https://sunil18developer.github.io/devwidget/privacy-policy/
- Terms: https://sunil18developer.github.io/devwidget/terms/
- Support: https://sunil18developer.github.io/devwidget/support/
- app-ads.txt: https://sunil18developer.github.io/app-ads.txt

## Technology

- Astro static output
- TypeScript
- Reusable Astro components
- Modern responsive CSS

## Local development

```sh
npm install
npm run dev
```

Open http://localhost:4321/.

## Validation

```sh
npm run validate
npm run preview
```

The production build is generated in `dist/`.

## GitHub Pages

The repository is configured for official GitHub Pages deployment from the `main` branch. Configure Settings > Pages > Source as GitHub Actions. Deployment details are in `docs/DEPLOYMENT.md`.

## Maintenance

- DevWidget showcase: `src/pages/projects.astro`
- Tool catalog: `src/data/tools.ts`
- DevWidget pages: `src/pages/devwidget/`
- Global layout and navigation: `src/layouts/` and `src/components/`
- AdMob placeholder: `public/app-ads.txt`
- Policy review: `docs/PRIVACY_POLICY_REVIEW.md`

The app-ads.txt publisher ID, Google Play URL, screenshots and released version details remain pending manual verification.
