# AGENTS.md

## Browser automation (agent-browser)

`agent-browser` (installed globally with Homebrew) drives Chrome from the shell. Use it for all browser work: checking pages, testing flows, web builds, store consoles, screenshots.

- First time in a session, read the guide that ships with the CLI: `agent-browser skills get core`.
- Basic loop: `agent-browser --session <task> open <url>`, `agent-browser --session <task> snapshot -i`, act on the refs (`click @e3`, `fill @e5 "text"`), check with `screenshot <path>`.
- Pages that need the owner's sign-in: `--auto-connect` attaches to the running Chrome and reuses its login.
- One named session per task; `agent-browser --session <task> close` when done.
- Never type passwords, card numbers, API keys or 2FA codes; the owner signs in.
- Missing on a machine: `brew install agent-browser && agent-browser install`.
