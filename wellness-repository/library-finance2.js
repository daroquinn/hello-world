/* Library, part 21: theme K, spending, debt, credit, records and holistic well-being. Adapted from New Mexico State
   University circulars CR-592 to CR-596 and University of Idaho Extension BUL 1104 and 1111. Paraphrased and credited. */
window.LIB = window.LIB || [];
{
const NMSU = "New Mexico State University Cooperative Extension";
const cr = (no, title, who, year) => ({
  adapted: { title: `${title} (CR-${no})`, by: `${who}, ${NMSU}`, year, where: "pubs.nmsu.edu" },
  sources: [{ cite: `${who} (${year}). ${title} (Circular ${no}). ${NMSU}.`, find: `https://pubs.nmsu.edu/_circulars/CR${no}/index.html` }]
});
const bul = (no, title, year) => ({
  adapted: { title: `${title} (BUL ${no})`, by: "Luke Erickson & Lance Hansen, University of Idaho Extension", year, where: "uidaho.edu/extension" },
  sources: [{ cite: `Erickson, L., & Hansen, L. (${year}). ${title} (BUL ${no}). University of Idaho Extension.`, find: "https://www.uidaho.edu/extension/publications" }]
});
const C592 = cr(592, "Where Does All Your Money Go? Cash Flow and Debt", "Revised by B. Jorgensen & M. Stizza", 2025);
const C593 = cr(593, "Stop Spending Leaks?", "Revised by F. Abdul-Rahman", 2012);
const C594 = cr(594, "Developing a Spending Plan", "Revised by F. Abdul-Rahman", 2012);
const C595 = cr(595, "How Much Credit Can I Afford?", "Revised by F. Abdul-Rahman", 2012);
const C596 = cr(596, "Keeping Records in Order", "Revised by F. Abdul-Rahman", 2012);
const B1104 = bul(1104, "Holistic Financial Well-Being: Overview", 2025);
const B1111 = bul(1111, "Holistic Financial Well-Being: Social Well-Being", 2025);
const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const T = (heads, rows) => `<table class="stack"><thead><tr>${heads.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r =>
  `<tr>${r.map((c, i) => `<td data-l="${heads[i]}">${i ? c : `<b>${c}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const FLAG = t => `<p class="note small"><b>Check this:</b> ${t}</p>`;
const MINE = t => `<p class="note small"><b>My note, not the guide's:</b> ${t}</p>`;
const MC = (id, prompt, options, answer) => ({ id, type: "mc", prompt, options, answer });
const TXT = (id, prompt) => ({ id, type: "textarea", prompt });
const res = (g, o) => ({ theme: "K", cat: "academic", level: 1, ev: "practice", format: "Reading guide", mins: 9, ...g, ...o });
const sheet = (g, o) => res(g, { cat: "worksheet", format: "Worksheet", ...o });
const sim = (...a) => a.map(([name, where]) => ({ name, where }));
const CFPB = sim(["Consumer Financial Protection Bureau", "https://www.consumerfinance.gov"]);
const HELP = sim(["National Foundation for Credit Counseling", "https://www.nfcc.org"], ["Consumer Financial Protection Bureau", "https://www.consumerfinance.gov"]);

window.LIB.push(

/* ---- spending leaks ---- */
res(C593, { id: "k-leaks", title: "Spending leaks: find the triggers and plug them", summary: "Small unplanned spending, what sets it off, and ten ways to slow it.", similar: CFPB,
  sections: [
    { h: "What leaks", body: `<p>Money that brings a moment's pleasure but serves no goal. Common drivers: impatience, impulse, debt, little saving discipline and blurred needs versus wants.</p>`,
      qs: [MC("lk1", "A spending leak is…", ["Any bill", "Spending that doesn't serve your goals"], 1)] },
    { h: "Ten ways", body: `<ol><li>Plan: needs and savings first.</li><li>Know your triggers (a mood, hunger, a friend); avoid shopping in those states; pay with cash or debit.</li><li>Practise saying no, including to obligation buying.</li><li>Get feedback: write down every purchase for a few weeks.</li><li>Set household spending rules; shop from a list.</li><li>Reward yourself, affordably, for sticking with it.</li><li>Keep card purchases low.</li><li>Buy from reliable sellers and keep receipts.</li><li>Cut waste and care for what you own.</li><li>Use your own time and skills in place of paying.</li></ol>`,
      qs: [MC("lk2", "Before an unplanned purchase, ask…", ["Is it on sale?", "Will this help a goal I have set?"], 1), { id: "trig", type: "checks", prompt: "When do I tend to overspend?", options: ["Hungry", "Tired", "Sad or stressed", "Happy or celebrating", "With certain people", "Browsing online or in shops"] }] },
    { h: "Changing a habit", body: `<p>Choose one habit at a time, set a measurable goal and a date, tell someone, and arrange your surroundings to support it. Sharing written goals with weekly updates helps.</p>` +
      FLAG("the circular says it takes 21 days to break a habit. That is a myth. A 2010 study (Lally and colleagues) found a median of about 66 days for a new daily behaviour to become automatic, with a range of roughly 18 to 254."),
      qs: [MC("lk3", "If a new habit isn't automatic after three weeks…", ["I have failed", "That is normal; keep going"], 1)] }
  ], related: ["k-leak-plan", "k-track", "k-habits"] }),

sheet(C593, { id: "k-leak-plan", title: "My plan to reduce spending leaks", summary: "Six-question self-check, then one habit, one plan and a date.", similar: CFPB,
  sections: [
    { h: "Self-check", body: `<p>Tick what you usually do.</p>`, qs: [{ id: "lkc", type: "checks", prompt: "I usually…", options: ["Decide what's needed and how much before shopping", "Use a list", "Buy only what's in the plan", "Compare price and quality", "Use credit only when necessary", "Return faulty goods"], tally: { each: 1, ticked: true, label: "Habits in place", bands: [[6, "Solid. Keep watching."], [0, "Each unticked line is a possible leak."]] } }] },
    { h: "Contract with myself", body: `<p>List habits, then act on one.</p>`, qs: [TXT("lkh", "Habits that most often increase my spending, biggest first:"), TXT("lkw", "The one I most want to change:"), TXT("lkd", "What I will do over the next month:"), { id: "lkby", type: "line", prompt: "I'd like to get there by (date) and will tell:" }] }
  ], related: ["k-leaks", "k-goals"] }),

/* ---- spending plan ---- */
res(C594, { id: "k-plan", title: "Building a spending plan", summary: "Warning signs, typical spending shares, paying yourself first, and the steps of a written plan.", similar: CFPB,
  sections: [
    { h: "Warning signs", body: UL(["Borrowing or using savings for current bills.", "Paying only card minimums, or paying late.", "Borrowing for things you used to buy with cash, or new loans to pay old.", "Not knowing where the money goes."]),
      qs: [MC("pn1", "Which is a warning sign?", ["Paying only the minimum each month", "Saving from each paycheck"], 0)] },
    { h: "Typical shares", body: T(["Category", "Share of take-home"], [["Housing", "31.8–35%"], ["Food", "15.6–20%"], ["Transportation", "17–19%"], ["Clothing", "5–7%"], ["Health", "5–9%"], ["Entertainment", "3–6%"], ["Savings", "2–10%"], ["Other", "7–12%"]]) + `<p>These are survey averages for comparison, not rules. Your own shares must total 100%. Share = amount ÷ take-home × 100.</p>` +
      FLAG("the circular doesn't date these national figures and was last revised in 2012; many households now spend more on housing."),
      qs: [MC("pn2", "$350 of housing on $1,000 take-home is…", ["3.5%", "35%", "65%"], 1)] },
    { h: "The plan", body: `<ol><li>Add regular income (leave out overtime and bonuses).</li><li>List fixed expenses.</li><li>Build an emergency fund of 3–6 months' expenses, paying yourself first: start at 5% and work toward 10%.</li><li>Estimate day-to-day costs, then compare and adjust.</li></ol><p>Involve everyone affected, and revise when life changes.</p>`,
      qs: [MC("pn3", "\"Pay yourself first\" means…", ["Save before paying other things", "Buy a treat first"], 0)] }
  ], related: ["k-plan-sheet", "k-goals", "k-leaks"] }),

sheet(C594, { id: "k-plan-sheet", title: "Monthly spending plan worksheet", summary: "Income minus fixed costs, debt and flexible spending, plus the emergency-fund gap.", mins: 20, similar: CFPB,
  sections: [
    { h: "Balance", body: `<p>Monthly figures. Turn weekly into monthly with × 4.3, and spread yearly bills over 12.</p>`, qs: [{ id: "plan", type: "sum", prompt: "My planned month:", total: "Left over (or short)", groups: [
      { label: "Take-home income", items: ["Wages", "Benefits or support", "Pension or Social Security", "Interest and other"] },
      { label: "Fixed costs and savings", sign: -1, items: ["Rent or mortgage", "Utilities", "Insurance", "Contributions, taxes, licences", "Regular savings and goals", "Emergency fund"] },
      { label: "Debt repayment", sign: -1, items: ["Cards", "Car", "Other loans"] },
      { label: "Flexible spending", sign: -1, items: ["Food", "Household supplies and upkeep", "Clothing and laundry", "Transportation", "Personal and medical", "Recreation and gifts", "Other"] } ] },
      TXT("plan-adj", "If short: which flexible cost can move? If over: where should the surplus go?")] },
    { h: "Emergency fund gap", body: `<p>Target 3–6 months of basic living costs.</p>`, qs: [{ id: "efund", type: "sum", prompt: "Gap:", total: "Still to save", groups: [{ label: "Target", items: ["3 to 6 months of basic costs, as one total"] }, { label: "Already saved", sign: -1, items: ["Emergency savings now"] }] }] }
  ], related: ["k-plan", "k-track", "k-owe"] }),

/* ---- debt and credit ---- */
res(C592, { id: "k-payoff", title: "Paying off debt: snowball, avalanche and staying out", summary: "Attack one debt at a time with a fixed total payment, and keep a cushion so you don't borrow again.", similar: HELP,
  sections: [
    { h: "Two orders", body: T(["Method", "Order", "Trade-off"], [["Snowball", "Smallest balance first", "Quick wins and freed-up payments"], ["Avalanche", "Highest interest rate first", "Usually less interest; progress can feel slower"]]) + `<p>Either way: pay minimums on the rest, send every spare amount to the target, and when it's gone roll that payment to the next. The total you pay each month stays the same.</p>` +
      FLAG("the circular calls the avalanche saving \"slight\". With a large high-rate balance it can be substantial; compare both with your own numbers."),
      qs: [MC("po1", "Snowball targets the…", ["Smallest balance", "Highest rate"], 0), MC("po2", "After one debt is paid off, its payment goes…", ["To spending", "To the next debt"], 1)] },
    { h: "Stay on track", body: UL(["Automate payments; track spending.", "Try cash envelopes for variable costs.", "Save $1,000 for emergencies first, then 3–6 months.", "Planned costs (birthdays, oil changes) aren't emergencies.", "Before borrowing: could I save first? What are the APR and fees? Is this the best use of the money?"]) +
      FLAG("the circular quotes debt totals as of November 2024 and says borrowing usually costs $1.68 per dollar. That figure depends entirely on rate and term; work out your own loan's total."),
      qs: [MC("po3", "Which is an emergency?", ["A holiday gift", "A sudden flat tyre"], 1)] }
  ], related: ["k-owe", "k-credit", "k-debt-rights"] }),

sheet(C592, { id: "k-owe", title: "What I owe, and my debt-to-income ratio", summary: "List every non-mortgage debt, then see what share of take-home pay the payments take.", mins: 20, similar: HELP,
  sections: [
    { h: "Debts", body: `<p>One entry per card, loan or other debt. Leave out the mortgage. APR is the yearly rate.</p>`, qs: [{ id: "debts", type: "log", prompt: "Add a debt:", fields: [{ k: "who", label: "Creditor", type: "text" }, { k: "bal", label: "Balance", type: "number" }, { k: "apr", label: "APR %", type: "number" }, { k: "pay", label: "Monthly payment", type: "number" }, { k: "due", label: "Due day", type: "text" }, { k: "past", label: "Past due", type: "number" }] }] },
    { h: "Ratio", body: `<p>Monthly consumer-debt payments ÷ monthly take-home pay. The guide suggests no more than 15–20%, lower with a large family, high rent or unsure income.</p>`, qs: [{ id: "dsr", type: "sum", prompt: "My ratio:", ratio: { of: 1, to: 0, label: "Debt payments take", bands: [[20, "Red: stop adding credit."], [15, "Yellow: control new credit."], [10, "Green: proceed carefully."], [0, "Below 10%: under the guide's green band."]] }, groups: [{ label: "Take-home pay", items: ["Monthly take-home"] }, { label: "Non-mortgage debt payments", items: ["Cards", "Car", "Student loans", "Other"] }] }] }
  ], related: ["k-payoff", "k-credit-check", "k-plan-sheet"] }),

res(C595, { id: "k-credit", title: "Credit: what it costs and how much is too much", summary: "Good and bad sides of borrowing, total cost, and what to do when payments slip.", similar: HELP,
  sections: [
    { h: "Trade-offs", body: T(["For", "Against"], [["Buy now what you need urgently", "Easy to buy more than you need"], ["Safer than carrying cash; some rewards", "Ties you to one shop; hard habit"], ["Builds a history", "Interest and fees can erase a sale price"]]) +
      FLAG("the circular (2012) says mortgage, home-equity and student-loan interest can be deducted if you itemise. Rules have changed: home-equity interest generally counts only when the loan buys, builds or improves the home, and student-loan interest doesn't require itemising. Ask a tax preparer."),
      qs: [MC("cr1", "A longer repayment term usually means…", ["Higher monthly payment, less interest", "Lower monthly payment, more interest"], 1)] },
    { h: "Cost and history", body: `<p>Compare APRs and fees; a bigger down payment and shorter term cost less, as long as you can still cover living costs. Lenders, insurers, landlords and some employers look at your credit record.</p>`,
      qs: [MC("cr2", "To compare loan offers, look at…", ["APR and total repaid", "Monthly payment only"], 0)] },
    { h: "Getting out of trouble", body: UL(["List every debt and due date.", "Stop using credit; put the cards away.", "Call creditors before you miss a payment; promise only what you can keep.", "Get a credit counsellor, for instance through the National Foundation for Credit Counseling (nfcc.org, 1-800-388-2227). Extension staff can help budget but can't negotiate."]),
      qs: [MC("cr3", "When should you contact a creditor?", ["Before the payment is overdue", "Only after collections call"], 0)] }
  ], related: ["k-credit-check", "k-rto", "k-score"] }),

sheet(C595, { id: "k-credit-check", title: "Credit danger signals check", summary: "Ten warning signs, counted for you.", similar: HELP, mins: 5,
  sections: [{ h: "Check", body: `<p>Tick what is true now. The circular reads one as caution, two as trouble brewing, three or more as serious.</p>`,
    qs: [{ id: "dng", type: "checks", prompt: "True of me:", options: ["I don't save", "I run out before payday", "New card charges exceed my payments", "I need longer than allowed to pay a balance", "I juggle creditors", "I borrow to pay fixed bills", "I use cash advances for daily costs", "Creditors call or write about overdue bills", "I'm not sure how much I owe", "I'm always late paying"], tally: { each: 1, ticked: true, label: "Signals", bands: [[3, "Serious: take action; a credit counsellor can help."], [2, "Trouble brewing."], [1, "Use caution."], [0, "No signals ticked."]] } }] }],
  related: ["k-owe", "k-credit"] }),

sheet(C595, { id: "k-rto", title: "Rent-to-own, credit or cash?", summary: "Compare the total you'd pay each way before signing.", mins: 12, similar: HELP,
  sections: [
    { h: "Example", body: T(["", "Rent-to-own", "Credit", "Cash"], [["Terms", "$22.88 up front, then $11.44 a week × 78", "$33 down, $19.49 × 18", "$319 + tax"], ["Total", "$892.32", "$383.82", "$331.76"], ["Above cash", "$560.56", "about $52", "—"], ["Effective APR", "163%", "21%", "—"]]) +
      `<p>Convert weekly to monthly with × 4.3, not 4, or you hide four weeks a year.</p>` +
      FLAG("the circular prints $52.11 as the extra cost on credit; $383.82 − $331.76 is $52.06. Its table also lists the rent-to-own up-front payment separately without adding it to the $892.32 total, so read your contract to see whether it's extra."),
      qs: [MC("rt1", "Cheapest overall in the example:", ["Rent-to-own", "Credit", "Saving and paying cash"], 2)] },
    { h: "Ask before signing", body: UL(["Total of all payments?", "New or used item?", "Early purchase price? Balloon payment?", "What happens if it breaks, or you miss a payment?", "Is extra insurance required?"]),
      qs: [TXT("rt-q", "My purchase: do I need it, and could I wait and save?")] },
    { h: "My numbers", body: `<p>Enter total payments under each option.</p>`, qs: [{ id: "rtc", type: "sum", prompt: "Extra cost of paying over time:", total: "Above the cash price", groups: [{ label: "Paid over time", items: ["Down payment or fees", "All instalments added up"] }, { label: "Cash price with tax", sign: -1, items: ["Cash price"] }] }] }
  ], related: ["k-predatory", "k-credit"] }),

sheet(C595, { id: "k-paycal", title: "Income and bill calendar", summary: "Record when money comes in and goes out so nothing surprises you.", similar: CFPB, mins: 8,
  sections: [{ h: "Dates", body: `<p>Add expected pay, bills and irregular items such as insurance or tuition. A phone calendar reminder a few days ahead works well.</p>`,
    qs: [{ id: "cal", type: "log", prompt: "Add a date:", fields: [{ k: "d", label: "Date", type: "date" }, { k: "item", label: "Item", type: "text" }, { k: "kind", label: "In or out", type: "choice", options: ["Income", "Payment", "Other"] }, { k: "amt", label: "Amount", type: "number" }] }] }],
  related: ["k-owe", "k-plan-sheet"] }),

/* ---- records ---- */
res(C596, { id: "k-keep", cat: "reference", format: "Reference sheet", title: "Where records live and how long to keep them", summary: "Daily, active and long-term storage, tax retention periods and backups.", similar: sim(["IRS, how long should I keep records", "https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records"]),
  sections: [
    { h: "Where", body: T(["Store", "What"], [["Wallet", "ID, licence, health cards, cards in regular use"], ["Short-term envelope", "Receipts until you know the item works"], ["Active files", "Unpaid bills, warranties, insurance, this year's tax papers"], ["Long-term", "Older tax and employment records, policies, wills"], ["Safe or safe deposit box", "Birth and marriage certificates, titles, deeds"]]) + `<p>Back up important documents securely; shred what you throw out.</p>` +
      FLAG("the circular lists Social Security cards, wills and policies under \"dead storage\" and names backup services, some of which no longer serve households. Keep anything you might need in a hurry easy to reach."),
      qs: [MC("kp1", "Where should a birth certificate go?", ["Wallet", "Safe or safe deposit box", "Kitchen shoe box"], 1)] },
    { h: "How long", body: T(["Records", "Keep"], [["Tax returns and support", "At least 3 years; 6 if over 25% of income went unreported; indefinitely if none filed or fraudulent"], ["Home purchase and improvements", "While you own it, plus at least 3 years"], ["Investment year-end statements", "While you own the asset"], ["Bank and card statements", "1 year unless tied to taxes or major purchases"]]) +
      FLAG("the circular says the IRS has no limit for \"failure to pay\"; the IRS's unlimited cases are failure to file and fraud. It also mentions Form 2119, which is obsolete."),
      qs: [MC("kp2", "Ordinary tax records: keep at least…", ["1 year", "3 years", "They can be tossed after filing"], 1)] }
  ], related: ["k-records", "k-filing", "k-inventory"] }),

sheet(C596, { id: "k-inventory", title: "Important-papers map and home inventory", summary: "So you, or someone helping you, can find things in an emergency.", mins: 20, similar: sim(["Ready.gov, financial preparedness", "https://www.ready.gov"]),
  sections: [
    { h: "Can I find it?", body: `<p>Tick what you could produce today.</p>`, qs: [{ id: "find", type: "checks", prompt: "I can locate…", options: ["Last year's tax return", "Social Security card", "Papers supporting that return", "Card account numbers and phone numbers", "Emergency instructions someone else could follow", "Insurance policies", "Appliance warranties", "A list or photos of belongings"] }] },
    { h: "Where things are", body: `<p>Record locations only. Don't type account numbers, passwords or Social Security numbers here.</p>`, qs: [{ id: "docs", type: "log", prompt: "Add a document:", fields: [{ k: "what", label: "Document", type: "text" }, { k: "where", label: "Where it is", type: "text" }] }] },
    { h: "Inventory, one room at a time", body: `<p>Photos or video help; keep a copy away from home.</p>`, qs: [{ id: "inv", type: "log", prompt: "Add an item:", fields: [{ k: "room", label: "Room", type: "text" }, { k: "item", label: "Item", type: "text" }, { k: "val", label: "Approximate value", type: "number" }, { k: "proof", label: "Receipt or photo?", type: "choice", options: ["Receipt", "Photo", "Both", "Neither yet"] }] }] }
  ], related: ["k-keep", "k-filing"] }),

/* ---- holistic well-being ---- */
res(B1104, { id: "k-holistic", title: "Money as one part of well-being", summary: "Eight linked dimensions, and how each one pushes on the others.", similar: CFPB,
  sections: [
    { h: "The idea", body: `<p>The arithmetic of money is simple, but people aren't. Financial, emotional, environmental, intellectual, physical, occupational, spiritual and social well-being affect each other, and each rests on repeated habits rather than one-off fixes.</p>` + `<p class="small muted">The model is a framing device drawn from the authors' sources, not a tested measure.</p>`,
      qs: [MC("ho1", "Well-being comes mostly from…", ["A single big fix", "Consistent habits"], 1), { id: "ho2", type: "grid", prompt: "Which dimension is at work?", rows: ["Late fees because bills are lost in piles", "Shopping to feel better", "Keeping up with friends' spending", "A job change that raises pay"], cols: ["Environmental", "Emotional", "Social", "Occupational"], answers: [0, 1, 2, 3] }] },
    { h: "My balance", body: `<p>Rate each, 0 (struggling) to 10 (steady).</p>`, qs: ["Financial", "Emotional", "Environmental", "Intellectual", "Physical", "Occupational", "Spiritual", "Social"].map((d, i) => ({ id: "w" + i, type: "scale", prompt: d, min: 0, max: 10, lo: "Struggling", hi: "Steady" })).concat([TXT("w-next", "One small habit in my lowest area that would also help my finances:")]) }
  ], related: ["k-social", "k-goals"] }),

sheet(B1111, { id: "k-social", title: "Money and relationships: talk, give, set boundaries", summary: "How social life and finances shape each other, with a script for saying no kindly.", similar: CFPB,
  sections: [
    { h: "Links", body: `<p>Money strain can wear on relationships; supportive ties can encourage good habits and help in hard times. Peer pressure and lifestyle creep work the other way.</p>`,
      qs: [MC("so1", "A healthy financial boundary…", ["Ends the relationship", "Is stated clearly and kindly"], 1)] },
    { h: "Five practices", body: UL(["Talk openly about goals and limits.", "Give within your means.", "Keep company that supports good habits.", "Say no to requests that would destabilise you.", "Join community money education."]),
      qs: [{ id: "so2", type: "checks", prompt: "Which would help me now?", options: ["A money conversation", "A giving limit", "A supportive person to check in with", "A boundary", "A class or group"] }] },
    { h: "Rehearse", body: `<p>For example: "I care about you, and I can't lend money. I can help you look for other options."</p>` + MINE("the sample sentence is my own. With anyone who pressures you for money urgently, especially a caller or online contact, stop and check with someone you trust."),
      qs: [TXT("so3", "A request I find hard to refuse, and what I'll say:"), TXT("so4", "Who I can talk money over with, and when:")] }
  ], related: ["k-holistic", "k-fraud"] })
);
}
