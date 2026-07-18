# EZSpell

NATO Phonetic Alphabet spelling app — [ezspell.com](https://ezspell.com/)

Svelte + Webpack + jQuery + SCSS

## Local Dev
```bash
npm install
npm run dev
# http://localhost:3000/
```

Requires a `.env` file (see `.env.example`).

## Reproducible Local Test

Docker runs a clean Node 24 install, the Jest suite, the production Webpack build,
and serves the resulting `dist/` directory with nginx:

```bash
docker compose up --build
# http://localhost:4173/
```

Stop with `Ctrl+C`, then remove the local container and network:

```bash
docker compose down
```

The Docker workflow does not copy `.env`, host `node_modules`, or host `dist`
into the build context.

## Deployment Environments

- Production: `main` branch with `DEPLOY_ENV=prod`.
- Optional beta: `dev` branch with `DEPLOY_ENV=dev`.
- Production remains indexable. Dev emits `robots.txt` with `Disallow: /` and a
  `noindex,nofollow,noarchive` meta tag.
- `DEPLOY_ENV` is build configuration, not a secret.

Docker defaults to the production build. To verify the dev build:

```powershell
$env:DEPLOY_ENV = 'dev'
docker compose up --build
```

## Source and Hosting

- GitHub [geo4orce/ezspell](https://github.com/geo4orce/ezspell) is the primary repository and deployment source.
- Bitbucket is retained as historical/reference source during the hosting migration.
- Production currently serves the static build; migration work is lift-and-shift and should not change application behavior.

# Todo

bug:

- Custom alphabet settings persist after reload.
- Reverting a customized entry to its default does not persist.
- Cause: delete($store[key]) does not notify the Svelte writable store/localStorage subscriber.
