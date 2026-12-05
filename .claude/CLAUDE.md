# Claude AI Assistant Guidelines

This file provides context for the Claude AI assistant when contributing to OWASP Juice Shop.

**Important**: The primary authoritative source for all AI contributions is the [root AGENTS.md](../AGENTS.md). Please refer to that file for comprehensive guidelines, project overview, and shared skills.

**Skill Discovery**: Before performing any task, check if a matching skill exists by reading the `Skills` section of [AGENTS.md](../AGENTS.md). If a relevant skill is found, read and follow its `SKILL.md` from `.ai/skills/` before proceeding.



## Fork Workflow (Tjuagut Consulting Intranet CTF)

This fork is being rebuilt as the Tjuagut Consulting public website and employee intranet (see the "Fork Context" section of [AGENTS.md](../AGENTS.md)).

**Phase review is mandatory**: at the end of every phase or batch, launch the `phase-reviewer` agent (`.claude/agents/phase-reviewer.md`, runs on Sonnet) with the phase name and the base ref the phase started from. Fix or explicitly explain every finding before reporting the phase as done, and summarize the review outcome to the user.
