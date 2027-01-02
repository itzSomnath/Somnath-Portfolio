# Reels from Instagram

The owner asked (2 Jan 2027) that new reels on their own account, instagram.com/_.itz.somnath._, come to the Visual Edit page without
being asked for each time. The channel "Aisa Kyun Bhai?" is **not** meant.

1. `git pull`, then `node scripts/reels.mjs list`. "Nothing new": stop. An error: change nothing, try again another day.
2. For each new reel find the export on the Mac (same length, recent date; look in "Bussiness_01 (Creative)" and
   "Learning_Video Editing_Cohort/Exports"). Not there: `node scripts/reels.mjs fetch <id> <file.mp4>`.
3. Look at frames from the whole video, then pick a good second for the cover:
   `node scripts/reels.mjs media <file> <slug> <second>`.
4. Write `content/projects/visual-editing/<slug>.ts` like `one-dot.ts`, add it to `content/projects/index.ts`, and add a row to
   `docs/permissions-log.md`. `order` is the highest one plus 1; not `featured`. Date: the Instagram post date in Indian time.
5. `npm run build`, `npx vitest run`, `npx tsc --noEmit`, `npm run -s check:content`, look at the page, commit, push, deploy, check the live page.

## What the text may say

- Only what the video, its caption or the owner's own notes show. No invented clients, numbers or people.
- Credit whoever shot it. Caption and notes do not say who: credit the editing only, and tell the owner that the shoot credit is open.
- Course or practice work says so, and names whose footage it is.
- Do not add, but tell the owner: reels that show a private family moment, a child as the main subject, or a client's work that is not public yet,
  and personal posts that are not editing work.
- A reel the owner does not want here: put its id in `scripts/reels-skip.json`.
