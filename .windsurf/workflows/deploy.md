---
description: Deploy EZSpell to production (commit, push, build on server)
---

Full pipeline with fail-fast — abort and report on any failure.

// turbo
1. Tests: `npm test`

// turbo
2. Build: `npm run build`

3. If there are uncommitted changes, stage all and commit with a descriptive message. If clean, skip to step 4.

4. Push: `git push origin main`

5. SSH deploy: `ssh geo@web-opt.com "export NVM_DIR=~/.nvm && source ~/.nvm/nvm.sh && cd /var/www/ezspell && git pull origin main && npm install && npm run build"`

// turbo
6. Verify: `ssh geo@web-opt.com "curl -s -o /dev/null -w '%{http_code}' https://www.ezspell.com/"`
