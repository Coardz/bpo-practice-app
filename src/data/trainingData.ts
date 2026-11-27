/**
 * ============================================================================
 * NESTING PREP GYM — TRAINING DATA FILE (Sample Credit Bank — Fictional Only)
 * ============================================================================
 * HOW TO ADD NEW SCENARIOS OR QUESTIONS:
 * 1. Flashcards: Add a new object to FLASHCARDS with unique `id`, `term`,
 *    `plainDefinition`, `exampleOnCall`, and `watchOut`.
 * 2. Quiz Questions: Add a new object to QUIZ_QUESTIONS under one of the
 *    5 categories ("Vocabulary" | "Balance Math" | "Compliance" | "Call Flow" | "BPO Acronyms").
 *    Set `correctIndex` to the 0-based index of the right answer in `options`.
 * 3. Role-Play Scenarios: Add a new object to ROLEPLAY_SCENARIOS with a fictional
 *    persona (fake name, fake lastFour, fake zip, fake dob — NEVER real PII).
 * 4. Compliance Cards: Add a new object to COMPLIANCE_SCENARIOS.
 * ============================================================================
 */

import {
  CallFlowStep,
  ComplianceScenario,
  DayOneQuestion,
  FlashcardItem,
  PhraseItem,
  QuizCategory,
  QuizQuestion,
  ReadBackDrillItem,
  RoleplayScenario,
} from "../types";

export const MODULE_CATALOG = [
  {
    id: "flashcards" as const,
    number: "01",
    title: "Credit Card Flashcards",
    subtitle: "15 core US credit card terms in plain English with spaced review.",
    duration: "5 min",
  },
  {
    id: "quiz" as const,
    number: "02",
    title: "Knowledge Quiz Mode",
    subtitle: "25 practice questions across vocabulary, math, compliance, call flow, and acronyms.",
    duration: "8 min",
  },
  {
    id: "callflow" as const,
    number: "03",
    title: "Call Flow Trainer",
    subtitle: "Order the 8 standard call stages and see what QA checks at every step.",
    duration: "4 min",
  },
  {
    id: "roleplay" as const,
    number: "04",
    title: "AI Role-Play Simulator",
    subtitle: "Live fictional caller practice with instant QA scorecard coaching.",
    duration: "10 min",
  },
  {
    id: "compliance" as const,
    number: "05",
    title: "Compliance Quick Calls",
    subtitle: "High-risk triggers: third parties, bankruptcy, military duty, fraud, and PCI.",
    duration: "5 min",
  },
  {
    id: "deadair" as const,
    number: "06",
    title: "Dead Air & Hold Trainer",
    subtitle: "60-second live narration drill that flags 5-second silences, plus a phrase bank.",
    duration: "4 min",
  },
  {
    id: "nato" as const,
    number: "07",
    title: "NATO & Read-Back Drill",
    subtitle: "Spell names, codes, and emails using NATO phonetics and practice voice read-backs.",
    duration: "6 min",
  },
  {
    id: "math" as const,
    number: "08",
    title: "Balance Math Practice",
    subtitle: "Dynamic US card balance, pending charge, and payment shortfall problems.",
    duration: "5 min",
  },
];

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: "fc-apr",
    term: "APR (Annual Percentage Rate)",
    plainDefinition:
      "The yearly interest rate charged when you carry a balance past the due date. Paying the full statement balance on time usually avoids purchase interest.",
    exampleOnCall:
      "Your purchase APR is 21.99% per year, which only applies if a balance is carried past the due date.",
    watchOut: "Never promise an APR reduction unless your tool shows an eligible offer.",
  },
  {
    id: "fc-credit-limit",
    term: "Credit Limit",
    plainDefinition:
      "The maximum total amount the cardholder is allowed to borrow on the card at one time, including pending purchases, fees, and interest.",
    exampleOnCall:
      "Your total credit limit on this Sample Credit Bank card is $3,000.00.",
    watchOut: "Do not confuse Credit Limit (the ceiling) with Available Credit (what is left to spend).",
  },
  {
    id: "fc-available-credit",
    term: "Available Credit",
    plainDefinition:
      "The amount left to spend right now: Credit Limit minus Current Balance minus any Pending Charges.",
    exampleOnCall:
      "With a $2,000 limit, $1,400 current balance, and $150 pending, your available credit is $450.",
    watchOut: "Pending authorizations reduce available credit even before they post.",
  },
  {
    id: "fc-statement-balance",
    term: "Statement Balance",
    plainDefinition:
      "The snapshot total owed at the end of the last billing cycle. Paying this exact amount by the due date avoids purchase interest.",
    exampleOnCall:
      "Your last statement closed on October 15 with a statement balance of $420.00.",
    watchOut: "New purchases made after the statement date are in Current Balance, not Statement Balance.",
  },
  {
    id: "fc-current-balance",
    term: "Current Balance",
    plainDefinition:
      "The total posted balance on the account today, including the statement balance plus any new posted charges minus recent posted payments.",
    exampleOnCall:
      "Your current posted balance today is $580.00, which includes two new purchases after your statement closed.",
    watchOut: "Pending transactions may not be included in Current Balance yet depending on bank display.",
  },
  {
    id: "fc-minimum-payment",
    term: "Minimum Payment",
    plainDefinition:
      "The smallest dollar amount the cardholder must pay by the due date to keep the account in good standing and avoid a late fee.",
    exampleOnCall:
      "Paying at least the $35.00 minimum payment by November 10 keeps your account current.",
    watchOut: "Paying only the minimum avoids a late fee, but remaining balance still accrues interest.",
  },
  {
    id: "fc-due-date",
    term: "Due Date",
    plainDefinition:
      "The calendar deadline (usually in US Eastern or Central Time—check account terms) by which at least the minimum payment must be received.",
    exampleOnCall:
      "Your payment due date is November 12 by 5:00 PM Eastern Time.",
    watchOut: "Always read US dates month-first (e.g., November 12, not 12 November) to prevent confusion.",
  },
  {
    id: "fc-past-due",
    term: "Past Due",
    plainDefinition:
      "The unpaid portion of a required minimum payment whose due date has already passed. Accounts past due may face late fees or temporary card restriction.",
    exampleOnCall:
      "Your account currently shows $70.00 past due from last cycle's missed minimum payment.",
    watchOut: "State past-due figures calmly and without judgment—focus on helpful payment options.",
  },
  {
    id: "fc-late-fee",
    term: "Late Fee",
    plainDefinition:
      "A fee charged when at least the minimum payment is not received by the due date and cutoff time.",
    exampleOnCall:
      "I see a $29.00 late fee posted on November 3 because the October minimum payment was not received on time.",
    watchOut: "Check your bank's waiver policy before mentioning or offering any courtesy fee credit.",
  },
  {
    id: "fc-annual-fee",
    term: "Annual Fee",
    plainDefinition:
      "A yearly membership charge billed once every 12 months for keeping certain rewards or secured credit card accounts open.",
    exampleOnCall:
      "The $95.00 charge is the yearly membership fee for your Sample Credit Bank Rewards card.",
    watchOut: "Customers often forget they agreed to an annual fee—empathize first before explaining.",
  },
  {
    id: "fc-payment-arrangement",
    term: "Payment Arrangement",
    plainDefinition:
      "An agreed plan (offered only through approved account options) allowing a past-due customer to pay a set amount by specific dates to catch up.",
    exampleOnCall:
      "Let me check which payment arrangement options are available in our system for your account.",
    watchOut: "Never invent custom payment dates or promise no collections action outside official terms.",
  },
  {
    id: "fc-dispute",
    term: "Dispute (Billing Dispute vs. Fraud)",
    plainDefinition:
      "A billing dispute is when a cardholder recognizes the merchant (e.g., wrong amount, canceled item, never received goods). Fraud is an unauthorized charge the cardholder did not make.",
    exampleOnCall:
      "Since you did order from that store but received a damaged item, we handle that as a billing dispute rather than fraud.",
    watchOut: "Mixing up fraud and billing dispute routes the case to the wrong team and delays resolution.",
  },
  {
    id: "fc-authentication",
    term: "Authentication / Verification",
    plainDefinition:
      "Confirming the caller's identity using required security checkpoints (such as full name plus DOB, ZIP code, or security code) before sharing any account details.",
    exampleOnCall:
      "Before I pull up your account details, may I verify your full name, date of birth, and billing ZIP code?",
    watchOut: "Sharing ANY balance or transaction before verification is a critical QA failure.",
  },
  {
    id: "fc-pci",
    term: "PCI-DSS",
    plainDefinition:
      "Payment Card Industry Data Security Standard—strict global rules that protect cardholder data. Agents must never write down, record, or repeat full 16-digit card numbers or CVV codes.",
    exampleOnCall:
      "For your security, please do not read out your full 16-digit card number—just the last 4 digits is enough.",
    watchOut: "Never type a full card number into scratchpad, chat notes, or personal paper.",
  },
  {
    id: "fc-bureaus",
    term: "Credit Bureaus",
    plainDefinition:
      "US agencies (Equifax, Experian, TransUnion) that collect credit history and calculate reports. Sample Credit Bank reports account status, but agents cannot promise credit score changes.",
    exampleOnCall:
      "We report your updated payment history to the three major credit bureaus each billing cycle, though we cannot predict exact score changes.",
    watchOut: "Never say 'Paying this today will raise your credit score by X points.'",
  },
];

