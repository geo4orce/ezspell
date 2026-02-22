# EZSpell - Development & Deployment Information

## Repository
- **Code**: Bitbucket (origin) - git@bitbucket.org:Geo4orce/ezspell.git
- **Domain**: https://www.ezspell.com/
- **Tech Stack**: Svelte + Express.js + Webpack + jQuery + SCSS

## Server Access
- **Server**: web-opt.com (SSH: geo@web-opt.com)
- **SSH Key**: bitbucket4_ed25519 (geo@web-opt.com server)
- **Node.js**: v22 LTS
- **Web Server**: Nginx (static dist/ serving, no PM2 needed)

## Deployment Commands
```bash
# SSH to server
ssh geo@web-opt.com

# Deploy application
cd /var/www/ezspell
git pull origin main
npm install
npm run build

# Nginx management
sudo nginx -t
sudo systemctl reload nginx

# SSL certificate
sudo certbot --nginx -d ezspell.com -d www.ezspell.com
```

## Local Development
```bash
npm install
npm run dev
# http://localhost:3000/
```

## Notes
- Production uses Nginx to serve static `dist/` folder (no Express/PM2)
- Express server.js is for local development only
- npm scripts use bash syntax; npm is configured to use git-bash on Windows (`npm config set script-shell`)
- Migrated from Heroku (Feb 2026), git history preserved
