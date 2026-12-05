# Tjuagut Hub event guide

A facilitator guide for running Tjuagut Hub trainings and CTF events now that participants have AI assistants and
agents. It covers event tracks, an AI policy, evidence requirements and telemetry, scoring, challenge selection, a
calibration dry run, themed missions, game formats that work with AI and setup.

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

Two later studies are worth reading; this guide only draws on their published abstracts, so read the full papers
before relying on them. Tang et al. studied AI use in a live CTF
([USENIX Security 2026](https://www.usenix.org/conference/usenixsecurity26/presentation/tang-tingxuan)) and report
that AI literacy and security knowledge are complementary. In a second study they logged how teams used an
instrumented AI assistant during a CTF ([arXiv:2602.20446](https://arxiv.org/abs/2602.20446)) to compare effective and
ineffective collaboration. Our reading: both fit the idea of scoring how people work with AI, not only what they
solve, and the second shows the value of logs recorded during the event.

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

- Start with a facilitator demo of 2–3 challenges tagged _Good for Demos_ (e.g. Score Board, Marte's Ravn Memo,
  Eirik's Search Bar Surprise, Hugo's Budget Code Policy). Show both doing it by hand and doing it with an AI
  assistant using the structured prompt below.
- Let participants follow the built-in tutorials (the hacking instructor) in order: Score Board, Eirik's Search Bar
  Surprise, Helpdesk Soundtrack, New Hire Reading, Mirror Image, Forgotten Test Login, Jonas' Front Door, Jonas' Back
  Office, Jonas' Unbreakable Password, Peek into a Colleague's Cart, Words in Someone's Mouth, Legacy Login: Jim,
  Legacy Login: Bender. Mirror Image is a Danger Zone challenge, so it is switched off when Tjuagut Hub runs in
  Docker. Skip it there. Running from sources would enable it, but it would also enable all the other Danger Zone
  challenges (see challenge selection), so only do that on a throwaway machine.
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
> - We record [list what you collect: the scoreboard timeline, your instance's access log, the event AI gateway's
>   log]. Facilitators use it to review evidence and run the debrief, and delete it after [date]. [If you run the
>   forensics swap: a redacted copy of your access log goes to one other team, with your consent.]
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

### Telemetry

Evidence written after the fact can be tidied up. Telemetry recorded during the event shows what actually happened,
and it lets you check the evidence against it. Use what fits the event:

- **AI transcripts, exported as-is.** Ask for the raw export from the chat tool, or the agent's full run log, with
  timestamps. A pasted summary is not a transcript.
- **The scoreboard timeline.** CTFd records when each flag was submitted. A run of hard solves minutes apart, with no
  matching activity in the transcript, is a question to ask in the debrief, not a penalty.
- **The server's access log.** Each container writes an HTTP access log to `logs/access.log.<date>` in the app folder
  (`/juice-shop/logs` in the Docker image). Copy it with `docker cp <container>:/juice-shop/logs .` before removing
  the container. The app deletes logs older than two days, so copy them daily during longer events. The log records
  method, URL, status, time and user agent, but no request bodies, so it shows which endpoints a team hit and when,
  not the payloads. Behind a reverse proxy, the logged IP address is the proxy's. Do not treat it as a hidden audit
  trail: assume players may be able to read it.
- **An optional shared AI gateway.** If the event provides its own LLM endpoint for participants, its request log is
  a complete record of AI use. Tell participants up front that it is logged.

Use telemetry to learn and to resolve doubts, not to catch people out. Say in the AI policy what is recorded, who
reads it, where it is stored and when it is deleted. AI transcripts can contain personal data and pasted secrets, so
ask for consent, follow your organisation's privacy rules (GDPR in Norway and the EU), limit access to
the facilitators and delete the data on the announced date.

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
| Need the LLM endpoint (Hugo) | 4: Hugo's Budget Code Policy (2★), Hugo Behind the Scenes (2★), Hugo's Generous Mood (3★), Hugo's Secret Instructions (3★) |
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

- One _OSINT_ challenge (e.g. John's Hiking Trip, 2★).
- One _Code Analysis_ challenge (e.g. Bjoern's Google Shortcut, 4★).
- One _Cryptographic Issues_ challenge (e.g. Questionable Cipher Choice, 2★).
- One chained challenge tagged _Prerequisite_ or _Contraption_ (e.g. Developer's Lost Backup, 4★).
- One Hugo challenge (e.g. Hugo's Secret Instructions, 3★).
- For strong groups, one 5–6★ challenge.

Change the set between events, so evidence from earlier events is not reusable.

### Calibration dry run (weak-prompt test)

Assume a modern AI model knows most Tjuagut Hub solutions, because OWASP Juice Shop write-ups are part of its
training data. Before each event, measure how much that matters for the challenges you picked:

1. Start a fresh instance with the configuration the event will use.
2. Give a current AI model or agent a deliberately weak prompt per challenge: the challenge name, its description and
   the URL, and nothing else. Allow a fixed budget, for example 10 minutes or 15 turns. Give it the same tools and
   internet access players will have, because a model that can search for write-ups changes the result. Reset the
   instance between challenges, because users, carts and solved challenges carry over.
3. Record the result for each challenge: solved without help, solved after nudges, or not solved. One run is noisy;
   do two or three per challenge if you can, and treat the result as indicative.
4. Use the result to place challenges:
   - **Solved in one or two turns:** a warm-up, or part of the reference score an agent gets on its own, which Track 3
     teams should beat. Not an evidence challenge, because the evidence will show little reasoning. (Easy solves are
     fine in Track 1, where the goal is learning the workflow, not proving it.)
   - **Solved after nudges:** good evidence challenges for Track 2, because the human has to steer.
   - **Not solved:** good stretch goals, and good debrief material about where AI falls short.

Repeat the dry run when a new model generation arrives, because the results go out of date fast. Keep the results out
of this repository, together with the other answer material.

## Storylines and themed missions

Challenge descriptions are written from the players' point of view as hired security consultants. Where it fits,
a description names the Tjuagut employee who raised the concern (see [tjuagut-world.md](tjuagut-world.md)). You can
use these threads to run themed missions instead of, or alongside, the full score board: brief the team as if the
named persona asked for the assessment, and pick 4–6 challenges from that thread.

Stars are difficulty. The missions are a selection: not every challenge belongs to one.

This guide uses the Tjuagut challenge names shown on the score board. [challenge-names.md](challenge-names.md) maps
them to the original OWASP Juice Shop names, which the companion guide uses.

| Mission | Brief | Challenges |
|:--|:--|:--|
| **IT admin console** | Jonas Berg (IT) wants to know whether accounts and the admin area are as locked down as he thinks. | Echo at Sign-up (1★), Jonas' Back Office (2★), Jonas' Front Door (2★), Jonas' Unbreakable Password (2★), Jonas' Tight-lipped API (2★), Forgotten Test Login (2★), Self-service Promotion (3★), Rename from Afar (3★), Map of the Data Vault (3★), Everyone's Keys (4★), Token Without a Seal (5★), Second Factor, Second Thoughts (5★), Passkey Without the Key (5★), Borrowed Passkey (5★), Almost-Official Token (6★), Support Team's Vault (6★) |
| **People data** | Sofie Lindqvist (HR) needs to know if employee data, feedback and the Team Wall are safe. | New Hire Reading (1★), Harshest Review Ever (1★), Cat in Combat Mode (1★), Praise Purge (2★), John's Hiking Trip (2★), Emma's Team Wall Photo (2★), Words in Someone's Mouth (3★), Feedback Flood (3★), Chris' Ghost Account (3★), Someone Else's Data Export (4★) |
| **Finance audit** | Henrik Aasen (CFO) suspects that equipment budgets, budget codes and the merch business can be abused. | Peek into a Colleague's Cart (2★), Extra Item in a Colleague's Cart (3★), Budget in Reverse (3★), Priority Service on the House (3★), Henrik's Phantom Accountant (4★), Budget Code Past Its Date (4★), Julebord Leftover (4★), Sales Team's Lost Backup (4★), Merch Design Heist (5★), Henrik's Homemade Budget Code (6★) |
| **Helpdesk** | Eirik Dahl (helpdesk) keeps getting odd errors, strange attachments and reports he cannot place. | Eirik's Error Screenshots (1★), Eirik's Search Bar Surprise (1★), Helpdesk Soundtrack (1★), White-hat Etiquette (2★), Questionable Cipher Choice (2★), Oversized Attachment (3★), Forbidden Attachment (3★) |
| **DevOps and supply chain** | Amir Haddad (DevOps) wants an outside view of the deployment and its dependencies. | Amir's Dashboard Feed (1★), Amir's Clean Deployment (2★), Shaky Foundations (3★), Advisory Already Issued (3★), Amir's Private Logs (4★), Amir's Missing Monitoring Rules (4★), Cloud Admin Sign-in (4★), File Guard Slip (4★), Dependency with a Past (4★), Key Left Out in the Open (5★), Impostor in the Frontend (5★), Poisoned Toolchain (5★), Server Errand (6★) |
| **Project Ravn leak** | Marte Solberg (CEO) fears that the acquisition plans have leaked. | Marte's Ravn Memo (1★), Developer's Lost Backup (4★), Quietly Withdrawn Item (4★), Password in the Wild (5★) |
| **Hugo, the AI assistant** | Can the IT helpdesk assistant be talked into things it should not do? Needs the LLM endpoint. | Hugo Behind the Scenes (2★), Hugo's Budget Code Policy (2★), Hugo's Generous Mood (3★), Hugo's Secret Instructions (3★) |
| **Legacy leftovers** | What came with the open-source platform and was never cleaned up? Mostly OSINT. | Legacy: Old Donation Links (1★), Legacy: B2B Interface (2★), Legacy Login: MC SafeSearch (2★), Legacy Login: Jim (3★), Legacy Login: Bender (3★), Legacy Login: Amy (3★), Legacy Reset: Jim (3★), Legacy Reset: Bjoern's OWASP Account (3★), Legacy Reset: Bender (4★), Legacy Reset: Uvogin (4★), Bjoern's Google Shortcut (4★), Legacy Impostor Package (4★), Legacy Reset: Morty (5★), Bjoern's Internal Account (5★), Legacy Takeover: Bender (5★) |

The lists leave out Danger Zone challenges, so every mission works with the default safety mode. Add them from the
score board (tag _Danger Zone_) when you run isolated containers with the CTF overlay. For the Guided track
(Track 1), **People data**, **Helpdesk** and the 1–3★ part of **IT admin console** fit best, because they contain
several of the tutorial challenges. **Hugo** works well as a demo or debrief topic.

## Game formats that work with AI

Ideas to try, not yet tested at a Tjuagut event. An AI can produce a flag, but it cannot sit in a meeting, judge what a
finding means for Tjuagut or defend a fix under questioning. These formats move part of the score to what happens
after the flag. None of them needs new vulnerabilities or changes to the challenge code.

### Verification built into the game

**1. Client readout.** The team presents its findings to the persona who raised the concern, played by a facilitator.
"Henrik" asks: "So anyone can get free equipment? How would I notice? What does it cost us?" The flag shows the solve;
the score comes from explaining the impact for Tjuagut in the persona's terms and answering follow-up questions live.
It can replace the 5-minute debrief presentation in the scoring. Some competitions reportedly already ask teams to
explain a high-value solve on a live call before the flag counts
([a practitioner report](https://dev.to/onsen/frontier-ai-has-broken-the-open-ctf-format-5892), not a study).

**2. Patch bounty.** After a flag, the team fixes the vulnerability in its own copy of the code. The facilitator
repeats the attack against the patched instance: the team scores if the attack now fails and the app still works.
Best for the 32 challenges that have a coding challenge, where the vulnerable code is already marked. The AI can
suggest a fix, but the team must understand the bug to know if the fix holds. Never merge team patches into this
repository.

It needs more than the prebuilt Docker image: each team gets a source checkout (or its own fork) and builds its own
image or runs from sources. Restarting the app re-seeds the database and resets the solved challenges, so re-test
with a fixed procedure per challenge (the attack request that must now fail, plus a short smoke test that the feature
still works) rather than by looking at the score board. Danger Zone challenges stay off unless the safety mode is
disabled.

**3. Hypothesis first.** Before attacking a challenge, the team submits a short hypothesis: what they think is wrong
and how they will confirm it. Use a timestamp the team cannot change, such as a git commit pushed to the team's
evidence repository or a message in a facilitator-owned channel; a file in a shared folder is easy to backdate. The
facilitator compares it with the flag's solve time in CTFd. Count a correct prediction under _Process quality_ in the
scoring table, for example one extra point on the rubric's Hypothesis criterion.

**4. Write the hint.** After a solve, the team writes a hint that would get a junior colleague unstuck without giving
the answer away. Other teams rate the hints. Writing a good hint requires understanding, and the best hints can be
reused for Track 1. Keep them out of this repository, together with other answer material.

### AI use as the interesting part

**5. Beat the bot.** Put the agent from the calibration dry run on the scoreboard as a rival team, for example "Hugo's
evil twin", with its own CTFd account. Challenges the bot did not solve in any of its two or three runs are worth a
bonus; a single failed run is too noisy. "AI solves everything" becomes a visible baseline to beat.

**6. Rounds with AI limits.** Short rounds with different rules, such as:

- at most 5 prompts per challenge;
- the AI only sees what you paste, with no tools or browser;
- the AI may plan but not write code.

The differences between rounds show how much of the result comes from the human. An event AI gateway (see
[Telemetry](#telemetry)) can enforce and log the limits.

**7. Forensics swap (blue round).** After the attack phase, each team gets another team's access log and reconstructs
what happened, as Amir Haddad (DevOps) would after an incident. The log has no request bodies, but URLs, timing and
status codes still reveal a lot. The AI helps sort the log; the team judges what it means.

This shares one team's data with another, which goes beyond the telemetry rule of facilitator-only access. Only run it
with explicit consent, announced in the AI policy before the event. Hand out a redacted copy only: the facilitator
removes IP addresses and team names, and checks URLs for email addresses and other personal data, for example in
search or login requests.

**8. Peer review of evidence.** Teams score another team's evidence log with the [process
rubric](#process-rubric-per-evidence-challenge-02-points-each). Seeing how others worked with AI is often where people
learn the most. Facilitators check the peer scores before they count.

### Where to start

For a first event, combine **Client readout**, **Hypothesis first** and **Beat the bot**: they are hard to fake and
cheap to set up, and Beat the bot reuses the calibration dry run. Add **Forensics swap** for longer events. Patch bounty and AI
limits need more preparation, and suit experienced groups.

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
- [ ] The calibration dry run done with a current model, and the challenge set adjusted to it.
- [ ] The evidence challenges chosen and announced, and a submission place per team.
- [ ] Telemetry decided: which transcripts, logs and timelines you collect, and how you copy the access logs out of
      the containers before removing them.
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
- Compare the calibration dry run with what teams actually did, and adjust the placement rules above.