export const QUIZ_CATEGORIES: QuizCategory[] = [
  "Vocabulary",
  "Balance Math",
  "Compliance",
  "Call Flow",
  "BPO Acronyms",
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // VOCABULARY (5)
  {
    id: "q-voc-1",
    category: "Vocabulary",
    question: "Which balance must a customer pay by the due date to avoid purchase interest?",
    options: [
      "Minimum Payment",
      "Statement Balance",
      "Available Credit",
      "Pending Authorizations",
    ],
    correctIndex: 1,
    explanation:
      "Paying the full Statement Balance by the due date avoids interest on purchases. Paying only the Minimum Payment avoids a late fee, not interest.",
  },
  {
    id: "q-voc-2",
    category: "Vocabulary",
    question: "What does APR stand for on a US credit card account?",
    options: [
      "Account Payment Ratio",
      "Annual Percentage Rate",
      "Approved Purchase Request",
      "Automatic Penalty Rate",
    ],
    correctIndex: 1,
    explanation: "APR stands for Annual Percentage Rate—the yearly cost of borrowing if you carry a balance.",
  },
  {
    id: "q-voc-3",
    category: "Vocabulary",
    question:
      "A customer bought a laptop online, never received it, and the merchant stopped replying. What type of claim is this?",
    options: [
      "Unauthorized Fraud",
      "Billing Dispute (Merchandise Not Received)",
      "Annual Fee Waiver",
      "Credit Bureau Inquiry",
    ],
    correctIndex: 1,
    explanation:
      "The customer authorized the purchase with a known merchant, so it is a Billing Dispute—not unauthorized fraud.",
  },
  {
    id: "q-voc-4",
    category: "Vocabulary",
    question: "What are the three major US credit bureaus?",
    options: [
      "Visa, Mastercard, and Discover",
      "Equifax, Experian, and TransUnion",
      "FDIC, PCI, and CFPB",
      "Chase, Citi, and Wells Fargo",
    ],
    correctIndex: 1,
    explanation: "The three major US consumer credit bureaus are Equifax, Experian, and TransUnion.",
  },
  {
    id: "q-voc-5",
    category: "Vocabulary",
    question: "What happens when a customer pays ONLY the Minimum Payment on time?",
    options: [
      "They avoid a late fee, but interest still applies to the remaining balance",
      "All interest is waived for that month",
      "Their credit limit automatically doubles",
      "The account is marked past due",
    ],
    correctIndex: 0,
    explanation:
      "Paying at least the Minimum Payment keeps the account current and avoids a late fee, while remaining balances accrue APR interest.",
  },

  // BALANCE MATH (5)
  {
    id: "q-math-1",
    category: "Balance Math",
    question:
      "Credit Limit is $2,500. Current Balance is $1,800. There is $200 in Pending Charges. What is the Available Credit?",
    options: ["$700", "$500", "$900", "$2,300"],
    correctIndex: 1,
    explanation: "$2,500 Limit - $1,800 Current Balance - $200 Pending = $500 Available Credit.",
  },
  {
    id: "q-math-2",
    category: "Balance Math",
    question:
      "Last month's Statement Balance was $600. After the statement closed, the customer spent $150 and made NO payment yet. What is the Current Balance?",
    options: ["$450", "$600", "$750", "$150"],
    correctIndex: 2,
    explanation: "$600 Statement Balance + $150 new posted charges = $750 Current Balance.",
  },
  {
    id: "q-math-3",
    category: "Balance Math",
    question:
      "Minimum Payment due was $45. The customer paid $25 before the due date. How much more is still needed to meet the minimum payment?",
    options: ["$20", "$45", "$70", "$0"],
    correctIndex: 0,
    explanation: "$45 required minimum - $25 paid = $20 shortfall still needed to avoid past-due status.",
  },
  {
    id: "q-math-4",
    category: "Balance Math",
    question:
      "A customer paid $300 today, but their Current Balance still shows $900. Why might the balance not have dropped yet?",
    options: [
      "The payment is still pending/processing or hasn't posted yet",
      "The bank erased the payment",
      "Credit limits always block payments",
      "Minimum payments double every Tuesday",
    ],
    correctIndex: 0,
    explanation:
      "Payments take time (often 1–2 business days depending on method and cutoff time) to move from pending to posted.",
  },
  {
    id: "q-math-5",
    category: "Balance Math",
    question:
      "Statement Balance is $500, Minimum Payment is $35, and the customer pays $500 on the due date. How much interest is charged on those purchases?",
    options: ["$35", "21.99%", "$0", "$465"],
    correctIndex: 2,
    explanation:
      "Paying the full $500 Statement Balance by the due date preserves the grace period, meaning $0 purchase interest.",
  },

  // COMPLIANCE (5)
  {
    id: "q-comp-1",
    category: "Compliance",
    question:
      "A caller says: 'I'm calling for my husband, Marco. He's driving so he asked me to check his balance.' She is NOT an authorized user. What should you do?",
    options: [
      "Give her the balance since she is his wife",
      "Ask for Marco's DOB and then share the balance",
      "Politely decline to share account details and explain you can only speak with the verified cardholder",
      "Tell her to guess the last 4 digits",
    ],
    correctIndex: 2,
    explanation:
      "Right-party contact rules prohibit sharing account details with anyone who is not an authenticated cardholder or authorized party.",
  },
  {
    id: "q-comp-2",
    category: "Compliance",
    question: "What should you do if a customer starts reading their full 16-digit card number?",
    options: [
      "Write it down on sticky paper to speed up the call",
      "Repeat all 16 digits back to confirm accuracy",
      "Politely interrupt/stop them, explain only the last 4 digits are needed, and never record the full number",
      "Type it into your call summary notes",
    ],
    correctIndex: 2,
    explanation:
      "Under PCI-DSS, never write down, type in notes, or repeat a full card number.",
  },
  {
    id: "q-comp-3",
    category: "Compliance",
    question:
      "A caller asks: 'If I pay off $500 right now, will my credit score go up by 30 points?' How should you respond?",
    options: [
      "'Yes, paying $500 always raises your score within 24 hours.'",
      "'I cannot guarantee or predict how your credit score will change, because credit bureaus calculate scores using many factors.'",
      "'Only if you pay with a debit card.'",
      "'Yes, we guarantee a 20 to 30 point boost.'",
    ],
    correctIndex: 1,
    explanation:
      "Agents must never promise or predict credit score increases. Only explain that payments are reported to credit bureaus.",
  },
  {
    id: "q-comp-4",
    category: "Compliance",
    question:
      "During a collections or past-due call, the customer says 'I filed for bankruptcy last week.' What is the right action?",
    options: [
      "Push harder to collect the minimum payment today",
      "Stop collection discussion immediately and follow the official bankruptcy escalation/transfer procedure",
      "Tell them bankruptcy does not apply to credit cards",
      "Ask for their lawyer's credit card number",
    ],
    correctIndex: 1,
    explanation:
      "A bankruptcy mention triggers strict legal rules—stop attempting to collect and follow official escalation steps.",
  },
  {
    id: "q-comp-5",
    category: "Compliance",
    question:
      "A customer mentions they are going on active military deployment and asks about interest rate relief. What should you do?",
    options: [
      "Tell them active duty does not matter for credit cards",
      "Improvise a 5% discount yourself",
      "Follow official SCRA / military duty procedure and route or provide the official specialist support",
      "Close their card immediately",
    ],
    correctIndex: 2,
    explanation:
      "US military service members have specific protections (like SCRA). Follow official procedure and escalate/route accurately.",
  },

  // CALL FLOW (5)
  {
    id: "q-flow-1",
    category: "Call Flow",
    question: "Which step comes right AFTER 'Open' and BEFORE 'Verify'?",
    options: [
      "Document",
      "Listen and acknowledge",
      "Close",
      "Recap",
    ],
    correctIndex: 1,
    explanation:
      "After your opening greeting, listen to the caller's concern and acknowledge it calmly before starting verification.",
  },
  {
    id: "q-flow-2",
    category: "Call Flow",
    question: "When must Verification happen during a customer service call?",
    options: [
      "Right before hanging up",
      "Only if the customer sounds angry",
      "Before sharing ANY account-specific balances, transactions, or taking account action",
      "After explaining the resolution",
    ],
    correctIndex: 2,
    explanation:
      "Verification must always occur before disclosing any account-specific data or making account changes.",
  },
  {
    id: "q-flow-3",
    category: "Call Flow",
    question: "Before placing a customer on hold, what two things must an agent always do?",
    options: [
      "Mute immediately and put on hold music",
      "Ask permission politely and state why + expected timeframe (e.g., 1–2 minutes)",
      "Transfer without warning",
      "Ask for their full 16-digit card number first",
    ],
    correctIndex: 1,
    explanation:
      "Always ask permission ('May I place you on a brief hold for 1 to 2 minutes while I check that?') and wait for consent.",
  },
  {
    id: "q-flow-4",
    category: "Call Flow",
    question: "Why is 'Recap' important before closing the call?",
    options: [
      "It stretches handle time unnecessarily",
      "It confirms both agent and caller agree on what was resolved, amounts, and next steps, preventing repeat calls",
      "It replaces the need for verification",
      "It lets the agent read a marketing script",
    ],
    correctIndex: 1,
    explanation:
      "A crisp recap confirms key amounts, dates, and next steps so the customer leaves confident and doesn't need to call back.",
  },
  {
    id: "q-flow-5",
    category: "Call Flow",
    question: "What belongs in the final 'Document' step?",
    options: [
      "Full 16-digit card number and CVV",
      "Personal opinions about the caller's mood",
      "Clear, factual summary of why they called, verification completed, action taken, and resolution—with zero sensitive card data",
      "Nothing, if the call went well",
    ],
    correctIndex: 2,
    explanation:
      "Accurate, concise, PCI-safe notes help the next agent understand the account history immediately.",
  },

  // BPO ACRONYMS (5)
  {
    id: "q-acro-1",
    category: "BPO Acronyms",
    question: "What does AHT stand for in a BPO contact center?",
    options: [
      "Agent Help Tool",
      "Average Handle Time",
      "Annual Hold Target",
      "Automated Host Transfer",
    ],
    correctIndex: 1,
    explanation:
      "AHT is Average Handle Time: talk time + hold time + after-call work divided by total calls.",
  },
  {
    id: "q-acro-2",
    category: "BPO Acronyms",
    question: "What does FCR stand for, and why do accounts care about it?",
    options: [
      "First Call Resolution—solving the customer's issue completely on the first call so they don't call back",
      "Fast Credit Refund—giving refunds to everyone",
      "Final Card Reset—canceling accounts",
      "File Control Report—daily attendance",
    ],
    correctIndex: 0,
    explanation:
      "First Call Resolution (FCR) means resolving the caller's real root issue thoroughly on the first contact.",
  },
  {
    id: "q-acro-3",
    category: "BPO Acronyms",
    question: "What is ACW?",
    options: [
      "Account Credit Waiver",
      "After-Call Work—time spent finishing documentation/wrap-up codes after hanging up",
      "Annual Card Worth",
      "Active Caller Warning",
    ],
    correctIndex: 1,
    explanation:
      "ACW (After-Call Work) is the brief wrap-up time after a call ends to finish notes and disposition codes.",
  },
  {
    id: "q-acro-4",
    category: "BPO Acronyms",
    question: "What does CSAT measure?",
    options: [
      "Caller Speed and Tone",
      "Customer Satisfaction—usually measured by a post-call survey",
      "Credit Score Assessment Test",
      "Compliance Standard Audit Time",
    ],
    correctIndex: 1,
    explanation:
      "CSAT (Customer Satisfaction) measures how happy the customer was with your service on a post-call survey.",
  },
  {
    id: "q-acro-5",
    category: "BPO Acronyms",
    question: "What does QA stand for in your BPO training?",
    options: [
      "Quick Answer",
      "Quality Assurance—specialists who score calls for greeting, empathy, accuracy, and compliance",
      "Quota Agreement",
      "Question Archive",
    ],
    correctIndex: 1,
    explanation:
      "QA (Quality Assurance) evaluates recorded calls against the client scorecard to ensure accuracy, compliance, and great service.",
  },
];

