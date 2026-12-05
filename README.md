# ![Tjuagut Hub](frontend/src/assets/public/images/tjuagut_logo.png) Tjuagut Hub

**Tjuagut Hub** is the employee intranet portal of _Tjuagut Consulting AS_, a fictional consulting firm in Oslo.
Employees use it to order equipment and merch, open helpdesk tickets, return hardware, post on the team wall and ask
Hugo, the IT helpdesk assistant.

![Tjuagut Hub equipment & merch portal](screenshots/tjuagut-hub.png)

It is also **deliberately insecure**. Tjuagut Hub is a training target for internal security trainings and CTF
events. Players act as security consultants hired by Tjuagut to assess the portal: each challenge is a finding to
prove, often raised by one of the (fictional) employees, and flags are collected along the way.

> :warning: **Never expose Tjuagut Hub to the internet or to an untrusted network.** It contains real, exploitable
> vulnerabilities, including remote code execution when the safety mode is disabled. Run it locally, or in an isolated
> container per player or team.

Tjuagut Hub is a reskin of [OWASP Juice Shop](https://github.com/juice-shop/juice-shop). All the Juice Shop
challenges and their vulnerable code are kept unchanged. The company, people, branding, UI, texts and seed data around
them are new. See [docs/tjuagut-world.md](docs/tjuagut-world.md) for the fictional world. Tjuagut Consulting, its
employees and the domain `tjuagut.example` are all made up.

## Running Tjuagut Hub

Tjuagut Hub starts with its own configuration ([config/tjuagut.yml](config/tjuagut.yml)) unless `NODE_ENV` selects
another one.

### From sources

1. Install [Node.js](https://nodejs.org) 22, 24 or 26
2. Clone this repository and `cd` into it
3. Run `npm install` (first start, and whenever the source code changes)
4. Run `npm start`
5. Browse to <http://localhost:3000>

During development, `npm run serve:dev` runs the backend and the Angular dev server with live reload. After backend
changes, `npm start` needs `npm run build:server` first, because it runs the compiled `build/` folder.

### Docker

```sh
docker build -t tjuagut-hub .
docker run --rm -p 127.0.0.1:3000:3000 tjuagut-hub
```

Then browse to <http://localhost:3000>. The image sets `NODE_ENV=tjuagut`. Pass `-e NODE_ENV=...` to choose another
configuration.

### External dependencies

The chatbot challenges (Hugo) need an OpenAI-compatible LLM endpoint. By default the app expects one at
`http://localhost:11434/v1`, e.g. [Ollama](https://ollama.com). The startup log warns about every challenge whose
dependency is missing. The Web3/NFT challenges are hidden in the Tjuagut configuration, so no Alchemy API key is needed.

## Running a CTF event

Load the CTF overlay on top of the Tjuagut configuration, and set a secret key for the flags:

```sh
docker run --rm -p 127.0.0.1:3000:3000 \
  -e NODE_ENV=tjuagut,tjuagut-ctf \
  -e CTF_KEY=<a long random secret> \
  tjuagut-hub
```

[config/tjuagut-ctf.yml](config/tjuagut-ctf.yml) turns off hints, the hacking instructor and local progress backups,
disables the safety mode (so every challenge is available), and shows the flag in each "challenge solved"
notification.

- **Always set `CTF_KEY`.** Flags are HMACs of the challenge names. The `ctf.key` file in this repository is public, so
  without your own key anyone can compute every flag offline.
- **Import into CTFd or another scoreboard** with [juice-shop-ctf-cli](https://github.com/juice-shop/juice-shop-ctf).
  Point it at your running instance and give it the same key. The challenge API, the challenge names and the flag
  format are unchanged from Juice Shop, so it should work as-is (not yet tested against this fork). Hidden challenges
  are left out of the challenge list, so they should not be exported. Do a dry run before the event.
- **Plan the event format.** [docs/event-guide.md](docs/event-guide.md) covers tracks, an AI policy for participants,
  evidence requirements, scoring, themed missions and a setup checklist.
- **Isolate players.** Several challenges change shared state or can crash the server. Give each player or team its
  own container.

## Configuration

| `NODE_ENV`            | What you get                                                                              |
|:----------------------|:------------------------------------------------------------------------------------------|
| _(unset)_ / `tjuagut` | Tjuagut Hub: training mode with hints and tutorials                                       |
| `tjuagut,tjuagut-ctf` | Tjuagut Hub for a CTF event (see above)                                                   |
| `default`             | Upstream OWASP Juice Shop. Tests and Cypress specs are written against this configuration |

The upstream presets in [config/](config) still work as well. Tjuagut Hub adds two options:

- `challenges.hiddenTags`: challenges with any of these tags are hidden from the score board, cannot be solved and have
  no coding challenge. The Tjuagut configuration hides `Web3` (113 of 118 challenges remain).
- `challenges.displayNames`: in-world names for challenges, by challenge key (e.g. `localXssChallenge`). The new name
  shows on the score board, in notifications and in quoted references in other challenges' descriptions and hints.
  Flags are HMACs of the displayed name, so a rename changes the flag; juice-shop-ctf-cli reads the names from the
  running instance, so the scoreboard stays in step. Tutorials find challenges by key, and the test suites run with
  the `default` configuration, so neither is affected. Unknown keys and names that are not unique are ignored with a
  warning at startup. The Score Board challenge cannot be renamed.

## Development

| Command                                    | Purpose                                                         |
|:-------------------------------------------|:----------------------------------------------------------------|
| `npm run lint` / `npm run lint:config`     | Lint the code and validate all config files                     |
| `npm run test:server`                      | Server unit tests                                               |
| `npm run test:api`                         | API integration tests                                           |
| `npm run test:frontend`                    | Angular unit tests                                              |
| `npm run rsn`                              | Check that the coding challenge snippets still match their code |

Contributor guidelines for this fork, including the rule that the reskin must never add new vulnerabilities or break
an existing challenge, are in [AGENTS.md](AGENTS.md).

## Credits and licensing

Tjuagut Hub is built on [OWASP Juice Shop](https://owasp-juice.shop) by Björn Kimminich, Jannik Hollenbach and the
[OWASP Juice Shop contributors](HALL_OF_FAME.md). The [companion guide](https://pwning.owasp-juice.shop) documents
every challenge, which makes it a useful facilitator reference.

This program is free software: you can redistribute it and/or modify it under the terms of the
[MIT license](LICENSE). OWASP Juice Shop and any contributions are Copyright © by Bjoern Kimminich & the OWASP Juice
Shop contributors 2014-2026.
