# Tjuagut Consulting: World Bible

> The fictional setting for this fork's reskin of OWASP Juice Shop. The existing Juice Shop challenges are kept unchanged; this document keeps names, places and tone consistent while everything around them is re-themed.
>
> In the reskin, the Juice Shop storefront is the **Tjuagut Hub equipment & merch portal**: employees request laptops, monitors, headsets and company merch against their equipment budget, and Hugo the IT helpdesk assistant answers questions. Branding lives in `config/tjuagut.yml` and the `tjuagut` theme.


### The company
**Tjuagut Consulting AS** is a fictional mid-size technology consultancy with headquarters in Oslo, about 40 employees, and clients in energy, public sector and finance. Its domain is `tjuagut.example`, and employee emails follow the pattern `firstname.lastname@tjuagut.example`.

The company is growing quickly. Its intranet ("**Tjuagut Hub**") was set up years ago on top of the open-source **OWASP Juice Shop** platform and customised in-house by a rotating cast of consultants between client assignments. It works, but it is full of shortcuts. A secret acquisition by a larger firm, codenamed **Project Ravn**, is rumoured to be under negotiation.

### The engagement (the players' role)
Worried that details of Project Ravn have leaked, CEO Marte Solberg has hired an external team of security consultants (the players) to assess Tjuagut Hub before the deal closes. Each challenge is a finding the team has to prove. Challenge descriptions are written in that voice, and some name the employee who raised the concern.

### Legacy leftovers
When Tjuagut Hub was set up, nobody cleaned out what came with the platform. That explains everything that does not quite fit a consultancy intranet:

- **Legacy accounts:** demo and test accounts from the platform (Jim, Bender, Amy, Morty, Uvogin, MC SafeSearch, Bjoern's accounts, `wurstbrot` and others) still exist. Their security answers point to the real internet, which is why the OSINT challenges work.
- **Legacy features:** the deprecated B2B interface, the old campaign coupons, the crypto donation addresses and the "Priority IT Service" tier (originally a deluxe membership).
- **Legacy references:** some OSINT hints point to OWASP Juice Shop's own social media, because that is where the platform's secrets leaked.

### Key personas

These employees are **added** as seed users (`data/static/users.yml`, appended after the original users) together with about 30 colleagues. They write product reviews, feedback and photo-wall posts. They are flavour only: they have strong random passwords and no security questions, and no challenge depends on them.

The original Juice Shop users (admin, jim, bender, amy, bjoern, and so on) are kept unchanged. In the story they are the legacy accounts described above. Many challenges depend on their identities and email names.

| Persona | Role | Email |
|---|---|---|
| Marte Solberg | CEO | marte.solberg@ |
| Henrik Aasen | CFO | henrik.aasen@ |
| Sofie Lindqvist | HR Lead | sofie.lindqvist@ |
| Jonas Berg | IT Administrator | jonas.berg@ |
| Amir Haddad | DevOps / Lead Developer | amir.haddad@ |
| Kari Moen | Recruiter | kari.moen@ |
| Eirik Dahl | Helpdesk agent | eirik.dahl@ |
| Nora Vik | Summer intern | nora.vik@ |

### Storylines
Challenge descriptions attribute concerns to personas where it fits naturally. The main threads:

| Storyline | Persona | Examples |
|---|---|---|
| IT admin console and identity | Jonas Berg | Jonas' Back Office, Jonas' Unbreakable Password, Jonas' Tight-lipped API |
| HR and people data | Sofie Lindqvist | Chris' Ghost Account, Someone Else's Data Export |
| Finance and budget | Henrik Aasen | Henrik's Phantom Accountant, Henrik's Homemade Budget Code |
| Helpdesk | Eirik Dahl | Eirik's Error Screenshots, Oversized Attachment, Forbidden Attachment |
| Supply chain and DevOps | Amir Haddad | Amir's Private Logs, Amir's Clean Deployment, Amir's Missing Monitoring Rules |
| Project Ravn leak | Marte Solberg | Marte's Ravn Memo |
| Hugo, the AI helpdesk assistant | (Hugo) | Hugo's Budget Code Policy, Hugo's Secret Instructions |
| Legacy accounts and features | (legacy) | Legacy Login: Jim, Legacy Login: Bender, Legacy: B2B Interface |