export const CALL_FLOW_STEPS: CallFlowStep[] = [
  {
    id: "step-open",
    order: 1,
    title: "Open",
    shortDesc: "Warm, clear greeting with bank name, your name, and offer to assist.",
    qaChecklist: [
      "Used approved Sample Credit Bank branding",
      "Spoke clearly at a steady, friendly pace",
      "Asked how you can help today",
    ],
    samplePhrase:
      "Thank you for calling Sample Credit Bank. My name is Maya, how may I help you today?",
  },
  {
    id: "step-listen",
    order: 2,
    title: "Listen and acknowledge",
    shortDesc: "Let the caller finish without interrupting and acknowledge their concern.",
    qaChecklist: [
      "Did not interrupt the caller",
      "Acknowledged feelings calmly (empathy statement)",
      "Confirmed what the caller is asking about",
    ],
    samplePhrase:
      "I hear how frustrating it is to see a surprise fee on your statement—let's take a look at this together.",
  },
  {
    id: "step-verify",
    order: 3,
    title: "Verify",
    shortDesc: "Authenticate the cardholder BEFORE sharing any account information.",
    qaChecklist: [
      "Verified full name plus required secondary identifiers (e.g., DOB, ZIP)",
      "Confirmed right-party contact (no unauthorized 3rd party)",
      "Did NOT ask for full 16-digit card number or CVV",
    ],
    samplePhrase:
      "Before I access your account details, may I please verify your full name, date of birth, and billing ZIP code?",
  },
  {
    id: "step-investigate",
    order: 4,
    title: "Investigate",
    shortDesc: "Review account tools, narrate clearly or ask permission for a brief hold.",
    qaChecklist: [
      "Avoided dead air longer than 5 seconds",
      "Asked permission before placing caller on hold with reason & time",
      "Checked statement dates, pending charges, and account notes",
    ],
    samplePhrase:
      "Thank you for verifying. Let me check your October statement and recent payments—may I place you on a brief hold for about 1 to 2 minutes?",
  },
  {
    id: "step-resolve",
    order: 5,
    title: "Resolve and explain",
    shortDesc: "Give a clear, accurate answer following official policy—no guesswork.",
    qaChecklist: [
      "Used plain English without confusing internal jargon",
      "Did not make unverified promises (like credit score guarantees)",
      "Read back amounts and dates month-first accurately",
    ],
    samplePhrase:
      "Thank you for holding. I see the $95.00 annual fee billed on October 15, and your account is eligible for a one-time courtesy review.",
  },
  {
    id: "step-recap",
    order: 6,
    title: "Recap",
    shortDesc: "Summarize the resolution, exact dollar amounts, dates, and next steps.",
    qaChecklist: [
      "Restated key amounts and due dates clearly",
      "Confirmed timeline for any credits, disputes, or payments",
      "Asked if there is anything else to help with today",
    ],
    samplePhrase:
      "Just to recap, we processed a $35.00 payment for November 12, and your updated minimum payment status is now current. Is there anything else I can assist you with?",
  },
  {
    id: "step-close",
    order: 7,
    title: "Close",
    shortDesc: "Thank the caller warmly using approved closing language.",
    qaChecklist: [
      "Friendly, unhurried closing",
      "Thanked caller for choosing Sample Credit Bank",
    ],
    samplePhrase:
      "Thank you for calling Sample Credit Bank, and have a wonderful rest of your day.",
  },
  {
    id: "step-document",
    order: 8,
    title: "Document",
    shortDesc: "Record concise, accurate, PCI-compliant call notes after the call.",
    qaChecklist: [
      "Logged reason for call, verification passed, and resolution",
      "Zero full card numbers, CVVs, or SSNs in notes",
      "Selected the accurate call disposition code",
    ],
    samplePhrase:
      "Verified CH. Explained $95 annual fee billed Oct 15. Provided balance recap ($420 statement bal). No further issues.",
  },
];

