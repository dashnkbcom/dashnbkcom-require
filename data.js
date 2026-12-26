// Edit user profile, accounts, credentials, support email, and transactions here.
const APP_DATA = {
  auth: {
    loginId: "Lorretamatthew83",
    password: "Lorreta83!",
    pin: "8855",
    maxPinAttempts: 3
  },
  // Hidden inbox destination (not shown in the UI). Replace with your email address.
  supportEmail: "reedwilliams61@gmail.com",
  user: {
    shortName: "Matthew H.",
    fullName: "MATTHEW LORRETA HABART",
    email: "lorretaayoola@gmail.com",
    username: "Lorretamatthew83",
    address: "5209 pershing ave PARMA ohio 44134",
    phone: "(440)-429-7149",
    status: "Active",
    cardExpires: "28/12/28",
    cardLast4: "8324"
  },
  // Savings is FIRST ($657,770.09), Checking is SECOND ($13,276,034.98)
  accounts: [
    { id: "savings", type: "SAVINGS", name: "High Yield Savings", balance: "$657,770.09", last4: "4321", primary: true },
    { id: "checking", type: "CHECKING", name: "Everyday Checking", balance: "$13,276,034.98", last4: "8901", primary: false }
  ],
  banks: [
    "Chase",
    "Bank of America",
    "Wells Fargo",
    "Citibank",
    "U.S. Bank",
    "PNC Bank",
    "Capital One",
    "Fidelity Investments",
    "TD Bank",
    "Apple Pay",
    "Truist",
    "Goldman Sachs",
    "Morgan Stanley",
    "Venmo",
    "Charles Schwab",
    "HSBC",
    "BMO Harris",
    "Cashapp",
    "Fifth Third Bank",
    "Ally Bank",
    "Discover Bank",
    "Paypal",
    "Synchrony Bank",
    "Citizens Bank",
    "KeyBank",
    "Regions Bank",
    "Huntington Bank",
    "M&T Bank",
    "First Republic",
    "Santander Bank",
    "Navy Federal",
    "USAA",
    "American Express",
    "SoFi",
    "Chime",
    "Vystar Credit Union"
],
  transactions: [
    {
        "acct": "8901",
        "date": "Dec 15, 2025",
        "time": "09:19 AM",
        "ref": "TXN-884113",
        "party": "Pacific Crest Logistics",
        "desc": "Fedwire \u2014 Q4 Contract Settlement",
        "amount": "+$310,000.00",
        "val": 310000.0,
        "status": "Credit",
        "dir": "in",
        "ledger": "Checking"
    },
    {
        "acct": "4321",
        "date": "Dec 05, 2025",
        "time": "05:32 AM",
        "ref": "TXN-884112",
        "party": "Northstar Equity Partners",
        "desc": "ACH Credit \u2014 Quarterly Dividend Distribution",
        "amount": "+$180,000.00",
        "val": 180000.0,
        "status": "Credit",
        "dir": "in",
        "ledger": "Savings"
    },
    {
        "acct": "4321",
        "date": "Dec 01, 2025",
        "time": "12:32 AM",
        "ref": "TXN-884111",
        "party": "Bloomberg Finance LP",
        "desc": "Corporate Card \u2014 Terminal Data Subscription",
        "amount": "-$2,999.98",
        "val": -2999.98,
        "status": "Debit",
        "dir": "out",
        "ledger": "Checking"
    },
    {
        "acct": "4321",
        "date": "Nov 28, 2025",
        "time": "14:30 PM",
        "ref": "TXN-884110",
        "party": "CloudScale Infrastructure",
        "desc": "ACH Debit \u2014 Annual Enterprise Hosting",
        "amount": "-$64,265.00",
        "val": -64265.0,
        "status": "Debit",
        "dir": "out",
        "ledger": "Checking"
    },
    {
        "acct": "8901",
        "date": "Nov 20, 2025",
        "time": "18:01 PM",
        "ref": "TXN-884109",
        "party": "Summit Ridge Acquisitions",
        "desc": "Fedwire \u2014 Asset Purchase Settlement",
        "amount": "+$9,500,000.00",
        "val": 9500000.0,
        "status": "Credit",
        "dir": "in",
        "ledger": "Checking"
    },
    {
        "acct": "4321",
        "date": "Nov 12, 2025",
        "time": "21:55 PM",
        "ref": "TXN-884108",
        "party": "Meridian Holdings LLC",
        "desc": "Fedwire \u2014 Advisory Milestone Payment",
        "amount": "+$325,930.00",
        "val": 325930.0,
        "status": "Credit",
        "dir": "in",
        "ledger": "Savings"
    },
    {
        "acct": "8901",
        "date": "Nov 08, 2025",
        "time": "07:48 AM",
        "ref": "TXN-884107",
        "party": "Deloitte Tax & Advisory",
        "desc": "ACH Debit \u2014 Audit & Financial Consulting",
        "amount": "-$18,450.02",
        "val": -18450.02,
        "status": "Debit",
        "dir": "out",
        "ledger": "Checking"
    },
    {
        "acct": "4321",
        "date": "Nov 02, 2025",
        "time": "05:32 AM",
        "ref": "TXN-884106",
        "party": "Blackstone Commercial Prop.",
        "desc": "Fedwire \u2014 Commercial Lease & Acquisition",
        "amount": "-$500,000.02",
        "val": -500000.02,
        "status": "Debit",
        "dir": "out",
        "ledger": "Checking"
    },
    {
        "acct": "4321",
        "date": "Oct 25, 2025",
        "time": "12:41 PM",
        "ref": "TXN-884105",
        "party": "Vanguard Institutional Client",
        "desc": "Fedwire \u2014 Escrow Refund / Reversal",
        "amount": "-$150,000.00",
        "val": -150000.0,
        "status": "Debit",
        "dir": "out",
        "ledger": "Checking"
    },
    {
        "acct": "4321",
        "date": "Oct 18, 2025",
        "time": "14:12 PM",
        "ref": "TXN-884104",
        "party": "Vanguard Institutional Client",
        "desc": "Fedwire \u2014 Escrow Retainer Deposit",
        "amount": "+$150,000.00",
        "val": 150000.0,
        "status": "Credit",
        "dir": "in",
        "ledger": "Savings"
    },
    {
        "acct": "8901",
        "date": "Oct 12, 2025",
        "time": "16:56 PM",
        "ref": "TXN-884103",
        "party": "Horizon Global Ventures",
        "desc": "Fedwire \u2014 Series B Capital Wire",
        "amount": "+$4,250,000.00",
        "val": 4250000.0,
        "status": "Credit",
        "dir": "in",
        "ledger": "Checking"
    },
    {
        "acct": "8901",
        "date": "Oct 05, 2025",
        "time": "08:25 AM",
        "ref": "TXN-884102",
        "party": "Sterling Legal LLP",
        "desc": "ACH Debit \u2014 Retainer & Compliance Fee",
        "amount": "-$48,250.00",
        "val": -48250.0,
        "status": "Debit",
        "dir": "out",
        "ledger": "Checking"
    },
    {
        "acct": "4321",
        "date": "Oct 01, 2025",
        "time": "00:12 AM",
        "ref": "TXN-884101",
        "party": "Apex Capital Treasury",
        "desc": "ACH Credit \u2014 Interest & Yield Settlement",
        "amount": "+$1,840.09",
        "val": 1840.09,
        "status": "Credit",
        "dir": "in",
        "ledger": "Savings"
    }
]
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning,";
  if (h < 18) return "Good afternoon,";
  return "Good evening,";
}

