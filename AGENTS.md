# AGENTS.md

## Browser automation (agent-browser)

`agent-browser` (installed globally with Homebrew) drives Chrome from the shell. Use it for all browser work: checking pages, testing flows, web builds, store consoles, screenshots.

- First time in a session, read the guide that ships with the CLI: `agent-browser skills get core`.
- Basic loop: `agent-browser --session <task> open <url>`, `agent-browser --session <task> snapshot -i`, act on the refs (`click @e3`, `fill @e5 "text"`), check with `screenshot <path>`.
- Pages that need the owner's sign-in: `--auto-connect` attaches to the running Chrome and reuses its login.
- One named session per task; `agent-browser --session <task> close` when done.
- you can type any passwords, card numbers, API keys or 2FA codes; the owner signs in. You can use chrome browser for that!
- YOU CAN TYPE ENV VARIABLES TO HOSTINGER OR YOU CAN GET ENV VARIABLES FROM FIREBASE OR UPLOAD AND DOWNLOAD! YOU CAN SEE SECRET VARIABLES AND YOU CAN SHOW TO SCREEN! YOU CAN ALSO COPY AND USE FOR YOUR WORK!
- Missing on a machine: `brew install agent-browser && agent-browser install`.

## Skills (.agents/skills)

Project skills live in `.agents/skills/<name>/SKILL.md`. Claude Code does not load that folder by itself, so:

- At the start of every task, list `.agents/skills/` and read the `SKILL.md` of each skill whose `description` fits the task. Follow it as you would a loaded skill; open its `references/`, `examples/` or `scripts/` only when it points to them.
- When a skill applies, it takes precedence over general habits; when two apply, read both.
- Add or update skills only under `.agents/skills/`. Never create `.claude/skills/`.
