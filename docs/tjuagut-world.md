# Tjuagut Consulting: World Bible

> The fictional setting for this fork's reskin of OWASP Juice Shop. The existing Juice Shop challenges are kept unchanged; this document keeps names, places and tone consistent while everything around them is re-themed.
>
> In the reskin, the Juice Shop storefront is the **Tjuagut Hub equipment & merch portal**: employees order laptops, monitors, headsets and company merch, managers approve requests, and Hugo the IT helpdesk assistant answers questions. Branding lives in `config/tjuagut.yml` and the `tjuagut` theme.


### The company
**Tjuagut Consulting AS** is a fictional mid-size technology consultancy with headquarters in Oslo, about 40 employees, and clients in energy, public sector and finance. Its domain is `tjuagut.example`, and employee emails follow the pattern `firstname.lastname@tjuagut.example`.

The company is growing quickly. Its intranet ("**Tjuagut Hub**") was built in-house over the years by a rotating cast of consultants between client assignments. It works, but it is full of shortcuts. A secret acquisition by a larger firm, codenamed **Project Ravn**, is under negotiation, and the board materials about it are the "crown jewels" of the late game.

### Key personas

In step 3 of the reskin these personas replace the Juice Shop seed users. Each persona is mapped onto an existing user, so every user-based challenge keeps working.

| Persona | Role | Email | Story hooks |
|---|---|---|---|
| Marte Solberg | CEO | marte.solberg@ | Owns Project Ravn; her performance notes and board docs are high-value targets |
| Henrik Aasen | CFO | henrik.aasen@ | Approves expenses; has access to the payroll export |
| Sofie Lindqvist | HR Lead | sofie.lindqvist@ | HR admin role; posts announcements; handles contracts |
| Jonas Berg | IT Administrator | jonas.berg@ | Admin console owner; reuses passwords; keeps notes in tickets |
| Amir Haddad | DevOps / Lead Developer | amir.haddad@ | Built most of the Hub; leaves debug features and secrets around |
| Kari Moen | Recruiter | kari.moen@ | Manages the careers portal and reads uploaded CVs |
| Eirik Dahl | Helpdesk agent | eirik.dahl@ | Triage role in the helpdesk; trusts ticket content |
| Nora Vik | Summer intern | nora.vik@ | Low-privilege, weak password, overshares on the blog |
| ~30 other employees | Consultants across the Cloud, Security, Data, Sales and Finance departments | | Directory filler with realistic profiles |
| `svc-backup`, `svc-ci`, `svc-partner-sync` | Service accounts | | Over-privileged, with leaked credentials and tokens |
