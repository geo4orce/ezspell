# EZSpell — AGENTS.md

> Shared infrastructure details: see [web-opt.com AGENTS.md](https://bitbucket.org/Geo4orce/web-opt.com/src/master/AGENTS.md)

- **Domain**: https://ezspell.com/
- **Tech Stack**: Svelte + Webpack + jQuery + SCSS
- **Server Path**: `/var/www/ezspell.com`

## Deploy
```bash
npm run build
rsync -azP --delete dist/ deploy@web-opt.com:/var/www/ezspell.com/releases/<version>/
ssh deploy@web-opt.com "ezspell.com <version>"
```

## Local Dev
```bash
npm install
npm run dev
# http://localhost:3000/
```

## Workflows
- `/deploy` — full build, test, push, rsync, release switch
- `/maintain` — monthly dependency update (npm update, audit, test, build)

## Notes
- Production uses Nginx to serve static `dist/` folder (no Express/PM2)
- Express server.js is for local development only
- npm scripts use bash syntax; npm is configured to use git-bash on Windows (`npm config set script-shell`)