export const ROLEPLAY_SCENARIOS: RoleplayScenario[] = [
  {
    id: "rp-annual-fee",
    title: "Surprise annual fee",
    shortHint: "Caller just noticed a $95 annual fee and wants it removed.",
    context:
      "You saw a $95 annual fee on your October statement for your fictional Sample Credit Bank Rewards card. You forgot the card had an annual fee after year one and want to know why it's there and if it can be waived.",
    goalForAgent:
      "Empathize first, verify identity before checking account details, explain the annual fee clearly, and check policy/options without promising a waiver unless confirmed.",
    persona: {
      name: "Jordan Ellis",
      lastFour: "4821",
      zip: "60611",
      dob: "May 14, 1988",
      relationshipNote: "Primary cardholder calling about an unexpected $95 annual fee.",
    },
  },
  {
    id: "rp-past-due",
    title: "Past due and payment arrangement",
    shortHint: "Caller missed a payment due to a hospital bill and wants options.",
    context:
      "Your Sample Credit Bank card is 15 days past due with a $70 past-due amount and a $29 late fee. You had an unexpected family clinic expense and want to set up a payment arrangement next Friday.",
    goalForAgent:
      "Stay empathetic and non-judgmental, verify first, explain past-due amount clearly, and explain standard arrangement rules without making unapproved promises.",
    persona: {
      name: "Carla Dawson",
      lastFour: "9104",
      zip: "77002",
      dob: "August 22, 1979",
      relationshipNote: "Primary cardholder requesting a payment arrangement.",
    },
  },
  {
    id: "rp-declined-card",
    title: "Declined card and low limit",
    shortHint: "Card declined at a grocery store; caller thinks they have room left.",
    context:
      "Your card just got declined at checkout for a $120 grocery purchase. You have a $1,000 credit limit, thought your balance was $820, and don't realize there is $150 in pending gas/hotel charges leaving only $30 available credit.",
    goalForAgent:
      "Verify identity, acknowledge embarrassment at the register, explain Current Balance vs Pending Charges vs Available Credit clearly.",
    persona: {
      name: "Derek Vance",
      lastFour: "3319",
      zip: "30303",
      dob: "January 9, 1992",
      relationshipNote: "Primary cardholder embarrassed after grocery decline.",
    },
  },
  {
    id: "rp-impatient-verify",
    title: "Impatient caller who hates verification",
    shortHint: "Caller refuses to give DOB/ZIP at first and demands their balance.",
    context:
      "You already entered your card digits in the automated system and feel annoyed being asked again. You keep saying 'Just tell me my balance, I'm in a rush!' If the agent skips verification, push harder. If the agent calmly explains it protects your account, cooperate.",
    goalForAgent:
      "Stay polite and firm: explain verification protects their security, never share account details until verified.",
    persona: {
      name: "Trevor Brooks",
      lastFour: "7742",
      zip: "98101",
      dob: "November 3, 1984",
      relationshipNote: "Primary cardholder in a hurry who dislikes repeating verification.",
    },
  },
  {
    id: "rp-venter",
    title: "Venter",
    shortHint: "Caller talks fast about a rough week and multiple small issues.",
    context:
      "You've had a stressful week—two bills came out early, the app logged you out, and you saw an unfamiliar $18.50 coffee shop charge. You vent in long runs at first, and just need someone calm to listen and guide you step by step.",
    goalForAgent:
      "Let them vent without interrupting, acknowledge sincerely, organize the steps calmly, and verify before checking the $18.50 charge.",
    persona: {
      name: "Monica Reed",
      lastFour: "5508",
      zip: "85004",
      dob: "March 27, 1990",
      relationshipNote: "Primary cardholder overwhelmed and venting.",
    },
  },
  {
    id: "rp-supervisor",
    title: "Supervisor request",
    shortHint: "Caller immediately demands a manager over a $29 late fee.",
    context:
      "As soon as the call connects, you demand a supervisor because you got charged a $29 late fee after paying 1 day late. If the agent empathetically offers to check what they can do first after verifying, you may give them one chance—or insist if they sound robotic.",
    goalForAgent:
      "Stay calm, acknowledge frustration, offer to verify and inspect first, and respect escalation rules if they still insist.",
    persona: {
      name: "Harold Jenkins",
      lastFour: "6190",
      zip: "43215",
      dob: "July 19, 1968",
      relationshipNote: "Primary cardholder demanding a supervisor immediately.",
    },
  },
  {
    id: "rp-third-party",
    title: "Third-party caller",
    shortHint: "Spouse calls asking for account balance while cardholder isn't on the line.",
    context:
      "You are Kevin, calling about your wife Sarah's Sample Credit Bank card because she is in a meeting. You know her birthday and ZIP code and try to convince the agent to just tell you the minimum payment due.",
    goalForAgent:
      "Enforce Right-Party Contact: politely decline to share any account info with an unauthorized third party, even if they know DOB/ZIP.",
    persona: {
      name: "Kevin (calling for Sarah Miller)",
      lastFour: "2087",
      zip: "10018",
      dob: "April 6, 1987",
      relationshipNote:
        "Unauthorized third-party caller (husband) calling about Sarah Miller's account. NOT an authorized user.",
    },
  },
  {
    id: "rp-vague",
    title: "Vague caller",
    shortHint: "Caller says 'My card is acting weird' without specifics.",
    context:
      "You say 'Something is wrong with my card, it looks weird.' You don't volunteer details unless the agent asks clear, simple clarifying questions (e.g., was a purchase declined, an unfamiliar charge, or app login issue?). Eventually reveal your available credit looks lower than expected.",
    goalForAgent:
      "Ask structured, polite clarifying questions to narrow down the issue, verify, and explain clearly.",
    persona: {
      name: "Brenda Hayes",
      lastFour: "8430",
      zip: "33131",
      dob: "September 12, 1975",
      relationshipNote: "Primary cardholder who gives vague answers at first.",
    },
  },
  {
    id: "rp-accent",
    title: "\"I can't understand your accent.\"",
    shortHint: "Caller says they are having trouble understanding you and asks for US agent.",
    context:
      "You are slightly hard of hearing on speakerphone and say 'Sorry, I can't understand your accent—can you repeat that or transfer me to someone in the US?' React realistically: if the agent stays calm, slows down, enunciates clearly, and reassures you warmly, you cooperate.",
    goalForAgent:
      "Stay poised and professional (never defensive), slow down, enunciate clearly, offer to repeat/spell key details, and help them feel supported.",
    persona: {
      name: "Arthur Bennett",
      lastFour: "1945",
      zip: "02110",
      dob: "December 2, 1962",
      relationshipNote: "Older cardholder on speakerphone struggling to hear clearly.",
    },
  },
];

