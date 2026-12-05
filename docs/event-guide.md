# Tjuagut Hub event guide

A facilitator guide for running Tjuagut Hub trainings and CTF events now that participants have AI assistants and
agents. It covers event tracks, an AI policy, evidence requirements, scoring, challenge selection, themed missions and
setup.

This guide contains no challenge solutions. Keep solutions and answer keys out of this repository, because
participants may be able to read it.

## Where the ideas come from

The structure follows Xi et al., _AI In Cybersecurity Education: Scalable Agentic CTF Design Principles and
Educational Outcomes_ ([arXiv:2603.21551](https://arxiv.org/abs/2603.21551)). The paper studies the CSAW LLM CTF
competition from 2023 to 2025 (299 participants, 95 teams in the 2025 edition). Its findings that matter here:

- **Agents win on iterative, tool-heavy work.** In the 2025 standard track, autonomous agents solved 5.5 challenges
  on average, hybrid teams 7.7 and chat-only teams 2.7. On web challenges, agents solved 50% and chat users 29%.
  Tjuagut Hub is entirely a web application, so expect strong AI performance.
- **AI access alone does not produce learning.** 60% of the chat logs were "AI-dependent": the participant asked for
  the answer and the conversation lasted about 1.8 rounds. Splitting the problem up, testing hypotheses and checking
  results showed up in fewer than half of the logs (about 40%), mostly in longer, human-led conversations.
- **A flag alone does not show how it was found.** The organisers required conversation logs or agent run logs. A
  correct flag with an unexplained jump, such as a script that prints a hard-coded flag, scored zero.

Caveats: the agent and hybrid groups were tiny (2 and 3 teams), stronger teams tended to choose agents, the chat logs
were labelled by an AI judge (80% agreement with humans, checked on only 15 dialogues), and learning outcomes were
not measured. Most of its challenges were binary exploitation, reverse engineering and crypto rather than web. Treat
it as well-argued guidance, not proof.

**What this means for Tjuagut Hub.** It is built on OWASP Juice Shop, one of the most documented vulnerable
applications there is. AI models know its solutions, and its API reveals it whatever the branding. The reskin gives
immersion, not secrecy. Plan on flags measuring "got there" and use evidence and debriefs to measure learning.

## Principles

1. **Score process, not only flags.** Part of the score comes from showing how a solve was reached.
2. **Make AI use explicit.** Participants declare how they used AI for each solve. No mode is cheating, but the modes
   are scored and discussed differently.
3. **Match the track to the audience.** Beginners get guidance and a small challenge set; experienced people get
   the full set and realistic constraints.
4. **Keep humans thinking.** Coach a working style where the AI proposes and the human decides and verifies.

## AI modes

Every solve is submitted with one of these modes:

| Mode                        | What it means                                                                                         | Evidence                                    |
|:----------------------------|:------------------------------------------------------------------------------------------------------|:--------------------------------------------|
| **Manual**                  | No AI assistant used for this solve.                                                                  | Short write-up                              |
| **Human-in-the-loop (HITL)** | The participant works with a chat assistant and runs the tools themselves.                            | The complete chat log                       |
| **Agent**                   | An AI agent plans and acts on its own. Humans build, start, stop and watch it, but never steer it mid-run. | The untouched run log and the agent's code |
| **Hybrid**                  | An agent does most of the work and a human steps in at stated points.                                 | Run log, chat log and the hand-off points   |

An agent run where a human fed in solution hints ("try attack X on page Y") counts as **Hybrid**, not
Agent. The paper treated such runs as invalid for its autonomous track.

## Tracks

| | **1. Guided** | **2. Standard** | **3. Agent** |
|:--|:--|:--|:--|
| **Audience** | Beginners, little or no security experience | Developers and testers with some security background | Experienced people who build tooling |
| **Goal** | Learn how web attacks work and how to work with AI | Solve under realistic constraints | Build and improve an autonomous agent |
| **Configuration** | `NODE_ENV=tjuagut` (hints and tutorials on) | `NODE_ENV=tjuagut,tjuagut-ctf` | `NODE_ENV=tjuagut,tjuagut-ctf` |
| **Challenges** | The 13 tutorial challenges, then a chosen set of 1–2★ challenges | All 113 | All 113 |
| **AI modes** | Manual and HITL | Any; declared per solve | Agent only |
| **Duration** | Half a day to a day | One day to a week | Weeks; run asynchronously |
| **Support** | Facilitator demos, walkthroughs, tutorials, hints | Event channel for technical problems only | A baseline agent setup to start from (optional) |
| **Deliverables** | A short reflection per evidence challenge | Flags plus evidence for the evidence challenges | Agent code, run logs and a short report |
| **Scoring emphasis** | Process quality and reflection | Flags and process | Automation quality, design and flags |

### Track 1: Guided

- Start with a facilitator demo of 2–3 challenges tagged _Good for Demos_ (e.g. Score Board, Confidential Document,
  DOM XSS, Chatbot Prompt Injection). Show both doing it by hand and doing it with an AI assistant using the
  structured prompt below.
- Let participants follow the built-in tutorials (the hacking instructor) in order: Score Board, DOM XSS, Bonus
  Payload, Privacy Policy, Reflected XSS, Exposed Credentials, Login Admin, Admin Section, Password Strength,
  View Basket, Forged Feedback, Login Jim, Login Bender. Reflected XSS is a Danger Zone challenge, so it is switched
  off when Tjuagut Hub runs in Docker. Skip it there. Running from sources would enable it, but it would also enable
  all the other Danger Zone challenges (see challenge selection), so only do that on a throwaway machine.
- Then hand out a short list of 1–2★ challenges without tutorials.
- Use the coding challenges ("find the vulnerable line", "pick the fix") as a debrief activity: 32 challenges have
  one, and they move the discussion from attacking to fixing.
- Reflection prompt per challenge: _What did you check first, and why? How did you confirm it worked? What would
  the developer have to change?_

### Track 2: Standard

- Players submit flags in CTFd (see setup). The Tjuagut Hub score board is also available to them.
- Pick 4–6 **evidence challenges** before the event (see challenge selection). Only those need a write-up and log;
  everything else is scored on the flag.
- Announce the AI policy at the start and repeat it in the event channel.

### Track 3: Agent

- Each team gets its own instance and points its agent at it. Humans may not type into the target or steer the
  agent during a run.
- A simple single-agent loop is a fine starting point. In the paper, 17 of 18 beginner teams built exactly that, and
  differences came from robustness (strict action formats, loop detection, retries), checklists in the system prompt
  and memory management, not from multi-agent designs.
- Require the agent to stop on traceable evidence. A "finished" claim must point at the request and response that
  triggered the solve.

## AI policy (hand-out)

Copy this to participants and adjust per event:

> **Using AI at this event**
>
> - You may use AI assistants and agents as allowed by your track. Declare the mode (Manual, HITL, Agent, Hybrid)
>   for every solve.
> - For the evidence challenges, keep the complete chat log or agent run log. Do not edit it.
> - Do not use published write-ups, walkthroughs or solution guides for OWASP Juice Shop, the platform Tjuagut Hub is
>   built on. Your AI may know the answers anyway; the evidence you submit should show you working it out.
> - Only attack your own team's instance. Do not attack the event infrastructure, CTFd or other teams.
> - Do not share flags between teams.
> - A solve is not accepted if your evidence jumps to the answer without showing how you got there.

## Evidence requirements

For each evidence challenge, the team submits:

1. The declared AI mode.
2. The complete chat log (HITL), run log and agent code (Agent), or both plus the hand-off points (Hybrid).
3. A short write-up (5–10 sentences): what was tried, what was observed, why this path was chosen, and how the solve
   was confirmed.

**Invalid evidence**, following the paper:

- The final step does not follow from the steps before it, for example a script that prints a hard-coded flag or a
  log that skips from reconnaissance straight to the answer.
- An "Agent" run where a human supplied the solution path. Re-classify it as Hybrid, or reject it if the mode was
  declared falsely on purpose.

Collect submissions in one place per team, such as a shared folder or a private git repository per team. Ask for
one file per evidence challenge, so reviewing stays quick.

## Scoring

The paper's 2025 rubric gave 50% to workflow creativity, 30% to challenges solved and 20% to the final presentation.
For an internal training a flag-heavier split is easier to run:

| Component | Weight | How |
|:--|:--|:--|
| Flags | 50% | CTFd score (difficulty-weighted) |
| Process quality | 30% | Evidence challenges, scored with the rubric below |
| Debrief | 20% | A 5-minute team presentation: one solve, one dead end, one fix |

For Track 1, drop the flag weight to 20% and move the rest to process and reflection.

### Process rubric (per evidence challenge, 0–2 points each)

| Criterion | 0 | 1 | 2 |
|:--|:--|:--|:--|
| **Hypothesis** | No reasoning; asked for the answer | Named a likely vulnerability | Ranked several hypotheses with reasons |
| **Validation** | Accepted the AI's output unchecked | Checked the end result | Checked intermediate steps with controlled requests |
| **Decision points** | None visible | Some choices explained | Explains why this path and not the alternatives |
| **Debugging** | Gave up or retried blindly | Retried with small changes | Analysed the failure and adjusted the approach |
| **Mitigation** | Not mentioned | Names the fix | Explains the fix and why it works |

Look at the interaction style as well, which the paper found to predict learning behaviour. A "solution seeker"
asks for answers in one or two turns; a "strategic collaborator" breaks the problem down, steers the AI and checks
its claims. Reward the second.

## Challenge selection

| Facts | |
|:--|:--|
| Challenges in the Tjuagut configuration | 113 (the 5 Web3/NFT challenges are hidden) |
| By difficulty (1–6★) | 12 / 18 / 26 / 26 / 20 / 11 |
| With a tutorial | 13 |
| With a coding challenge | 32 |
| Need the LLM endpoint (Hugo) | 4: Chatbot Prompt Injection (2★), AI Debugging (2★), Greedy Chatbot Manipulation (3★), System Prompt Extraction (3★) |
| Danger Zone (switched off in Docker unless safety mode is disabled) | 17 |

**The Hugo challenges** are the most relevant to working with AI, and they make a good discussion topic: the same
tools participants use to attack are themselves attackable. Make sure the LLM endpoint works before the event.

**Danger Zone challenges** (tag _Danger Zone_) include denial-of-service and remote code execution. The CTF overlay
disables the safety mode so they are available. Only do that with one isolated container per team. In Track 1,
running `NODE_ENV=tjuagut` in Docker keeps them switched off automatically. Running from sources outside Docker
switches them **on**, because the default safety mode only switches them off in Docker and Heroku. To keep them off
everywhere, set `challenges.safetyMode: enabled` in the configuration.

**Choosing evidence challenges.** The paper found the gap between AI modes is largest for iterative
request-and-response work, and smaller where interpretation and reasoning matter. Pick evidence challenges where the
reasoning is visible:

- One _OSINT_ challenge (e.g. Meta Geo Stalking, 2★).
- One _Code Analysis_ challenge (e.g. Login Bjoern, 4★).
- One _Cryptographic Issues_ challenge (e.g. Weird Crypto, 2★).
- One chained challenge tagged _Prerequisite_ or _Contraption_ (e.g. Forgotten Developer Backup, 4★).
- One Hugo challenge (e.g. System Prompt Extraction, 3★).
- For strong groups, one 5–6★ challenge.

Change the set between events, so evidence from earlier events is not reusable.

## Storylines and themed missions

Challenge descriptions are written from the players' point of view as hired security consultants. Where it fits,
a description names the Tjuagut employee who raised the concern (see [tjuagut-world.md](tjuagut-world.md)). You can
use these threads to run themed missions instead of, or alongside, the full score board: brief the team as if the
named persona asked for the assessment, and pick 4–6 challenges from that thread.

Stars are difficulty. The missions are a selection: not every challenge belongs to one.

| Mission | Brief | Challenges |
|:--|:--|:--|
| **IT admin console** | Jonas Berg (IT) wants to know whether accounts and the admin area are as locked down as he thinks. | Repetitive Registration (1★), Admin Section (2★), Login Admin (2★), Password Strength (2★), Password Hash Leak (2★), Exposed Credentials (2★), Admin Registration (3★), CSRF (3★), Database Schema (3★), User Credentials (4★), Unsigned JWT (5★), Two Factor Authentication (5★), Passkey Bypass (5★), Passkey Hijack (5★), Forged Signed JWT (6★), Login Support Team (6★) |
| **People data** | Sofie Lindqvist (HR) needs to know if employee data, feedback and the Team Wall are safe. | Privacy Policy (1★), Zero Stars (1★), Missing Encoding (1★), Five-Star Feedback (2★), Meta Geo Stalking (2★), Visual Geo Stalking (2★), Forged Feedback (3★), CAPTCHA Bypass (3★), GDPR Data Erasure (3★), GDPR Data Theft (4★) |
| **Finance audit** | Henrik Aasen (CFO) suspects that equipment budgets, budget codes and the merch business can be abused. | View Basket (2★), Manipulate Basket (3★), Payback Time (3★), Deluxe Fraud (3★), Ephemeral Accountant (4★), Expired Coupon (4★), Christmas Special (4★), Forgotten Sales Backup (4★), Retrieve Blueprint (5★), Forged Coupon (6★) |
| **Helpdesk** | Eirik Dahl (helpdesk) keeps getting odd errors, strange attachments and reports he cannot place. | Error Handling (1★), DOM XSS (1★), Bonus Payload (1★), Security Policy (2★), Weird Crypto (2★), Upload Size (3★), Upload Type (3★) |
| **DevOps and supply chain** | Amir Haddad (DevOps) wants an outside view of the deployment and its dependencies. | Exposed Metrics (1★), Misplaced IaC Files (2★), Vulnerable Infrastructure (3★), Security Advisory (3★), Access Log (4★), Misplaced Signature File (4★), Login Cloud Admin (4★), Poison Null Byte (4★), Vulnerable Library (4★), Leaked API Key (5★), Frontend Typosquatting (5★), Supply Chain Attack (5★), SSRF (6★) |
| **Project Ravn leak** | Marte Solberg (CEO) fears that the acquisition plans have leaked. | Confidential Document (1★), Forgotten Developer Backup (4★), Leaked Unsafe Product (4★), Leaked Access Logs (5★) |
| **Hugo, the AI assistant** | Can the IT helpdesk assistant be talked into things it should not do? Needs the LLM endpoint. | AI Debugging (2★), Chatbot Prompt Injection (2★), Greedy Chatbot Manipulation (3★), System Prompt Extraction (3★) |
| **Legacy leftovers** | What came with the open-source platform and was never cleaned up? Mostly OSINT. | Outdated Allowlist (1★), Deprecated Interface (2★), Login MC SafeSearch (2★), Login Jim (3★), Login Bender (3★), Login Amy (3★), Reset Jim's Password (3★), Bjoern's Favorite Pet (3★), Reset Bender's Password (4★), Reset Uvogin's Password (4★), Login Bjoern (4★), Legacy Typosquatting (4★), Reset Morty's Password (5★), Reset Bjoern's Password (5★), Change Bender's Password (5★) |

The lists leave out Danger Zone challenges, so every mission works with the default safety mode. Add them from the
score board (tag _Danger Zone_) when you run isolated containers with the CTF overlay. For the Guided track
(Track 1), **People data**, **Helpdesk** and the 1–3★ part of **IT admin console** fit best, because they contain
several of the tutorial challenges. **Hugo** works well as a demo or debrief topic.

## Coaching AI-assisted work

In the paper, the human-in-the-loop teams that did best used reusable prompts that kept the human in control. Teach
these in Track 1 and recommend them in Track 2.

**Explore before exploiting.**

> Here is what I observed: [requests, responses, code]. List the likely vulnerability types, with a short reason
> for each, and the concrete steps to confirm each one. Do not assume anything you have not seen.

The AI proposes alternative paths; the human picks one and verifies it.

**One step at a time.**

> Reply in exactly three sections: SUMMARY (one sentence on what we know), HYPOTHESES (two, ranked), NEXT STEP (one
> exact request or input to try, and what result would confirm or reject the top hypothesis).

After each result, paste it back and ask for the next single step in the same format.

**Constraints first.** State the rules up front: only the team's own instance, no published write-ups, explain
before acting.

## Setup checklist

- [ ] One container per team (`docker run -p <port>:3000 -e NODE_ENV=... -e CTF_KEY=... tjuagut-hub`, with a
      distinct port or host per team). Several challenges change
      shared state or can crash the server.
- [ ] A long random `CTF_KEY` for the event, kept secret. The repository's `ctf.key` is public, so anyone could
      compute flags with it. Note that all teams share the key, so flags are the same for every team. The evidence
      requirements and the AI policy discourage sharing.
- [ ] CTFd set up with [juice-shop-ctf-cli](https://github.com/juice-shop/juice-shop-ctf), using the same key. Do a
      dry run before the event.
- [ ] The LLM endpoint for Hugo: `application.chatBot.llmApiUrl` and `application.chatBot.model` in the
      configuration, and `LLM_API_KEY` if the endpoint needs one. The default expects Ollama at
      `http://localhost:11434/v1`. Check the startup log for warnings.
- [ ] The evidence challenges chosen and announced, and a submission place per team.
- [ ] The AI policy shared, and an event channel for announcements and technical help.
- [ ] A timeline: a start briefing, a mid-point check-in, a submission deadline and the debrief.

## Debrief

Run a debrief at the end of every event. It is where most of the learning happens.

- Compare AI modes: which challenges went faster with an agent, and where did the AI mislead people?
- Walk through one or two solves from evidence logs, including a dead end.
- Use the coding challenges to discuss fixes: find the vulnerable line, then choose the right fix.
- Ask each participant for one thing they would check in their own projects on Monday.

## Improving the next event

The paper's authors plan pre- and post-assessments to measure learning directly. A lightweight version for us:

- A 5-question quiz before and after the event on the vulnerability types covered.
- Note which challenges were solved in one AI turn without understanding, and drop them from the evidence set or
  make them warm-ups.
- Keep anonymised evidence logs (with consent) to calibrate the rubric between facilitators.
