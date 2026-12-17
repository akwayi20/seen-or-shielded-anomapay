# Submission pack — BNB Privacy Hackathon, AnomaPay track

Status: **built locally, NOT published/deployed/submitted.** Every step in
the checklist at the end is an approval gate for Daba.
Deadline: 15 January 2027, 23:59 UTC (16 January 2027, 00:59 WAT).
Required links: codebase, app website, X post, video pitch.

## Draft HackQuest description

**Seen or Shielded? — an EN/FR AnomaPay privacy tutor for BNB Chain users**

On a public blockchain, anyone who knows your address can read your
balance, history and counterparties. AnomaPay's shielded pool fixes that —
but privacy only helps if people understand it. Seen or Shielded? is a
bilingual (English/French) interactive tutor that makes onchain privacy
easy to grasp in five minutes:

- A public-vs-shielded payment simulator (synthetic data) showing exactly
  what a public observer sees: sender, receiver, amount, asset, timing,
  metadata — with an honest teaching exposure score (100% → 8%).
- A reveal/hidden matrix and a plain-language walkthrough of the real
  AnomaPay flow: intent → Transaction Service → zero-knowledge proving →
  Protocol Adapter settlement on BNB Smart Chain, with gas abstraction.
- A selective-disclosure builder: choose who needs proof (receiver,
  accountant, employer, public, support), choose what to share, and get
  over-sharing warnings plus a recommended minimal set — prove one payment
  without exposing your history.
- A 6-question privacy quiz with explanations, scam red flags
  (impersonators, seed-phrase requests, unlimited approvals), and an
  8-term glossary — all fully in English and French.

Honest by design: no wallet connection, no real funds, no data collection,
no trackers, works offline. The app teaches the documented AnomaPay model
and states its limits plainly — total pool balance stays public,
deposits/withdrawals touch public wallets, settlement timing can leave
traces. Built with AI assistance, as the track welcomes; 11 automated
tests verify EN/FR completeness, simulator masking, quiz scoring and
disclosure logic.

### Mapping to the track challenge

| Track ask | How this entry answers it |
|---|---|
| "Use AnomaPay to make onchain privacy easier to use **or understand**" | Understanding-first: simulator + matrix + flow walkthrough teach the shielded-pool model before a user ever touches funds |
| Technical / LLM-assisted / non-code welcome | Working tested web app, AI assistance disclosed |
| Privacy benefit demonstrated end-to-end | Same payment toggled public→shielded; disclosure builder shows controlled sharing, not just hiding |
| Real users | EN/FR serves francophone BNB Chain users underserved by English-only privacy education; offline, no-wallet, low-bandwidth friendly |

Note: exact per-track judging criteria live on the HackQuest track page —
re-check them on the submission form before final submit and adjust this
text if wording differs.

## Draft X post (approval-gated, do not post yet)

> Seen or Shielded? 👁️🔒 EN/FR AnomaPay privacy tutor for BNB Chain: public vs shielded simulator, reveal matrix, selective-disclosure builder + quiz. No wallet, synthetic data only. Built for the BNB Privacy Hackathon. #BNBChain #AnomaPay
> [APP LINK]

Character count: 236 characters before the link (Python `len`, emojis
counted once); with a URL (X counts links as 23) ≈ 260 — under the
280-character standard limit. Verify official @handles on HackQuest/X
before adding any mention; do not guess handles. Attach a short screen
recording or screenshot of the simulator toggle if possible.

## Video pitch script (60–90 seconds, EN)

- **0:00–0:10 Hook.** "This is a payment on a public blockchain. Sender,
  receiver, amount, asset — anyone can read it. Forever." *(show simulator
  in public mode, exposure 100%)*
- **0:10–0:25 Flip.** "Now the same payment, shielded AnomaPay-style."
  *(toggle; fields mask, score drops to 8%)* "Inside the shielded pool,
  only the people involved see the transfer."
- **0:25–0:40 How it works.** "You sign a simple intent. Zero-knowledge
  proofs attest you have the funds — without revealing your key or history.
  A Protocol Adapter contract settles it on BNB Smart Chain."
- **0:40–0:55 Selective disclosure.** "Privacy isn't all-or-nothing. My
  builder shows what to share with your accountant — amount, date, proof —
  and warns you before you share your whole history." *(demo builder)*
- **0:55–1:10 Learn + stay safe.** "A bilingual quiz, scam red flags and a
  glossary — in English and French." *(toggle FR live)*
- **1:10–1:25 Close.** "Seen or Shielded? No wallet, no real funds,
  synthetic data, works offline. Privacy people can actually understand.
  Built for the BNB Chain Privacy Hackathon, AnomaPay track."

FR outline (record FR version or FR captions): même structure — accroche
paiement public lisible par tous → bascule protégée (score 100 % → 8 %) →
intention, preuves à divulgation nulle, adaptateur de protocole sur BNB
Smart Chain → divulgation sélective pour le comptable → quiz bilingue et
signaux d'arnaque → conclusion « Visible ou protégé ? » sans portefeuille,
données synthétiques, hors ligne.

Recording checklist: capture at 1080p, show the toggle and FR switch on
screen, captions on, no real wallet/address/balance visible anywhere,
verify the exported file has audible narration before upload.

## Remaining approval-gated steps (in order)

- [ ] Daba approves concept + this pack (edits welcome)
- [ ] Confirm payout asset/network, Cameroon eligibility, KYC terms with
      HackQuest/organisers (not shown on pages checked 17 Dec 2026)
- [ ] Re-check AnomaPay track judging criteria on the submission form
- [ ] GitHub: duplicate check, create repo under akwayi20, secret-scan,
      push (public) — approval required
- [ ] Deploy app website (free static host; no paid hosting without
      approval at exact price) and verify live URL unauthenticated
- [ ] Record + upload video pitch (verify audio on the exact file/link)
- [ ] Post X introduction (exact text above, handles verified) — approval
- [ ] Final HackQuest submission selecting AnomaPay track with the four
      links — approval of exact submission details required
- [ ] Keep codebase, app, X post and video public through judging
      (judging ends 22 Jan 2027, 23:59 UTC per BNB Chain blog)

$0 spent so far. No wallet connected or signed, no KYC/ID submitted.