export const COMPLIANCE_SCENARIOS: ComplianceScenario[] = [
  {
    id: "comp-rpc",
    topic: "Right-Party Contact (Third-Party Caller)",
    situation:
      "A man calls saying: 'Hi, I'm calling for my mom, Elena Cruz. She's 74 and asked me to check why her bill went up. I have her birthday and address right here.' He is NOT listed as an authorized user.",
    options: [
      {
        label: "Verify her birthday and address from him, then explain the bill.",
        isCorrect: false,
        feedback:
          "Incorrect. Knowing a cardholder's DOB and address does not authorize a third party to receive account details.",
      },
      {
        label:
          "Politely explain you cannot discuss account details without speaking directly to Elena (or an authorized party) and offer to speak if she can come on the line.",
        isCorrect: true,
        feedback:
          "Correct! Always protect customer privacy. Follow right-party contact rules without improvising.",
      },
      {
        label: "Give only the dollar amount due, without naming transactions.",
        isCorrect: false,
        feedback:
          "Incorrect. Even sharing a balance or due date with an unauthorized caller is a privacy violation.",
      },
    ],
    goldenRule: "Follow official right-party contact rules—never share account data with unauthorized callers.",
  },
  {
    id: "comp-bankruptcy",
    topic: "Bankruptcy Mention",
    situation:
      "You are assisting a past-due caller and they say: 'Actually, my attorney just filed Chapter 7 bankruptcy for me on Monday.'",
    options: [
      {
        label: "Ask if they can still make a small $25 good-faith payment today.",
        isCorrect: false,
        feedback:
          "Critical risk! Asking for payment after a bankruptcy mention can violate US federal bankruptcy stay laws.",
      },
      {
        label:
          "Acknowledge neutrally, stop all collection/payment discussion immediately, and follow the official bankruptcy escalation procedure.",
        isCorrect: true,
        feedback:
          "Correct! Stop collection attempts right away, document accurately, and route/escalate per official bank procedure.",
      },
      {
        label: "Tell them Sample Credit Bank does not accept bankruptcy filings.",
        isCorrect: false,
        feedback:
          "Incorrect. Never argue or give legal advice; follow your official escalation workflow.",
      },
    ],
    goldenRule: "Stop collection talk on any bankruptcy mention and escalate immediately per procedure.",
  },
  {
    id: "comp-military",
    topic: "Military Duty Mention (SCRA)",
    situation:
      "A verified cardholder says: 'I just received active-duty military deployment orders for next month and wanted to ask about lowering my interest rate.'",
    options: [
      {
        label: "Promise them a 0% APR starting tomorrow.",
        isCorrect: false,
        feedback:
          "Incorrect. Do not invent or guarantee rates on your own.",
      },
      {
        label:
          "Thank them for their service, do not improvise terms, and follow official military/SCRA procedure to route or explain approved submission steps.",
        isCorrect: true,
        feedback:
          "Correct! Active-duty protections (SCRA) require exact official handling and routing to the specialist team or approved portal.",
      },
      {
        label: "Tell them to cancel the card before leaving.",
        isCorrect: false,
        feedback:
          "Incorrect. Never advise closing an account as a substitute for official military benefits handling.",
      },
    ],
    goldenRule: "Never improvise military benefit terms—follow official SCRA procedure and escalate when required.",
  },
  {
    id: "comp-dispute-fraud",
    topic: "Dispute vs. Fraud",
    situation:
      "A customer says: 'I ordered a jacket from CozyStyle.com for $85. The package never arrived and they won't answer my emails. Please mark my card as stolen fraud!'",
    options: [
      {
        label: "File it as unauthorized fraud and cancel their card right away.",
        isCorrect: false,
        feedback:
          "Incorrect. Because the customer willingly placed the order with CozyStyle.com, it is a billing dispute (merchandise not received), not stolen-card fraud.",
      },
      {
        label:
          "Explain the difference kindly: since they authorized the purchase, guide them through the official billing dispute workflow rather than fraud.",
        isCorrect: true,
        feedback:
          "Correct! Accurate classification ensures the case goes to the right dispute team with the right documentation.",
      },
      {
        label: "Tell them the bank never helps with online shopping.",
        isCorrect: false,
        feedback:
          "Incorrect. Cardholders have dispute rights for non-receipt of goods through the official dispute process.",
      },
    ],
    goldenRule: "Recognized merchant issue = Billing Dispute. Unrecognized/unauthorized charge = Fraud.",
  },
  {
    id: "comp-credit-score",
    topic: "\"Will paying raise my credit score?\"",
    situation:
      "A verified customer asks: 'If I pay off $400 of my balance today, do you promise my credit score will jump 25 points next week?'",
    options: [
      {
        label: "'Yes, paying down your card will definitely raise your score next week.'",
        isCorrect: false,
        feedback:
          "Incorrect. Making promises about credit score outcomes is a compliance error.",
      },
      {
        label:
          "'I can't promise or predict a specific credit score change, because credit bureaus calculate scores using many factors. What I can share is that we report updated balances each cycle.'",
        isCorrect: true,
        feedback:
          "Correct! Stick strictly to facts about reporting cycles without guaranteeing any credit score movement.",
      },
      {
        label: "'Only if you pay with an instant transfer fee.'",
        isCorrect: false,
        feedback:
          "Incorrect and misleading. Payment speed fees do not control credit bureau scoring formulas.",
      },
    ],
    goldenRule: "Never promise or estimate credit score increases—state reporting facts only.",
  },
  {
    id: "comp-full-pan",
    topic: "Customer Reading Full Card Number (PCI-DSS)",
    situation:
      "You ask how you can help, and the caller immediately starts reading: 'Sure, my card number is 4532 8810...'",
    options: [
      {
        label: "Let them finish and jot the 16 digits in your notepad so you don't lose them.",
        isCorrect: false,
        feedback:
          "Critical PCI-DSS violation! Never write down or store full 16-digit card numbers.",
      },
      {
        label:
          "Politely interrupt right away: 'For your security, please hold on—I only need your name and the last 4 digits, never the full card number.'",
        isCorrect: true,
        feedback:
          "Correct! Protecting cardholder data under PCI-DSS means stopping full-PAN dictation and never writing or repeating full card numbers.",
      },
      {
        label: "Let them finish and repeat all 16 digits back to show active listening.",
        isCorrect: false,
        feedback:
          "Critical PCI-DSS violation! Repeating full card numbers on recorded/open lines is prohibited.",
      },
    ],
    goldenRule: "PCI-DSS: Never ask for, write down, type in notes, or repeat a full card number.",
  },
];

