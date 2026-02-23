# EZSpell — AGENTS.md

> Shared infrastructure details: see [web-opt.com AGENTS.md](https://bitbucket.org/Geo4orce/web-opt.com/src/master/AGENTS.md)

- **Domain**: https://www.ezspell.com/
- **Tech Stack**: Svelte + Webpack + jQuery + SCSS
- **Server Path**: `/var/www/ezspell`

## Deploy
```bash
ssh geo@web-opt.com
cd /var/www/ezspell
git pull origin main
npm install
npm run build
```

## Local Dev
```bash
npm install
npm run dev
# http://localhost:3000/
```

## Notes
- Production uses Nginx to serve static `dist/` folder (no Express/PM2)
- Express server.js is for local development only
- npm scripts use bash syntax; npm is configured to use git-bash on Windows (`npm config set script-shell`)
