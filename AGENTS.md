# EZSpell — AGENTS.md

> Shared infrastructure and migration details are maintained in the separate `infra` repository.

- **Domain**: https://ezspell.com/
- **Tech Stack**: Svelte + Webpack + jQuery + SCSS
- **Server Path**: `/var/www/ezspell.com`

## Deploy
GitHub `geo4orce/ezspell` is the primary source repository and intended DigitalOcean App Platform deployment source.

Bitbucket and `bitbucket-pipelines.yml` are retained as historical/reference deployment material until the App Platform migration is verified. Do not assume Bitbucket Pipeline pushes define the current deployment workflow.

The hosting migration is lift-and-shift: preserve the existing static application's behavior and defer framework, dependency, and feature changes.

## Local Dev
```bash
npm install
npm run dev
# http://localhost:3000/
```

For a clean, OS-agnostic production-build check:

```bash
docker compose up --build
# http://localhost:4173/
```

`Dockerfile.local` is intentionally not named `Dockerfile`; DigitalOcean App
Platform must continue to detect and use the Node buildpack for production.

## Workflows
- `/deploy` — historical Bitbucket deployment workflow; verify before use
- `/maintain` — monthly dependency update (npm update, audit, test, build)

## Notes
- Production uses Nginx to serve static `dist/` folder (no Express/PM2)
- Express server.js is for local development only
- npm scripts use bash syntax; npm is configured to use git-bash on Windows (`npm config set script-shell`)
- Docker verification runs clean install, tests, and production build before serving static `dist/` output.

## Deployment Environments

- `main` deploys the production static app with `DEPLOY_ENV=prod`.
- `dev` deploys the optional beta app with `DEPLOY_ENV=dev`.
- `DEPLOY_ENV` is a non-secret build-time setting. It selects the generated robots policy and dev-only `noindex` metadata.
- Promote a tested beta by merging `dev` into `main`.
