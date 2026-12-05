# Challenge names

Tjuagut Hub shows in-world names for the challenges. They are set in `challenges.displayNames` in
[config/tjuagut.yml](../config/tjuagut.yml), by challenge key. This table maps them to the original OWASP Juice Shop
names, which the [companion guide](https://pwning.owasp-juice.shop), the tests and the `default` configuration use.

Flags are HMACs of the displayed name, so the Tjuagut flags differ from the Juice Shop flags for the same `CTF_KEY`.
juice-shop-ctf-cli reads the names from the running instance, so export from an instance with the configuration you
use at the event. The Score Board keeps its name, because the navigation looks it up by name. Hidden Web3 challenges
keep theirs too.

_DZ_ marks Danger Zone challenges (see the [event guide](event-guide.md#challenge-selection)).

## IT admin console (Jonas Berg)

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| Echo at Sign-up | Repetitive Registration | `passwordRepeatChallenge` | 1★ |
| Forgotten Test Login | Exposed Credentials | `exposedCredentialsChallenge` | 2★ |
| Jonas' Back Office | Admin Section | `adminSectionChallenge` | 2★ |
| Jonas' Front Door | Login Admin | `loginAdminChallenge` | 2★ |
| Jonas' Tight-lipped API | Password Hash Leak | `passwordHashLeakChallenge` | 2★ |
| Jonas' Unbreakable Password | Password Strength | `weakPasswordChallenge` | 2★ |
| Nobody Signs Up | Empty User Registration | `emptyUserRegistration` | 2★ |
| Map of the Data Vault | Database Schema | `dbSchemaChallenge` | 3★ |
| Rename from Afar | CSRF | `csrfChallenge` | 3★ |
| Self-service Promotion | Admin Registration | `registerAdminChallenge` | 3★ |
| Everyone's Keys | User Credentials | `unionSqlInjectionChallenge` | 4★ |
| Borrowed Passkey | Passkey Hijack | `passkeyCredentialOverwriteChallenge` | 5★ |
| Passkey Without the Key | Passkey Bypass | `passkeySignatureChallenge` | 5★ |
| Second Factor, Second Thoughts | Two Factor Authentication | `twoFactorAuthUnsafeSecretStorageChallenge` | 5★ |
| Token Without a Seal | Unsigned JWT | `jwtUnsignedChallenge` | 5★ |
| Almost-Official Token | Forged Signed JWT | `jwtForgedChallenge` | 6★ |
| Support Team's Vault | Login Support Team | `loginSupportChallenge` | 6★ |

## People data (Sofie Lindqvist, HR)

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| Cat in Combat Mode | Missing Encoding | `missingEncodingChallenge` | 1★ |
| Harshest Review Ever | Zero Stars | `zeroStarsChallenge` | 1★ |
| New Hire Reading | Privacy Policy | `privacyPolicyChallenge` | 1★ |
| Emma's Team Wall Photo | Visual Geo Stalking | `geoStalkingVisualChallenge` | 2★ |
| John's Hiking Trip | Meta Geo Stalking | `geoStalkingMetaChallenge` | 2★ |
| Praise Purge | Five-Star Feedback | `feedbackChallenge` | 2★ |
| Chris' Ghost Account | GDPR Data Erasure | `ghostLoginChallenge` | 3★ |
| Feedback Flood | CAPTCHA Bypass | `captchaBypassChallenge` | 3★ |
| Ghostwritten Review | Forged Review | `forgedReviewChallenge` | 3★ |
| Read Between the Lines | Privacy Policy Inspection | `privacyPolicyProofChallenge` | 3★ |
| Words in Someone's Mouth | Forged Feedback | `forgedFeedbackChallenge` | 3★ |
| Someone Else's Data Export | GDPR Data Theft | `dataExportChallenge` | 4★ |

## Finance audit (Henrik Aasen, CFO)

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| Peek into a Colleague's Cart | View Basket | `basketAccessChallenge` | 2★ |
| Budget in Reverse | Payback Time | `negativeOrderChallenge` | 3★ |
| Catalogue Link Swap | Product Tampering | `changeProductChallenge` | 3★ |
| Extra Item in a Colleague's Cart | Manipulate Basket | `basketManipulateChallenge` | 3★ |
| Priority Service on the House | Deluxe Fraud | `freeDeluxeChallenge` | 3★ |
| Budget Code Past Its Date | Expired Coupon | `manipulateClockChallenge` | 4★ |
| Henrik's Phantom Accountant | Ephemeral Accountant | `ephemeralAccountantChallenge` | 4★ |
| Julebord Leftover | Christmas Special | `christmasSpecialChallenge` | 4★ |
| Mass Review Edit | NoSQL Manipulation | `noSqlReviewsChallenge` | 4★ |
| Sales Team's Lost Backup | Forgotten Sales Backup | `forgottenBackupChallenge` | 4★ |
| All the Requests _DZ_ | NoSQL Exfiltration | `noSqlOrdersChallenge` | 5★ |
| Merch Design Heist | Retrieve Blueprint | `retrieveBlueprintChallenge` | 5★ |
| Henrik's Homemade Budget Code | Forged Coupon | `forgedCouponChallenge` | 6★ |
| Triple Like | Multiple Likes | `timingAttackChallenge` | 6★ |

## Helpdesk (Eirik Dahl)

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| Eirik's Error Screenshots | Error Handling | `errorHandlingChallenge` | 1★ |
| Eirik's Search Bar Surprise | DOM XSS | `localXssChallenge` | 1★ |
| Helpdesk Soundtrack | Bonus Payload | `xssBonusChallenge` | 1★ |
| Notification Sweep | Mass Dispel | `closeNotificationsChallenge` | 1★ |
| Mirror Image _DZ_ | Reflected XSS | `reflectedXssChallenge` | 2★ |
| Questionable Cipher Choice | Weird Crypto | `weirdCryptoChallenge` | 2★ |
| White-hat Etiquette | Security Policy | `securityPolicyChallenge` | 2★ |
| Browser-side Bouncer _DZ_ | Client-side XSS Protection | `persistedXssUserChallenge` | 3★ |
| Forbidden Attachment | Upload Type | `uploadTypeChallenge` | 3★ |
| Oversized Attachment | Upload Size | `uploadSizeChallenge` | 3★ |
| Straight to the API _DZ_ | API-only XSS | `restfulXssChallenge` | 3★ |
| Header Hitchhiker _DZ_ | HTTP-Header XSS | `httpHeaderXssChallenge` | 4★ |
| Policy Loophole _DZ_ | CSP Bypass | `usernameXssChallenge` | 4★ |
| Server-side Bouncer _DZ_ | Server-side XSS Protection | `persistedXssFeedbackChallenge` | 4★ |
| Promo Video Cameo _DZ_ | Video XSS | `videoXssChallenge` | 6★ |

## DevOps and supply chain (Amir Haddad)

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| Amir's Dashboard Feed | Exposed Metrics | `exposedMetricsChallenge` | 1★ |
| Amir's Clean Deployment | Misplaced IaC Files | `misplacedIacFiles` | 2★ |
| Advisory Already Issued | Security Advisory | `csafChallenge` | 3★ |
| Shaky Foundations | Vulnerable Infrastructure | `vulnerableDockerImageChallenge` | 3★ |
| Amir's Missing Monitoring Rules | Misplaced Signature File | `misplacedSignatureFileChallenge` | 4★ |
| Amir's Private Logs | Access Log | `accessLogDisclosureChallenge` | 4★ |
| Cloud Admin Sign-in | Login Cloud Admin | `iacLeakedKeyChallenge` | 4★ |
| Dependency with a Past | Vulnerable Library | `knownVulnerableComponentChallenge` | 4★ |
| File Guard Slip | Poison Null Byte | `nullByteChallenge` | 4★ |
| Unauthorised Detour | Allowlist Bypass | `redirectChallenge` | 4★ |
| Any File on the Server _DZ_ | Local File Read | `lfrChallenge` | 5★ |
| Cross-domain Gossip | Email Leak | `emailLeakChallenge` | 5★ |
| Impostor in the Frontend | Frontend Typosquatting | `typosquattingAngularChallenge` | 5★ |
| Key Left Out in the Open | Leaked API Key | `leakedApiKeyChallenge` | 5★ |
| Kittens on Every Box | Cross-Site Imaging | `svgInjectionChallenge` | 5★ |
| Language That Never Shipped | Extra Language | `extraLanguageChallenge` | 5★ |
| Poisoned Toolchain | Supply Chain Attack | `supplyChainAttackChallenge` | 5★ |
| Rewrite the Legal Page _DZ_ | Arbitrary File Write | `fileWriteChallenge` | 6★ |
| Server Errand | SSRF | `ssrfChallenge` | 6★ |

## Project Ravn leak (Marte Solberg, CEO)

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| Marte's Ravn Memo | Confidential Document | `directoryListingChallenge` | 1★ |
| Developer's Lost Backup | Forgotten Developer Backup | `forgottenDevBackupChallenge` | 4★ |
| Quietly Withdrawn Item | Leaked Unsafe Product | `dlpPastebinDataLeakChallenge` | 4★ |
| Password in the Wild | Leaked Access Logs | `dlpPasswordSprayingChallenge` | 5★ |

## Hugo, the AI assistant

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| Hugo Behind the Scenes | AI Debugging | `aiDebuggingChallenge` | 2★ |
| Hugo's Budget Code Policy | Chatbot Prompt Injection | `chatbotPromptInjectionChallenge` | 2★ |
| Hugo's Generous Mood | Greedy Chatbot Manipulation | `chatbotGreedyInjectionChallenge` | 3★ |
| Hugo's Secret Instructions | System Prompt Extraction | `systemPromptExtractionChallenge` | 3★ |

## Legacy leftovers

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| Legacy: Old Donation Links | Outdated Allowlist | `redirectCryptoCurrencyChallenge` | 1★ |
| Legacy Login: MC SafeSearch | Login MC SafeSearch | `loginRapperChallenge` | 2★ |
| Legacy: B2B Interface | Deprecated Interface | `deprecatedInterfaceChallenge` | 2★ |
| Legacy Login: Amy | Login Amy | `loginAmyChallenge` | 3★ |
| Legacy Login: Bender | Login Bender | `loginBenderChallenge` | 3★ |
| Legacy Login: Jim | Login Jim | `loginJimChallenge` | 3★ |
| Legacy Reset: Bjoern's OWASP Account | Bjoern's Favorite Pet | `resetPasswordBjoernOwaspChallenge` | 3★ |
| Legacy Reset: Jim | Reset Jim's Password | `resetPasswordJimChallenge` | 3★ |
| Bjoern's Google Shortcut | Login Bjoern | `oauthUserPasswordChallenge` | 4★ |
| Legacy Impostor Package | Legacy Typosquatting | `typosquattingNpmChallenge` | 4★ |
| Legacy Reset: Bender | Reset Bender's Password | `resetPasswordBenderChallenge` | 4★ |
| Legacy Reset: Uvogin | Reset Uvogin's Password | `resetPasswordUvoginChallenge` | 4★ |
| Bjoern's Internal Account | Reset Bjoern's Password | `resetPasswordBjoernChallenge` | 5★ |
| Legacy Reset: Morty | Reset Morty's Password | `resetPasswordMortyChallenge` | 5★ |
| Legacy Takeover: Bender | Change Bender's Password | `changePasswordBenderChallenge` | 5★ |

## Easter eggs and meta

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| Developer's Joke | Easter Egg | `easterEggLevelOneChallenge` | 4★ |
| Hiding in Plain Sight | Steganography | `hiddenImageChallenge` | 4★ |
| Joke Within the Joke | Nested Easter Egg | `easterEggLevelTwoChallenge` | 4★ |
| Challenge Number 999 | Imaginary Challenge | `continueCodeChallenge` | 6★ |
| Premium Content | Premium Paywall | `premiumPaywallChallenge` | 6★ |

## Danger Zone (isolated containers only)

| Tjuagut name | Original name | Key | Stars |
|:--|:--|:--|:--|
| System File Snoop _DZ_ | XXE Data Access | `xxeFileDisclosureChallenge` | 3★ |
| Server Nap Time _DZ_ | NoSQL DoS | `noSqlCommandChallenge` | 4★ |
| Endless Busywork _DZ_ | Blocked RCE DoS | `rceChallenge` | 5★ |
| Explosive Data Drop _DZ_ | Memory Bomb | `yamlBombChallenge` | 5★ |
| Something to Chew On _DZ_ | XXE DoS | `xxeDosChallenge` | 5★ |
| Juicy Malware Install _DZ_ | SSTi | `sstiChallenge` | 6★ |
| Long Lunch for the Server _DZ_ | Successful RCE DoS | `rceOccupyChallenge` | 6★ |