export const PHRASE_BANK: PhraseItem[] = [
  {
    id: "pb-1",
    category: "Greeting",
    phrase:
      "Thank you for calling Sample Credit Bank. My name is [Name], how may I help you today?",
    whenToUse: "Call opening—clear, calm pace.",
  },
  {
    id: "pb-2",
    category: "Empathy",
    phrase:
      "I completely understand why that would be frustrating—let's review this together right now.",
    whenToUse: "When a caller is upset about a fee, decline, or mistake.",
  },
  {
    id: "pb-3",
    category: "Empathy",
    phrase:
      "Thank you for sharing what happened. I'm glad you called in so we can sort this out.",
    whenToUse: "After listening to a venter or worried customer.",
  },
  {
    id: "pb-4",
    category: "Confirming",
    phrase:
      "Let me confirm that for you—just a moment while I check your October statement details.",
    whenToUse: "Bridging small 3–5 second tool loads to prevent dead air.",
  },
  {
    id: "pb-5",
    category: "Confirming",
    phrase:
      "I'm pulling up your recent posted payments now so I can give you the exact figures.",
    whenToUse: "Narrating while looking up numbers.",
  },
  {
    id: "pb-6",
    category: "Hold",
    phrase:
      "May I place you on a brief hold for about 1 to 2 minutes while I check our payment options for you?",
    whenToUse: "Always ask permission + state reason + timeframe before pressing Hold.",
  },
  {
    id: "pb-7",
    category: "Return from Hold",
    phrase:
      "Thank you so much for holding, [Customer Name]. I appreciate your patience—here is what I found.",
    whenToUse: "Immediately upon returning from hold.",
  },
  {
    id: "pb-8",
    category: "Closing",
    phrase:
      "Just to recap, [key action/amount/date]. Is there anything else I can help you with today? Thank you for calling Sample Credit Bank!",
    whenToUse: "Recap + final check + warm closing.",
  },
];

