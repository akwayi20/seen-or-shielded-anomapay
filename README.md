# Seen or Shielded? — AnomaPay Privacy Tutor

An English/French interactive tutor that makes onchain privacy easier to
understand for BNB Chain users, built for the **BNB Chain Privacy Hackathon —
AnomaPay track** ("Onchain Privacy Made Easy", $10,000 track pool of a
$65,000 base prize pool; submissions close 15 January 2027, 23:59 UTC).

> **Educational demo only.** No wallet connection, no signing, no real funds,
> no data collection, no trackers. Every name, amount and reference in the
> app is synthetic. This project is not affiliated with Anoma, AnomaPay,
> BNB Chain or HackQuest, and is not financial advice.

## Why

On a public blockchain, anyone who knows your address can see your balance,
transaction history and counterparties. AnomaPay's shielded pool changes
that — but most users cannot picture *what* is hidden, *what stays public*,
or *how to prove one payment without exposing everything*. This tutor
teaches exactly that, in EN and FR, for the many BNB Chain users in
francophone Africa and beyond who are underserved by English-only privacy
education.

## Features

1. **Public vs shielded simulator** — the same fictional payment shown both
   ways, with a teaching exposure score (public 100% → shielded 8%).
2. **Reveal / hidden matrix** — sender, receiver, amount, asset, timing and
   metadata, side by side.
3. **How AnomaPay works** — intent → Transaction Service → Proving Service
   (zero-knowledge proofs) → Protocol Adapter settlement, with gas
   abstraction, summarised from official documentation.
4. **Selective-disclosure builder** — pick an audience (receiver,
   accountant, employer, public, support) and what you would share; get
   over-sharing warnings and a recommended minimal set.
5. **Privacy quiz** — 6 questions with scoring and explanations.
6. **Scam red flags** — impersonation, seed-phrase requests, unlimited
   approvals, pressure tactics.
7. **Glossary** — 8 terms, plain language, EN/FR.
8. **Full EN/FR toggle** — every string in both languages (test-enforced),
   accessible (skip link, focus states, aria-pressed toggles, live regions,
   reduced-motion support), responsive, and fully offline: no external
   assets, fonts, CDNs or network calls.

## Run it

```bash
# Option A: just open the file
open index.html            # or double-click it

# Option B: static server (any static host works)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Test it

```bash
node --test tests/*.test.js   # 11 tests, Node 18+, zero dependencies
```

Tests cover EN/FR key completeness (including every `data-i18n` key in
`index.html`), bilingual quiz/glossary/scam content, simulator visibility
and masking (shielded values never leak demo data), quiz scoring,
disclosure assessment and recommended sets, and an offline/no-tracker
check on the shipped code.

## Architecture

Plain HTML/CSS/JS, no build step, no dependencies:

- `index.html` — semantic sections, `data-i18n` hooks.
- `assets/logic.js` — pure, testable logic (visibility model, exposure
  score, quiz scoring, disclosure assessment). Runs in browser and Node.
- `assets/i18n.js` — all EN/FR strings plus quiz, scam and glossary content.
- `assets/app.js` — DOM wiring only; no network, no storage of personal data.
- `assets/styles.css` — responsive, high-contrast theme.
- `tests/logic.test.js` — Node built-in test runner.

## Honest limitations

- **No live AnomaPay integration.** Real AnomaPay use requires signing a
  payment intent with a wallet or passkey in the official app; this project
  deliberately does not connect wallets, sign, or move funds, and no public
  read-only/testnet SDK integration was found in the official documentation
  reviewed. The simulator is an educational model of the documented
  behaviour, labelled as such in the app.
- **Shielding is not invisibility, and the app says so:** the total
  shielded-pool balance is public, deposits/withdrawals touch public
  wallets, and on-chain settlement can leave timing traces (timing is shown
  as "partial", never "hidden").
- The exposure score is a teaching aid, not a security audit.
- Supported networks/assets change; the app tells users to verify in the
  official AnomaPay app before sending real funds.
- Hackathon unknowns at build time: payout asset/network, Cameroon
  eligibility and any KYC terms were not shown on the HackQuest/BNB Chain
  pages checked — to confirm before final submission.

## Sources (official, checked 17 December 2026)

- AnomaPay documentation — Introduction: https://docs.anoma.net/anoma-pay-introduction
  (privacy-preserving payments network; shielded ERC-20 transfers on
  EVM-compatible chains; V1 live on BNB Smart Chain among others; total
  pool balance public, internal ownership private; gas abstraction.)
- AnomaPay documentation — Architecture Overview: https://docs.anoma.net/anoma-pay-architecture
  (intent → Transaction Service → Proving Service ZK proofs → Protocol
  Adapter settlement.)
- BNB Chain blog — Introducing the BNB Chain Privacy Hackathon:
  https://www.bnbchain.org/en/blog/introducing-the-bnb-chain-privacy-hackathon-with-65-000-in-base-prizes
  (nine tracks, $65,000 base prizes, AnomaPay track $10,000, LLM-assisted
  and non-code entries welcome, deadline 15 Jan 2027 23:59 UTC.)
- HackQuest — BNB Privacy Hackathon: https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon
  (submission requires codebase, app website, X post and video pitch.)

## AI-assistance disclosure

This project was built with AI assistance (Muse), as expressly welcomed by
the AnomaPay track ("technical builds, LLM-assisted projects and non-code
entries are welcome"). All AnomaPay facts are sourced from the official
documentation above; no integration, user, or result is claimed beyond
what the code and tests demonstrate.

## Licence

MIT — see `LICENSE`.
