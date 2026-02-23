---
description: Deploy EZSpell to production (commit, push, build on server)
---

1. Check for uncommitted changes. If there are any, stage all and commit with a descriptive message.
// turbo
2. Push to Bitbucket: `git push origin main`
// turbo
3. SSH to server and deploy: `ssh geo@web-opt.com "cd /var/www/ezspell && git pull origin main && npm install && npm run build"`
4. Verify the site is up: `ssh geo@web-opt.com "curl -s -o /dev/null -w '%{http_code}' https://www.ezspell.com/"`
