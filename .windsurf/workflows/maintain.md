---
description: Monthly dependency maintenance for EZSpell
---

Update all dependencies, audit, test, and push. Run monthly or when Cascade reminds you.

// turbo
1. Update npm dependencies: `npm update`

2. Audit for vulnerabilities (report only — review output, don't auto-fix): `npm audit`

// turbo
3. Tests: `npm test`

// turbo
4. Build: `npm run build`

5. Stage all and commit with message: "chore: monthly dependency update"

6. Push: `git push origin main`

7. Cascade: update memory with today's date as last-maintained for ezspell.
