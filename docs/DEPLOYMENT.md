# Deployment

## GitHub setup

1. Create the public repository `sunil18Developer.github.io` under the `sunil18Developer` account.
2. Push this repository manually.
3. Open repository Settings > Pages.
4. Under Build and deployment, select Source: GitHub Actions.
5. Push to `main` or run the Deploy workflow manually.
6. Verify the Pages URL and the required public routes.

## Local commands

```sh
npm install
npm run dev
npm run validate
npm run preview
```

## Push commands

```sh
git init
git add .
git commit -m "Create initial developer website"
git branch -M main
git remote add origin https://github.com/sunil18Developer/sunil18Developer.github.io.git
git push -u origin main
```

Do not push unless you have reviewed the content.
