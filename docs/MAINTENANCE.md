# Maintenance (Phase 20) — under an hour a month

## Monthly
- On a branch: `npm outdated`, update, `npm audit`, then `npm run typecheck && npm run lint && npm test && npm run build && npm run test:e2e`.
- Check links, run Lighthouse on the preview, verify backups.

## Quarterly
- Review content, skills, CV dates (`content/cv.ts → lastUpdated`), analytics. Rebuild CVs: `npm run build:cv`.

## Per new project (~30 min)
```bash
npm run new:project -- photography "Durga Puja 2026" festivals   # creates + registers the file
npm run media:images -- photography                               # after adding masters
npm run github:facts                                              # coding projects with a repo
npm run dev                                                       # check it, then PR → preview → merge
```

## Every six months
- Rotate `EMAIL_API_KEY`, `TURNSTILE_SECRET_KEY`, `GITHUB_READONLY_TOKEN`. Check domain renewal: [EDIT: date].

## Yearly
- Review the design for a refresh, not a rebuild. Consider a CMS once updates exceed ~2 per month.

## Deployment log
| Date | Version | Change | By |
|---|---|---|---|
| [EDIT] | v1.0.0 | First public release | Somnath |
