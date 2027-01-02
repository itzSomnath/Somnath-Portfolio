# New videos appear by themselves

The AI Video Automation page shows the newest 8 short and 2 long videos of "Aisa Kyun Bhai?". A program on Somnath's Mac
looks for new ones every day at 11:30 and 20:15 (the videos come out at 19:00, the long one on Tuesday at 11:00). If the Mac
sleeps at that time, it runs when the Mac wakes up. It uses no AI.

1. It reads the channel's own records (read only) and takes videos marked "public".
2. It asks YouTube whether everybody can see the video. Scheduled, private and deleted videos are left out.
3. It writes `content/generated/ai-videos.json`, the covers and their blur previews, runs the type check and the unit tests, commits,
   pushes and deploys, and checks the live page.

If anything is unclear (no internet, YouTube down), nothing changes and the next run tries again. After two failures in a row
the Mac shows a notification.

- It works in its own copy: `~/Library/Application Support/portfolio-video-sync/repo`. Log: `sync.log` beside it.
- Because it pushes to `main`, run `git pull` before working on the site.
- Switch on, or repair: `bash scripts/sync-videos-install.sh`
- Run now: `launchctl kickstart gui/$(id -u)/com.somnath.portfolio-videos`
- Switch off: `launchctl bootout gui/$(id -u)/com.somnath.portfolio-videos` and delete
  `~/Library/LaunchAgents/com.somnath.portfolio-videos.plist`
- How many videos: `SHORTS` and `LONGS` in `scripts/sync-videos.mjs`.