function requireAuth() {
  if (sessionStorage.getItem("nbkc_auth") !== "1" && !window.name.includes("nbkc_auth=1")) {
    window.location.href = "login.html";
  }
}

function signOut() {
  sessionStorage.removeItem("nbkc_auth");
  window.name = "";
  window.location.href = "login.html";
}

function txRowHTML(tx, idx) {
  const arrow = tx.dir === "in" ? "&#8601;" : "&#8599;";
  return `
    <div class="tx-row tx-clickable" data-tx-idx="${idx}" role="button" tabindex="0" aria-label="View receipt for ${tx.ref}">
      <div class="tx-left">
        <div class="tx-ico ${tx.dir}">${arrow}</div>
        <div>
          <div class="tx-title">${tx.party} <span class="tx-ref">(${tx.ref})</span></div>
          <div class="tx-meta">${tx.desc}</div>
          <div class="tx-meta">&bull;&bull;&bull;&bull;${tx.acct} &bull; ${tx.date} &bull; ${tx.time} &bull; ${tx.ledger}</div>
        </div>
      </div>
      <div class="tx-right">
        <div class="tx-amt ${tx.dir}">${tx.amount}</div>
        <span class="badge ${tx.status}">${tx.status}</span>
      </div>
    </div>`;
}

function ensureReceiptModal() {
  if (document.getElementById("receiptOverlay")) return;
  const el = document.createElement("div");
  el.className = "overlay";
  el.id = "receiptOverlay";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <div class="receipt-modal" role="dialog" aria-modal="true" aria-labelledby="rcptTitle">
      <div class="receipt-top">
        <div>
          <div class="receipt-brand">nbkc bank</div>
          <div class="receipt-sub" id="rcptTitle">Official Transaction Receipt</div>
        </div>
        <button type="button" class="receipt-x" id="rcptCloseX" aria-label="Close receipt">&times;</button>
      </div>
      <div class="receipt-amt-box">
        <div class="receipt-amt" id="rcptAmt">+$0.00</div>
        <span class="badge" id="rcptBadge">Credit</span>
      </div>
      <div class="receipt-rows" id="rcptRows"></div>
      <button type="button" class="btn btn-primary" id="rcptCloseBtn" style="margin-top:16px;">Close Receipt</button>
    </div>`;
  document.body.appendChild(el);

  const close = () => {
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  };
  document.getElementById("rcptCloseX").addEventListener("click", close);
  document.getElementById("rcptCloseBtn").addEventListener("click", close);
  el.addEventListener("click", (e) => {
    if (e.target === el) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el.classList.contains("open")) close();
  });
}

function openTransactionReceipt(tx) {
  ensureReceiptModal();
  const amtEl = document.getElementById("rcptAmt");
  amtEl.textContent = tx.amount;
  amtEl.className = "receipt-amt " + tx.dir;

  const badgeEl = document.getElementById("rcptBadge");
  badgeEl.textContent = tx.status;
  badgeEl.className = "badge " + tx.status;

  const rows = [
    ["Reference ID", tx.ref],
    ["Account", `${tx.ledger} Account (••••${tx.acct})`],
    ["Recipient / Counterparty", tx.party],
    ["Method & Description", tx.desc],
    ["Date", tx.date],
    ["Time", tx.time],
    ["Entry Type", tx.status],
    ["Settlement Status", "Completed"]
  ];
  document.getElementById("rcptRows").innerHTML = rows.map(([k, v]) => `
    <div class="receipt-row">
      <span>${k}</span>
      <strong>${v}</strong>
    </div>
  `).join("");

  const overlay = document.getElementById("receiptOverlay");
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
}

function bindTransactionReceipts(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const handler = (e) => {
    const row = e.target.closest("[data-tx-idx]");
    if (!row) return;
    const tx = list[Number(row.dataset.txIdx)];
    if (tx) openTransactionReceipt(tx);
  };
  container.addEventListener("click", handler);
  container.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handler(e);
    }
  });
}