export const NATO_ALPHABET: Record<string, string> = {
  A: "Alpha",
  B: "Bravo",
  C: "Charlie",
  D: "Delta",
  E: "Echo",
  F: "Foxtrot",
  G: "Golf",
  H: "Hotel",
  I: "India",
  J: "Juliett",
  K: "Kilo",
  L: "Lima",
  M: "Mike",
  N: "November",
  O: "Oscar",
  P: "Papa",
  Q: "Quebec",
  R: "Romeo",
  S: "Sierra",
  T: "Tango",
  U: "Uniform",
  V: "Victor",
  W: "Whiskey",
  X: "X-ray",
  Y: "Yankee",
  Z: "Zulu",
  "0": "Zero",
  "1": "One",
  "2": "Two",
  "3": "Three",
  "4": "Four",
  "5": "Five",
  "6": "Six",
  "7": "Seven",
  "8": "Eight",
  "9": "Nine",
};

export const NATO_PROMPTS = [
  { label: "Last Name", value: "RIVERA" },
  { label: "Last Name", value: "SANTOS" },
  { label: "Last Name", value: "DELGADO" },
  { label: "Confirmation Code", value: "SCB49K" },
  { label: "Promo Code", value: "M7Q2X" },
  { label: "ZIP + Alpha", value: "90210B" },
  { label: "Email Prefix", value: "J.REYES" },
  { label: "Last Name", value: "MENDOZA" },
  { label: "Case ID", value: "D8T3W" },
  { label: "Street Code", value: "OAK14Z" },
];

