/* Seen or Shielded? — EN/FR strings + learning content.
   Every key exists in both languages (enforced by tests). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PrivacyI18n = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var STRINGS = {
    en: {
      skip: "Skip to content",
      tagline: "An AnomaPay privacy tutor for BNB Chain users",
      heroTitle: "Seen or Shielded?",
      heroSub: "On a public blockchain, anyone who knows your address can see your balance, history and counterparties. Learn what a shielded AnomaPay payment hides, what it does not, and how to share proof without sharing everything — in English or French, with synthetic demo data only.",
      heroCtaSim: "Try the simulator",
      heroCtaQuiz: "Take the quiz",
      badgeDemo: "Educational demo · No wallet · No real funds · Works offline",
      navSim: "Simulator", navMatrix: "Reveal matrix", navFlow: "How AnomaPay works",
      navDisclosure: "Selective disclosure", navQuiz: "Quiz", navScams: "Scam red flags",
      navGlossary: "Glossary",
      simTitle: "1 · Public vs shielded payment simulator",
      simIntro: "The same fictional payment, shown two ways. Toggle the mode and watch what a public observer can read. All names, amounts and references are synthetic.",
      modePublic: "Public transfer", modeShielded: "Shielded (AnomaPay-style)",
      observerSees: "What a public observer sees",
      exposure: "Public exposure score",
      exposureNote: "Teaching score: public field = 1, partial = 0.5, hidden = 0. It is not a security audit.",
      field_sender: "Sender", field_receiver: "Receiver", field_amount: "Amount",
      field_asset: "Asset", field_timing: "Timing", field_metadata: "Metadata / memo",
      vis_public: "Public", vis_hidden: "Hidden", vis_partial: "Partial",
      poolNote: "Honest limit: in AnomaPay the total shielded-pool balance is public, deposits and withdrawals touch public wallets, and an on-chain settlement can leave timing traces. Shielding hides who owns what inside the pool — it is not magic invisibility.",
      matrixTitle: "2 · Reveal / hidden matrix",
      matrixIntro: "Side-by-side summary for an internal shielded transfer versus a transparent transfer, based on the AnomaPay documentation linked below.",
      colField: "Field", colPublic: "Public transfer", colShielded: "Shielded transfer",
      flowTitle: "3 · How an AnomaPay payment flows",
      flowIntro: "From the official AnomaPay architecture documentation. This tutor does not perform these steps — it explains them.",
      flow1Title: "1. Intent", flow1: "You state a simple intent, e.g. “send 10 USDC to Bob”, and sign it with a wallet or passkey in the AnomaPay app.",
      flow2Title: "2. Transaction Service", flow2: "A coordinator service checks the intent and prepares the transaction object to settle on-chain.",
      flow3Title: "3. Proving Service", flow3: "Zero-knowledge proofs attest that you have the funds and permission to spend them, without revealing your private key or history.",
      flow4Title: "4. Protocol Adapter", flow4: "A smart contract on the EVM chain (including BNB Smart Chain) verifies the proofs and settles, updating shielded balances. Gas abstraction means you do not juggle a separate gas token.",
      flowNote: "AnomaPay V1 is documented as live on BNB Smart Chain among other EVM networks, for assets such as USDC and USDT. Always verify supported assets and networks in the official app before sending real funds.",
      discTitle: "4 · Selective-disclosure builder",
      discIntro: "Privacy is not all-or-nothing. Choose who needs proof and what you would share; the builder flags over-sharing and suggests a minimal set.",
      discAudience: "Who needs proof?",
      aud_receiver: "The receiver", aud_accountant: "Accountant / tax adviser",
      aud_employer: "Employer / payroll audit", aud_public: "The public (e.g. donation proof)",
      aud_support: "Support team",
      discShare: "What would you share?",
      item_identity: "Your identity / address", item_amount: "Amount", item_asset: "Asset",
      item_date: "Date", item_proof: "Payment proof / receipt", item_history: "Full transaction history",
      discRecommend: "Use recommended minimal set",
      discResult: "Your disclosure plan",
      level_none: "Nothing shared — no proof given", level_minimal: "Minimal sharing",
      level_medium: "Medium sharing — check each item is needed",
      level_high: "High exposure — reconsider before sharing",
      warnHistory: "Full history reveals far more than one payment. Share a single-payment proof instead.",
      warnPublicIdentityAmount: "Publishing identity + amount publicly defeats the point of shielding this payment.",
      warnPublicIdentity: "Linking your identity publicly can connect this payment to your other activity.",
      warnSupportHistory: "Support rarely needs full history; a dated proof of the one payment is usually enough. Never share seed phrases or private keys.",
      warnNoProof: "Without a payment proof, the other party may not be able to verify this payment.",
      discOk: "No over-sharing warnings for this plan. Share only through a channel you trust, and re-check before sending.",
      quizTitle: "5 · Privacy quiz",
      quizIntro: "Six questions. Answer all, then check your score — explanations included.",
      quizCheck: "Check my answers", quizReset: "Reset quiz",
      quizScore: "Your score", quizCorrect: "Correct", quizWrong: "Not quite",
      quizUnanswered: "Please answer every question first.",
      scamTitle: "6 · Scam red flags",
      scamIntro: "Privacy tools attract impersonators. Stop and verify if you see any of these.",
      glossaryTitle: "7 · Glossary",
      sourcesTitle: "Sources & honest limits",
      sourcesIntro: "Facts about AnomaPay above come from official Anoma documentation and the BNB Chain hackathon announcement. This is an independent educational project for the BNB Chain Privacy Hackathon (AnomaPay track); it is not affiliated with Anoma, AnomaPay, BNB Chain or HackQuest, it does not connect a wallet, move funds, or collect data, and it is not financial advice.",
      footer: "Seen or Shielded? · Synthetic demo data only · No trackers · MIT licence",
      langLabel: "Language / Langue"
    },
    fr: {
      skip: "Aller au contenu",
      tagline: "Un tuteur de confidentialité AnomaPay pour les utilisateurs de BNB Chain",
      heroTitle: "Visible ou protégé ?",
      heroSub: "Sur une blockchain publique, toute personne qui connaît votre adresse peut voir votre solde, votre historique et vos contreparties. Apprenez ce qu'un paiement protégé AnomaPay masque, ce qu'il ne masque pas, et comment partager une preuve sans tout partager — en français ou en anglais, avec des données de démonstration synthétiques uniquement.",
      heroCtaSim: "Essayer le simulateur",
      heroCtaQuiz: "Faire le quiz",
      badgeDemo: "Démo éducative · Aucun portefeuille · Aucun fonds réel · Fonctionne hors ligne",
      navSim: "Simulateur", navMatrix: "Matrice de visibilité", navFlow: "Comment fonctionne AnomaPay",
      navDisclosure: "Divulgation sélective", navQuiz: "Quiz", navScams: "Signaux d'arnaque",
      navGlossary: "Glossaire",
      simTitle: "1 · Simulateur : paiement public ou protégé",
      simIntro: "Le même paiement fictif, présenté de deux façons. Changez de mode et observez ce qu'un observateur public peut lire. Tous les noms, montants et références sont synthétiques.",
      modePublic: "Transfert public", modeShielded: "Protégé (style AnomaPay)",
      observerSees: "Ce que voit un observateur public",
      exposure: "Score d'exposition publique",
      exposureNote: "Score pédagogique : champ public = 1, partiel = 0,5, masqué = 0. Ce n'est pas un audit de sécurité.",
      field_sender: "Expéditeur", field_receiver: "Destinataire", field_amount: "Montant",
      field_asset: "Actif", field_timing: "Horodatage", field_metadata: "Métadonnées / mémo",
      vis_public: "Public", vis_hidden: "Masqué", vis_partial: "Partiel",
      poolNote: "Limite honnête : dans AnomaPay, le solde total du pool protégé est public, les dépôts et retraits touchent des portefeuilles publics, et un règlement on-chain peut laisser des traces temporelles. La protection masque qui possède quoi dans le pool — ce n'est pas une invisibilité magique.",
      matrixTitle: "2 · Matrice visible / masqué",
      matrixIntro: "Résumé côte à côte d'un transfert protégé interne et d'un transfert transparent, d'après la documentation AnomaPay liée ci-dessous.",
      colField: "Champ", colPublic: "Transfert public", colShielded: "Transfert protégé",
      flowTitle: "3 · Le parcours d'un paiement AnomaPay",
      flowIntro: "D'après la documentation officielle de l'architecture AnomaPay. Ce tuteur n'effectue pas ces étapes — il les explique.",
      flow1Title: "1. Intention", flow1: "Vous exprimez une intention simple, par exemple « envoyer 10 USDC à Bob », et vous la signez avec un portefeuille ou une passkey dans l'application AnomaPay.",
      flow2Title: "2. Service de transaction", flow2: "Un service coordinateur vérifie l'intention et prépare l'objet de transaction à régler on-chain.",
      flow3Title: "3. Service de preuve", flow3: "Des preuves à divulgation nulle de connaissance attestent que vous avez les fonds et le droit de les dépenser, sans révéler votre clé privée ni votre historique.",
      flow4Title: "4. Adaptateur de protocole", flow4: "Un contrat intelligent sur la chaîne EVM (dont BNB Smart Chain) vérifie les preuves et règle le paiement, en mettant à jour les soldes protégés. L'abstraction du gaz évite de gérer un jeton de gaz séparé.",
      flowNote: "AnomaPay V1 est documenté comme actif sur BNB Smart Chain parmi d'autres réseaux EVM, pour des actifs comme l'USDC et l'USDT. Vérifiez toujours les actifs et réseaux pris en charge dans l'application officielle avant d'envoyer des fonds réels.",
      discTitle: "4 · Constructeur de divulgation sélective",
      discIntro: "La confidentialité n'est pas tout ou rien. Choisissez qui a besoin d'une preuve et ce que vous partageriez ; l'outil signale les partages excessifs et propose un ensemble minimal.",
      discAudience: "Qui a besoin d'une preuve ?",
      aud_receiver: "Le destinataire", aud_accountant: "Comptable / conseiller fiscal",
      aud_employer: "Employeur / audit de paie", aud_public: "Le public (ex. preuve de don)",
      aud_support: "Équipe d'assistance",
      discShare: "Que partageriez-vous ?",
      item_identity: "Votre identité / adresse", item_amount: "Montant", item_asset: "Actif",
      item_date: "Date", item_proof: "Preuve / reçu de paiement", item_history: "Historique complet des transactions",
      discRecommend: "Utiliser l'ensemble minimal recommandé",
      discResult: "Votre plan de divulgation",
      level_none: "Rien de partagé — aucune preuve fournie", level_minimal: "Partage minimal",
      level_medium: "Partage moyen — vérifiez que chaque élément est nécessaire",
      level_high: "Exposition élevée — réfléchissez avant de partager",
      warnHistory: "L'historique complet révèle bien plus qu'un seul paiement. Partagez plutôt une preuve pour un seul paiement.",
      warnPublicIdentityAmount: "Publier identité + montant en public annule l'intérêt de protéger ce paiement.",
      warnPublicIdentity: "Lier publiquement votre identité peut relier ce paiement à vos autres activités.",
      warnSupportHistory: "L'assistance a rarement besoin de l'historique complet ; une preuve datée du paiement suffit en général. Ne partagez jamais de phrase de récupération ni de clé privée.",
      warnNoProof: "Sans preuve de paiement, l'autre partie pourrait ne pas pouvoir vérifier ce paiement.",
      discOk: "Aucun avertissement de partage excessif pour ce plan. Partagez uniquement via un canal de confiance et revérifiez avant l'envoi.",
      quizTitle: "5 · Quiz confidentialité",
      quizIntro: "Six questions. Répondez à tout, puis vérifiez votre score — explications incluses.",
      quizCheck: "Vérifier mes réponses", quizReset: "Réinitialiser le quiz",
      quizScore: "Votre score", quizCorrect: "Correct", quizWrong: "Pas tout à fait",
      quizUnanswered: "Veuillez d'abord répondre à chaque question.",
      scamTitle: "6 · Signaux d'arnaque",
      scamIntro: "Les outils de confidentialité attirent les imposteurs. Arrêtez-vous et vérifiez si vous voyez l'un de ces signaux.",
      glossaryTitle: "7 · Glossaire",
      sourcesTitle: "Sources et limites honnêtes",
      sourcesIntro: "Les faits sur AnomaPay ci-dessus proviennent de la documentation officielle d'Anoma et de l'annonce du hackathon BNB Chain. Ceci est un projet éducatif indépendant pour le BNB Chain Privacy Hackathon (track AnomaPay) ; il n'est affilié ni à Anoma, ni à AnomaPay, ni à BNB Chain, ni à HackQuest, il ne connecte aucun portefeuille, ne déplace aucun fonds, ne collecte aucune donnée, et ne constitue pas un conseil financier.",
      footer: "Visible ou protégé ? · Données de démo synthétiques uniquement · Aucun traceur · Licence MIT",
      langLabel: "Language / Langue"
    }
  };

  var QUIZ = [
    {
      q: { en: "On a public blockchain, who can see a transparent transfer's amount and addresses?",
           fr: "Sur une blockchain publique, qui peut voir le montant et les adresses d'un transfert transparent ?" },
      options: [
        { en: "Only the sender and receiver", fr: "Uniquement l'expéditeur et le destinataire" },
        { en: "Anyone with internet access who looks it up", fr: "Toute personne ayant accès à Internet qui le consulte" },
        { en: "Only the network validators", fr: "Uniquement les validateurs du réseau" }
      ],
      answer: 1,
      why: { en: "Public chains are transparent: balance, history and counterparties are visible once an address is known.",
             fr: "Les chaînes publiques sont transparentes : solde, historique et contreparties sont visibles dès qu'une adresse est connue." }
    },
    {
      q: { en: "In AnomaPay's shielded pool, what stays public?",
           fr: "Dans le pool protégé d'AnomaPay, qu'est-ce qui reste public ?" },
      options: [
        { en: "Who owns which tokens inside the pool", fr: "Qui possède quels jetons dans le pool" },
        { en: "Every internal transfer amount", fr: "Le montant de chaque transfert interne" },
        { en: "The total shielded-pool balance", fr: "Le solde total du pool protégé" }
      ],
      answer: 2,
      why: { en: "Per AnomaPay docs, the total pool balance is public; who owns what inside it is private.",
             fr: "Selon la documentation AnomaPay, le solde total du pool est public ; la répartition interne reste privée." }
    },
    {
      q: { en: "What do zero-knowledge proofs do in the AnomaPay flow?",
           fr: "Que font les preuves à divulgation nulle de connaissance dans le parcours AnomaPay ?" },
      options: [
        { en: "Attest you have funds and permission, without revealing your key or history",
          fr: "Attester que vous avez les fonds et le droit de les dépenser, sans révéler votre clé ni votre historique" },
        { en: "Encrypt your seed phrase and send it to support",
          fr: "Chiffrer votre phrase de récupération et l'envoyer à l'assistance" },
        { en: "Make the transaction free on every chain",
          fr: "Rendre la transaction gratuite sur toutes les chaînes" }
      ],
      answer: 0,
      why: { en: "The Proving Service generates proofs of funds and permission; your private key and history stay hidden.",
             fr: "Le service de preuve génère des preuves de fonds et de droit de dépense ; votre clé privée et votre historique restent masqués." }
    },
    {
      q: { en: "Your accountant needs to verify one shielded payment. What is the minimal share?",
           fr: "Votre comptable doit vérifier un paiement protégé. Quel est le partage minimal ?" },
      options: [
        { en: "Your full transaction history and seed phrase",
          fr: "Votre historique complet et votre phrase de récupération" },
        { en: "Amount, asset, date and a payment proof for that one payment",
          fr: "Montant, actif, date et une preuve pour ce seul paiement" },
        { en: "A public post linking your identity and the amount",
          fr: "Une publication publique liant votre identité et le montant" }
      ],
      answer: 1,
      why: { en: "Selective disclosure: prove the one payment, keep the rest private. Never share a seed phrase.",
             fr: "Divulgation sélective : prouvez le paiement concerné, gardez le reste privé. Ne partagez jamais de phrase de récupération." }
    },
    {
      q: { en: "Which is a scam red flag for a privacy app?",
           fr: "Lequel est un signal d'arnaque pour une application de confidentialité ?" },
      options: [
        { en: "It links to official documentation", fr: "Elle renvoie à la documentation officielle" },
        { en: "It asks you to type your seed phrase to “activate privacy”",
          fr: "Elle vous demande de saisir votre phrase de récupération pour « activer la confidentialité »" },
        { en: "It explains what stays public", fr: "Elle explique ce qui reste public" }
      ],
      answer: 1,
      why: { en: "No legitimate service needs your seed phrase or private key. Anyone asking is trying to steal funds.",
             fr: "Aucun service légitime n'a besoin de votre phrase de récupération ni de votre clé privée. Quiconque la demande cherche à voler vos fonds." }
    },
    {
      q: { en: "Does shielding make a payment completely untraceable in every way?",
           fr: "La protection rend-elle un paiement totalement intraçable sous tous les angles ?" },
      options: [
        { en: "Yes, nothing can ever be inferred", fr: "Oui, rien ne peut jamais être déduit" },
        { en: "No — deposits/withdrawals and settlement timing can still leave traces; shielding hides ownership inside the pool",
          fr: "Non — dépôts/retraits et horodatage du règlement peuvent laisser des traces ; la protection masque la propriété dans le pool" },
        { en: "Only if you also post it on social media", fr: "Seulement si vous le publiez aussi sur les réseaux sociaux" }
      ],
      answer: 1,
      why: { en: "Honest privacy: know the edges. Pool total, entry/exit points and timing deserve care.",
             fr: "Confidentialité honnête : connaissez les limites. Solde du pool, points d'entrée/sortie et horodatage demandent de l'attention." }
    }
  ];

  var SCAMS = [
    { en: "“Support” messages you first and asks for your seed phrase, private key or a screen-share.",
      fr: "Un « support » vous contacte en premier et demande votre phrase de récupération, votre clé privée ou un partage d'écran." },
    { en: "A look-alike site or app with a slightly different name/URL promising “instant private” transfers.",
      fr: "Un site ou une application imitation, au nom/URL légèrement différent, promettant des transferts « privés instantanés »." },
    { en: "Pressure to act now: “your shielded balance will be frozen in 10 minutes.”",
      fr: "Pression pour agir vite : « votre solde protégé sera gelé dans 10 minutes »." },
    { en: "A request to approve an unlimited token allowance or sign a transaction you cannot read.",
      fr: "Une demande d'approuver une autorisation de jeton illimitée ou de signer une transaction illisible." },
    { en: "“Privacy upgrade” that requires sending funds to a new address first.",
      fr: "Une « mise à niveau confidentialité » qui exige d'abord d'envoyer des fonds vers une nouvelle adresse." },
    { en: "Guaranteed returns or “double your shielded balance” offers.",
      fr: "Des rendements garantis ou des offres « doublez votre solde protégé »." }
  ];

  var GLOSSARY = [
    { term: { en: "Shielded pool", fr: "Pool protégé" },
      def: { en: "A pool of deposited tokens where total balance is public but individual ownership inside is private.",
             fr: "Un pool de jetons déposés où le solde total est public mais la propriété individuelle interne reste privée." } },
    { term: { en: "Intent", fr: "Intention" },
      def: { en: "A simple statement of what you want, e.g. “send 10 USDC to Bob”, separate from how it executes on-chain.",
             fr: "L'expression simple de ce que vous voulez, par ex. « envoyer 10 USDC à Bob », distincte de l'exécution on-chain." } },
    { term: { en: "Zero-knowledge proof", fr: "Preuve à divulgation nulle de connaissance" },
      def: { en: "Cryptographic proof that a statement is true (you have funds and permission) without revealing the underlying secrets.",
             fr: "Preuve cryptographique qu'une affirmation est vraie (vous avez les fonds et le droit de les dépenser) sans révéler les secrets sous-jacents." } },
    { term: { en: "Protocol Adapter", fr: "Adaptateur de protocole" },
      def: { en: "The smart contract on each supported EVM chain that verifies proofs and settles shielded transfers.",
             fr: "Le contrat intelligent sur chaque chaîne EVM prise en charge qui vérifie les preuves et règle les transferts protégés." } },
    { term: { en: "Gas abstraction", fr: "Abstraction du gaz" },
      def: { en: "Paying network fees as part of the payment, without juggling a separate gas token.",
             fr: "Payer les frais de réseau dans le paiement, sans gérer un jeton de gaz séparé." } },
    { term: { en: "Selective disclosure", fr: "Divulgation sélective" },
      def: { en: "Sharing proof of exactly what someone needs (one payment) and nothing more (not your full history).",
             fr: "Partager la preuve de ce dont quelqu'un a exactement besoin (un paiement) et rien de plus (pas tout l'historique)." } },
    { term: { en: "Transparent transfer", fr: "Transfert transparent" },
      def: { en: "A standard public-chain transfer whose sender, receiver, amount and asset anyone can look up.",
             fr: "Un transfert standard sur chaîne publique dont expéditeur, destinataire, montant et actif sont consultables par tous." } },
    { term: { en: "Metadata", fr: "Métadonnées" },
      def: { en: "Data about a payment — memo, invoice reference, timing patterns — that can reveal context even without amounts.",
             fr: "Données sur un paiement — mémo, référence de facture, habitudes horaires — qui peuvent révéler un contexte même sans les montants." } }
  ];

  return { STRINGS: STRINGS, QUIZ: QUIZ, SCAMS: SCAMS, GLOSSARY: GLOSSARY };
});
