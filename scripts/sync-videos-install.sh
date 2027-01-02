#!/bin/bash
# Switches on the daily run of scripts/sync-videos.mjs on this Mac (docs/VIDEO-SYNC.md). Safe to run again.
# It works in its own copy of the repository, so it never touches the working folder or unfinished work.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
base="$HOME/Library/Application Support/portfolio-video-sync"
label="com.somnath.portfolio-videos"
plist="$HOME/Library/LaunchAgents/$label.plist"

mkdir -p "$base"
[ -d "$base/repo/.git" ] || git clone -q "$(git -C "$here" remote get-url origin)" "$base/repo"
git -C "$base/repo" fetch -q origin main && git -C "$base/repo" reset -q --hard origin/main
git -C "$base/repo" config user.name "$(git -C "$here" config user.name)"
git -C "$base/repo" config user.email "$(git -C "$here" config user.email)"
mkdir -p "$base/repo/.vercel" && cp "$here/.vercel/project.json" "$base/repo/.vercel/"
[ -f "$base/repo/.git/portfolio-video-sync" ] || touch "$base/repo/.git/portfolio-video-sync"

cat > "$plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>Label</key><string>$label</string>
	<key>ProgramArguments</key>
	<array>
		<string>/usr/bin/caffeinate</string><string>-i</string>
		<string>$(command -v node)</string>
		<string>$base/repo/scripts/sync-videos.mjs</string><string>--publish</string>
	</array>
	<key>EnvironmentVariables</key>
	<dict><key>PATH</key><string>$(dirname "$(command -v node)"):/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin</string></dict>
	<key>StartCalendarInterval</key>
	<array>
		<dict><key>Hour</key><integer>11</integer><key>Minute</key><integer>30</integer></dict>
		<dict><key>Hour</key><integer>20</integer><key>Minute</key><integer>15</integer></dict>
	</array>
	<key>StandardOutPath</key><string>$base/sync.log</string>
	<key>StandardErrorPath</key><string>$base/sync.log</string>
</dict>
</plist>
PLIST
plutil -lint -s "$plist"
launchctl bootout "gui/$(id -u)/$label" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$plist"
echo "On: every day at 11:30 and 20:15. Log: $base/sync.log"
