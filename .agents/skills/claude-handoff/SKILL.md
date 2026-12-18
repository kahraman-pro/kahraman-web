---
name: claude-handoff
description: >-
  Use this skill when the user switches from Claude Code to Antigravity (AGY) after hitting a rate limit or asks to continue unfinished work from Claude ("claude'dan kalan işi devam ettir", "kaldığımız yerden devam et").
---

# Claude Code <-> AGY Handoff Skill

When the user switches from Claude Code to AGY mid-task:

1. **Find This Project's Claude Folder:**
   - Claude Code keeps each project's memory and transcripts under `~/.claude/projects/`, in a folder named after the project's path with every character other than a letter or digit turned into `-`. From the repository root, run:
     ```bash
     CLAUDE_HISTORY=~/.claude/projects/$(pwd | sed 's#[^A-Za-z0-9]#-#g')
     ls "$CLAUDE_HISTORY"
     ```

2. **Read Working Style & Project Memory First:**
   - Read `"$CLAUDE_HISTORY/memory/MEMORY.md"` and every note it links to (a working-style note among them, when there is one).

3. **Find the Latest Claude Session Transcript (`.jsonl`):**
   - Run:
     ```bash
     ls -lt "$CLAUDE_HISTORY"/*.jsonl | head -n 3
     ```
   - Extract the last 30 user/assistant text messages from the newest `.jsonl` file using `python3` or `jq` (ignoring large tool results) to see what Claude was doing right before the limit hit.

4. **Check Working Tree State:**
   - Run `git status --short` and `git diff --stat` to see uncommitted changes left by Claude.
   - Resume immediately from the exact step where Claude stopped without asking the user to re-explain.