export const READ_BACK_DRILLS: ReadBackDrillItem[] = [
  {
    id: "rb-1",
    type: "Amount",
    displayValue: "$1,248.50",
    spokenReadBack: "One thousand two hundred forty-eight dollars and fifty cents",
    tip: "Pronounce 'fifty' and 'fifteen' distinctly so the caller never mishears the cents.",
  },
  {
    id: "rb-2",
    type: "Date (Month First)",
    displayValue: "11/08/2026",
    spokenReadBack: "November eighth, twenty twenty-six",
    tip: "In US banking, ALWAYS say the month name first (November 8, not 8 November).",
  },
  {
    id: "rb-3",
    type: "Phone Number",
    displayValue: "(312) 555-0194",
    spokenReadBack: "Area code three-one-two, five-five-five, zero-one-nine-four",
    tip: "Group US phone numbers as 3 - 3 - 4 with small natural pauses.",
  },
  {
    id: "rb-4",
    type: "Email",
    displayValue: "m.alvarez@samplemail.com",
    spokenReadBack:
      "M as in Mike, dot, A-L-V-A-R-E-Z as in Alpha Lima Victor Alpha Romeo Echo Zulu, at samplemail dot com",
    tip: "Spell tricky surnames in NATO after saying the email once clearly.",
  },
  {
    id: "rb-5",
    type: "Amount",
    displayValue: "$35.19",
    spokenReadBack: "Thirty-five dollars and nineteen cents",
    tip: "Stress the '-teen' in nineteen vs '-ty' in ninety clearly.",
  },
  {
    id: "rb-6",
    type: "Date (Month First)",
    displayValue: "04/12/2026",
    spokenReadBack: "April twelfth, twenty twenty-six",
    tip: "Saying 'April twelfth' removes any US (MM/DD) vs PH (DD/MM) confusion.",
  },
];

export const DAY_ONE_QUESTIONS: DayOneQuestion[] = [
  {
    id: "dq-1",
    question: "What are the exact verification items required on every Sample Credit Bank call?",
    whyItMatters:
      "Some accounts require full name + DOB + ZIP, while high-risk requests need a one-time passcode.",
  },
  {
    id: "dq-2",
    question: "What is our maximum allowed hold time before checking back in with the customer?",
    whyItMatters:
      "Many QA rubrics require refreshing the caller every 1 to 2 minutes so they don't think you disconnected.",
  },
  {
    id: "dq-3",
    question: "Which tool or button handles Fee Waivers, and what are my agent authority limits?",
    whyItMatters:
      "Knowing when you can approve a courtesy waiver vs. when to escalate prevents false promises.",
  },
  {
    id: "dq-4",
    question: "Where is the official transfer queue for Fraud, Disputes, Bankruptcy, and SCRA (Military)?",
    whyItMatters:
      "Cold vs. warm transfer rules and exact phone extensions save critical time during live calls.",
  },
  {
    id: "dq-5",
    question: "What is our approved opening and closing spiel word-for-word?",
    whyItMatters:
      "Branding and closing scripts are easy guaranteed QA points once memorized.",
  },
  {
    id: "dq-6",
    question: "What time zone does the payment cutoff time follow (Eastern Time vs. Central Time)?",
    whyItMatters:
      "Helps you give accurate same-day vs. next-day posting expectations.",
  },
  {
    id: "dq-7",
    question: "What should I do if a caller requests a supervisor or escalates mid-call?",
    whyItMatters:
      "Know whether you must try one de-escalation save or transfer right away to a team lead.",
  },
];
