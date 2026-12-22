/* Library, part 18: theme K, personal finance. Adapted from New Mexico State University Cooperative Extension
   guides G-200, G-205, G-216, G-219, G-228, G-229, G-230, G-235, G-252 and G-260. Paraphrased and credited. */
window.LIB = window.LIB || [];
{
const NMSU = "New Mexico State University Cooperative Extension";
const guide = (no, title, who, year) => ({
  adapted: { title: `${title} (Guide ${no})`, by: `${who}, ${NMSU}`, year, where: "pubs.nmsu.edu" },
  sources: [{ cite: `${who} (${year}). ${title} (Guide ${no}). ${NMSU}.`, find: `https://pubs.nmsu.edu/_g/${no.replace("-", "")}/` }]
});
const G200 = guide("G-200", "Identity Theft: Awareness Strategies to Protect Yourself", "D. Christensen & B. Jorgensen", 2025);
const G205 = guide("G-205", "Don't Be Robbed by Fraud", "Revised by B. Jorgensen", 2018);
const G216 = guide("G-216", "Credit Reports and Credit Scores", "B. Jorgensen & M. Stizza", 2025);
const G219 = guide("G-219", "How Do You Rate as a Money Manager?", "Revised by B. Jorgensen", 2018);
const G228 = guide("G-228", "What Records Should You Keep?", "B. Jorgensen & L. Rodriguez", 2018);
const G229 = guide("G-229", "Organize a Home Filing System", "Revised by B. Jorgensen", 2018);
const G230 = guide("G-230", "How to Calculate Your Net Worth", "Revised by B. Jorgensen", 2018);
const G235 = guide("G-235", "Fair Debt Collection Practices Act", "Revised by B. Jorgensen", 2018);
const G252 = guide("G-252", "Some Common Mistakes in Money Management", "Revised by B. Jorgensen", 2018);
const G260 = guide("G-260", "Small-Dollar Predatory Lending and Bad Loans", "F. Abdul-Rahman", 2012);
const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const T = (heads, rows) => `<table class="stack"><thead><tr>${heads.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r =>
  `<tr>${r.map((c, i) => `<td data-l="${heads[i]}">${i ? c : `<b>${c}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const FLAG = t => `<p class="note small"><b>Check this:</b> ${t}</p>`;
const MINE = t => `<p class="note small"><b>My note, not the guide's:</b> ${t}</p>`;
const MC = (id, prompt, options, answer) => ({ id, type: "mc", prompt, options, answer });
const res = (g, o) => ({ theme: "K", cat: "academic", level: 1, ev: "practice", format: "Reading guide", mins: 10, ...g, ...o });
const sheet = (g, o) => res(g, { cat: "worksheet", format: "Worksheet", ...o });
const sim = (...a) => a.map(([name, where]) => ({ name, where }));
const CFPB = ["Consumer Financial Protection Bureau", "consumerfinance.gov"], FTC = ["Federal Trade Commission consumer advice", "consumer.ftc.gov"];

window.LIB.push(

/* ---- spending, saving, planning ---- */
sheet(G219, { id: "k-rate", title: "How do you rate as a money manager?", summary: "Ten yes-or-no habits, scored: 10 points for each one that isn't you.",
  similar: sim(["CFPB Financial Well-Being Scale", "consumerfinance.gov/consumer-tools/financial-well-being"]),
  sections: [{ h: "Tick what's true of you", body: `<p>Some buying habits quietly wreck a budget. Tick each statement that describes you; each one you leave unticked scores 10.</p>`,
    qs: [{ id: "rate", type: "checks", prompt: "Ten habits", options: [
      "I often pay more than I need to because I buy from habit without comparing prices",
      "I buy on a whim without first asking whether I need the thing",
      "I save only what's left over instead of paying myself first",
      "I spend to keep up with other people, whether or not it fits my life",
      "I buy things to feel better when I'm down or angry",
      "I find it hard to resist buying on credit",
      "I assume the most expensive option is the best one",
      "I buy right away for fear of missing out",
      "I put off making a budget",
      "I put off building an emergency fund"],
      tally: { each: 10, label: "Score", bands: [[90, "Excellent money manager."], [80, "Above average: everyone has a few weak spots."], [70, "Room to improve."], [0, "Worth looking closely at your spending habits soon."]] } },
      { id: "rate-one", type: "textarea", prompt: "Which one habit would be most worth changing, and what would you do instead?" }] }],
  related: ["k-habits", "k-track", "k-mistakes"] }),

res(G219, { id: "k-habits", title: "Where the money goes: income, needs and wants", summary: "Track spending, tell gross, take-home and discretionary income apart, and trim without giving everything up.",
  similar: sim(CFPB, ["The 4 Laws of Financial Prosperity (Harris & Coonradt, 2009)", "library or bookseller"]),
  sections: [
    { h: "Three kinds of income", body: T(["Term", "What it is"], [["Gross income", "Everything you earn, before taxes"], ["Disposable income", "Take-home pay after taxes and deductions; covers needs and wants"], ["Discretionary income", "What's left after basic needs, to spend or save as you choose"]]),
      qs: [MC("hb1", "Rent, groceries and utilities are paid; what's left is…", ["Gross income", "Disposable income", "Discretionary income"], 2)] },
    { h: "Track first", body: `<p>You can't steer spending you can't see. Write down every purchase for a month (notebook, spreadsheet or app), then look for leaks: small expenses that crowd out bills and savings. A plan should <b>direct</b> spending, not just restrict it.</p>` +
      UL(["Set goals.", "Work out what you have to spend.", "Identify your living costs.", "Keep track of expenses.", "Plan how to get what you most want."]),
      qs: [MC("hb2", "The guide suggests you start by…", ["Cancelling every non-essential", "Tracking what you actually spend", "Opening a new credit card"], 1)] },
    { h: "Needs, wants and trimming", body: `<p>Needs keep you alive and functioning (groceries, gas, utilities, rent); wants are extras (newest phone, name brands, eating out). Even needs can be trimmed: store-brand soap, shorter showers, less heating or cooling, lights off.</p><p>Use credit for things that are necessary or really matter, keep track of what you charge, pay more than the minimum, and don't judge a purchase by the monthly payment instead of the total cost.</p>`,
      qs: [{ id: "hb3", type: "textarea", prompt: "Name one need you could get more cheaply this month, and one want you're happy to keep." }] }
  ], related: ["k-track", "k-rate", "k-goals"] }),

sheet(G219, { id: "k-track", title: "Spending tracker: one month, every purchase", summary: "Log what you spend and mark each as need or want, then look for leaks.",
  similar: sim(["CFPB spending tracker", "consumerfinance.gov/consumer-tools/budgeting"]),
  sections: [{ h: "Log it", body: `<p>Track for a month without changing how you usually spend, so the picture is honest. Entries stay in your private journal here.</p>`,
    qs: [{ id: "spend-log", type: "log", prompt: "Add each purchase", fields: [{ k: "d", label: "Date", type: "date" }, { k: "what", label: "What" }, { k: "amt", label: "Amount ($)", type: "number" }, { k: "nw", label: "Need or want", type: "choice", options: ["Need", "Want"] }] },
      { id: "leaks", type: "textarea", prompt: "After a few weeks: what surprised you? Where are the leaks?" }] }],
  related: ["k-habits", "k-goals"] }),

sheet(G260, { id: "k-goals", title: "Saving targets and the emergency fund", summary: "Turn a goal into a monthly amount, and build a cushion so you don't have to borrow at high cost.",
  similar: sim(["Managing Your Money circulars 591-596 (NMSU)", "pubs.nmsu.edu"], ["America Saves", "americasaves.org"]),
  sections: [
    { h: "The arithmetic", body: `<p>Goal ÷ months until you need it = what to set aside each month. The guide's example: a $400 trip in 10 months is $40 a month.</p><p>Aim for an <b>emergency fund of at least three months</b> of basic living costs (housing, food, utilities, insurance, routine upkeep), kept separate from retirement savings. Unexpected events such as a hospital stay, accident or job loss are a common source of money trouble.</p>` +
      MINE("three months is a long-range target. If it feels out of reach, a first milestone of a few hundred dollars already covers many small emergencies."),
      qs: [MC("gl1", "Saving $600 in 12 months takes…", ["$40 a month", "$50 a month", "$60 a month"], 1)] },
    { h: "Your targets", body: `<p>Goals don't all have to be about money, but most need some.</p>`,
      qs: [{ id: "targets", type: "log", prompt: "Add a target", fields: [{ k: "g", label: "Goal" }, { k: "cost", label: "Cost ($)", type: "number" }, { k: "by", label: "Needed by", type: "date" }, { k: "mo", label: "Per month ($)", type: "number" }] },
        { id: "cushion", type: "sum", prompt: "One month of basic living costs, times three", total: "One month of basics", groups: [{ label: "Monthly basics", items: ["Rent or mortgage", "Food", "Electricity, water, gas", "Insurance", "Transportation", "Routine upkeep"] }] },
        { id: "cushion-x3", type: "number", prompt: "Three-month target (your total × 3)", unit: "dollars", max: 1000000 }] }
  ], related: ["k-alternatives", "k-habits"] }),

res(G252, { id: "k-mistakes", title: "Common money mistakes and how to avoid them", summary: "Not tracking, no priorities, too much trust, lending to family, late retirement saving, interest and impulse.",
  similar: sim(["FTC: co-signing a loan", "consumer.ftc.gov"], ["Investor.gov compound interest calculator", "investor.gov"]),
  sections: [
    { h: "Tracking and priorities", body: UL(["<b>Not knowing where it goes:</b> you can only save what's left after spending less than you earn.", "<b>No priorities:</b> money drifts to things that don't matter. The guide separates your <i>standard</i> of living (what you can reasonably hope for) from your <i>level</i> of living (how you live now).", "<b>No emergency fund:</b> surprises will happen."]),
      qs: [MC("mk1", "In the guide's terms, how you actually live day to day is your…", ["Standard of living", "Level of living"], 1)] },
    { h: "Trust and pressure", body: `<p>Sellers are practised at saying what you want to hear. Gather facts first, and treat pressure to decide fast as a warning sign. It's fine to say, "I need to study this before I decide. I'll get back to you."</p>`,
      qs: [MC("mk2", "Someone insists an offer ends today. The guide would treat that as…", ["A reason to act quickly", "A sign something may be wrong", "Normal and harmless"], 1)] },
    { h: "Lending to family and friends", body: `<p>If you can't afford to give it as a gift, don't lend it: family loans are hard to collect and strain relationships. If you co-sign, be ready to repay the whole loan, which is why the lender asked for a co-signer.</p>`,
      qs: [MC("mk3", "Co-signing means…", ["You vouch for their character only", "You may have to pay off the loan", "You owe nothing if they default"], 1)] },
    { h: "Retirement and interest", body: `<p>Start your own retirement saving (such as a Roth IRA) instead of counting only on a job or the government; use a 401(k) or 403(b), especially if your employer matches. Paying interest works against you; earning it (with the investment risk weighed) compounds in your favour.</p>` +
      FLAG("the guide says that by 2034 Social Security will no longer have enough to pay scheduled benefits. The projection is that trust fund reserves run out, after which ongoing payroll taxes would still pay most (roughly three quarters or more) of scheduled benefits, not nothing; the year is revised annually (the 2026 report has the retirement fund's reserves running out in late 2032, with about 78% of benefits still payable). Its line that no one should retire without being a millionaire is opinion, not a benchmark."),
      qs: [MC("mk4", "An employer match on a 401(k) is a reason to…", ["Contribute, at least enough to get the match", "Skip the plan", "Borrow from it"], 0)] },
    { h: "Impulse and comparison", body: `<p>Impulse buying skips the thinking; <b>rationalizing</b> supplies flattering but false reasons afterwards. Wanting the phone, car, meals out or travel that others show off ("keeping up with the Joneses") ignores that your circumstances and goals differ.</p>`,
      qs: [{ id: "mk5", type: "textarea", prompt: "Which of these mistakes feels most familiar, and what would interrupt it next time?" }] }
  ], related: ["k-rate", "k-goals", "k-predatory"] }),

/* ---- net worth ---- */
res(G230, { id: "k-networth", title: "Net worth: what you own minus what you owe", summary: "What a net worth statement shows, how to value things honestly, and questions to ask of the result.",
  similar: sim(["Investor.gov net worth calculator", "investor.gov"]),
  sections: [
    { h: "The idea", body: `<p><b>Assets</b> (what you own that has value) minus <b>liabilities</b> (what you owe) is your net worth. It can be negative, which is common early on. Doing it once a year shows whether you're getting ahead. Example: $210,000 owned minus $124,000 owed is $86,000.</p>`,
      qs: [MC("nw1", "You own $12,000 and owe $15,000. Net worth is…", ["$3,000", "−$3,000", "$27,000"], 1)] },
    { h: "Valuing things", body: UL(["Use what you could sell it for today, not what you paid.", "Life insurance counts at its <b>cash value</b>, not face value; annuities at surrender value.", "Retirement plans: what you could take if you left the job today.", "List only personal items with real resale value; used furniture and clothes are worth little.", "Don't subtract a loan from the asset; list the loan under liabilities."]) +
      MINE("retirement money taken out early usually costs tax and penalties, so its spendable value is lower than the statement shows."),
      qs: [MC("nw2", "A sofa bought for $900 should be listed at…", ["$900", "What it would sell for used", "Its replacement cost"], 1)] },
    { h: "Reading the result", body: UL(["Are you buying things that hold value, or that lose it?", "Is your debt load heavy?", "How much could become cash quickly in an emergency?", "Do you have income-earning assets?", "Do your assets fit your goals and timeline?"]) +
      `<p>If it's negative: pay debts down faster than the minimum, trim spending, raise income where you can, and save for retirement.</p>` +
      FLAG("the guide says renting only spends money without building wealth. Owning can build wealth, but carries interest, taxes, upkeep and risk; renting and investing the difference can come out ahead depending on the place and time."),
      qs: [{ id: "nw3", type: "textarea", prompt: "What would you like your net worth to make possible, and by when?" }] }
  ], related: ["k-networth-sheet", "k-goals"] }),

sheet(G230, { id: "k-networth-sheet", title: "Net worth statement worksheet", summary: "Fill in assets and liabilities; totals and net worth are worked out for you.",
  similar: sim(["Investor.gov net worth calculator", "investor.gov"]),
  sections: [{ h: "Your statement", body: `<p>Current values, rounded is fine. Skip anything you don't have. Figures stay in your private journal here; leave out account numbers. Redo it yearly (January suits many people).</p>`,
    qs: [{ id: "as-of", type: "line", prompt: "Date of this statement" }, { id: "nws", type: "sum", prompt: "Assets and liabilities", total: "Net worth (assets minus liabilities)", groups: [
      { label: "Cash and savings", items: ["Cash and checking", "Savings", "Certificates of deposit", "U.S. savings bonds", "Money market", "Other"] },
      { label: "Investments", items: ["Stocks", "Bonds", "Mutual funds", "Government securities", "Employee stock options", "Life insurance cash value", "Annuity surrender value", "Income-producing real estate"] },
      { label: "Retirement", items: ["Pension or profit-sharing", "IRAs / Keogh", "401(k) and similar", "Other"] },
      { label: "Non-income assets", items: ["Home (market value)", "Other real estate", "Furniture and equipment", "Vehicles", "Recreational vehicle or boat", "Collectibles", "Jewelry", "Other"] },
      { label: "Liabilities (owed)", sign: -1, items: ["Home mortgage", "Other mortgages", "Installment debts", "Credit and charge cards", "Other loans", "Taxes not withheld", "Past-due rent or interest", "Borrowed on life insurance", "Other"] }] },
      { id: "nw-note", type: "textarea", prompt: "Compared with last time (or compared with what you expected)?" }] }],
  related: ["k-networth"] }),

/* ---- credit ---- */
res(G216, { id: "k-credit-report", title: "Your credit report: getting it, fixing it, guarding it", summary: "Free reports, disputing errors, who can look, how long bad marks stay, fraud alerts and freezes.",
  similar: sim(["AnnualCreditReport.com", "https://www.annualcreditreport.com"], ["CFPB: dispute an error on your credit report", "https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/"]),
  sections: [
    { h: "Get it free", body: `<p>A credit report is a bureau's record of your borrowing and bill paying. Order it from <b>AnnualCreditReport.com</b>, 1-877-322-8228, or the mail-in form. It doesn't include a score. Checking your own report is a <b>soft inquiry</b> and doesn't hurt you; a lender's <b>hard inquiry</b> can.</p>` +
      FLAG("the guide says one free report per bureau every 12 months, and suggests spacing them (2/2, 6/6, 10/10). The three bureaus now offer free <b>weekly</b> reports permanently at AnnualCreditReport.com, so you can check whenever you like. Its list of report contents (marital status, income, arrests) is broader than what today's reports usually show."),
      qs: [MC("cr1", "Pulling your own report…", ["Lowers your score", "Is a soft inquiry with no effect", "Requires a paid card"], 1)] },
    { h: "Errors and disputes", body: `<p>Look for accounts you never opened and balances shown unpaid that you paid. Dispute mistakes with the bureau that shows them; an unfamiliar account may mean identity theft. If the item stands, you can add a short statement that goes out with future reports. No one can legally remove information that's accurate and current, so ads promising that are scams.</p>` +
      MINE("also send the dispute to the company that reported the item, in writing, with copies (not originals) of your proof."),
      qs: [MC("cr2", "An ad promises to erase accurate late payments in days. It is…", ["A normal credit service", "Very likely a scam", "Required by the FCRA"], 1)] },
    { h: "How long, and who", body: T(["Item", "Typical time on report"], [["Chapter 7 bankruptcy", "10 years"], ["Chapter 13 bankruptcy", "7 years"], ["Collections, charge-offs, other adverse items", "7 years"]]) +
      `<p>Access needs a legitimate purpose: credit, collection, insurance, renting, employment, or a court order. A business that turns you down because of your report must say so and name the bureau.</p>` +
      FLAG("the guide lists tax liens and court judgments among seven-year items; the major bureaus stopped showing them around 2017-2018. Employers need your written permission to pull a report."),
      qs: [MC("cr3", "A Chapter 13 bankruptcy typically stays…", ["3 years", "7 years", "20 years"], 1)] },
    { h: "Alerts and freezes", body: T(["Tool", "What it does"], [["Fraud alert", "Asks lenders to verify your identity before opening or raising credit"], ["Credit freeze", "Blocks new creditors from seeing your file until you lift it; free by law"]]) +
      `<p>A freeze is the stronger of the two and doesn't affect your score. Contact each bureau (Equifax, Experian, TransUnion) to freeze.</p>`,
      qs: [MC("cr4", "Which actually blocks new accounts?", ["Fraud alert", "Credit freeze"], 1)] }
  ], related: ["k-score", "k-idtheft-recover"] }),

res(G216, { id: "k-score", title: "Credit scores: what moves them", summary: "The FICO range, the five ingredients, and habits that raise a score over time.",
  similar: sim(["myFICO credit education", "myfico.com/credit-education"], CFPB),
  sections: [
    { h: "The range", body: `<p>FICO scores run from 300 to 850. 580-669 is fair, 670-739 good, 740-799 very good, 800 and up exceptional. The guide gives an average of 717 (October 2023). Lenders use it to decide whether to lend, how much, and at what rate; landlords and utilities may look too.</p>`,
      qs: [MC("sc1", "A score of 705 falls in…", ["Fair", "Good", "Very good"], 1)] },
    { h: "The ingredients", body: T(["Factor", "What counts"], [["Payment history", "Late payments: how many, how recent, how late"], ["Amounts owed", "Balances against limits; aim under 30%"], ["Length of history", "Older average account age helps"], ["Types of credit", "A mix of revolving and installment"], ["New credit", "Recent hard inquiries and new accounts"]]) +
      MINE("FICO publishes rough weights for these: 35%, 30%, 15%, 10% and 10% in the order shown."),
      qs: [MC("sc2", "On a $2,000 limit, staying under 30% means owing less than…", ["$200", "$600", "$1,000"], 1)] },
    { h: "Improving it", body: UL(["Pay on time, every time; if you've fallen behind, get current and stay there.", "Pay down card balances; don't just move debt around.", "Keep old cards open unless they tempt you to spend or cost a fee.", "Open new accounts only when needed, especially store cards.", "If you're struggling, call creditors or a legitimate credit counselor; be wary of anyone telling you to stop paying."]) +
      `<p>Paying a collection doesn't erase it, but older problems count for less over time.</p>`,
      qs: [MC("sc3", "The biggest quick lever is usually…", ["Opening several new cards", "Paying down revolving balances", "Closing your oldest card"], 1),
        { id: "sc4", type: "textarea", prompt: "One change you could make this month:" }] }
  ], related: ["k-credit-report", "k-predatory"] }),

/* ---- borrowing and debt ---- */
res(G260, { id: "k-predatory", title: "High-cost loans: how to spot them", summary: "Payday, title, pawn, tax-refund and rent-to-own deals, and what makes them predatory.",
  similar: sim(CFPB, ["National Consumer Law Center", "nclc.org"]),
  sections: [
    { h: "What makes it predatory", body: `<p>Excessive fees and rates, lending without regard to whether you can repay, repeated refinancing that gains you nothing, and deception about terms. Red flags: fees large for the amount borrowed, penalties for early payoff, pushy marketing, rates that jump.</p>` +
      FLAG("this guide was printed in 2012 and describes New Mexico. Laws and offers have changed (New Mexico has since capped small loans at 36% APR, and rules differ a lot by state), so check your own state's current rules."),
      qs: [MC("pr1", "Which is a red flag?", ["No penalty for early payoff", "Fees that are large compared with the loan", "Clear written terms"], 1)] },
    { h: "The products", body: T(["Product", "How it works", "Risk"], [["Payday loan", "Due from next paycheck; often $15 per $100 for two weeks (about 390% APR)", "Rolling it over piles up fees"], ["Auto title loan", "Your car title is collateral", "You can lose the car"], ["Pawn loan", "About half an item's value", "Item is sold if unpaid"], ["Refund anticipation loan or check", "Advance or account tied to your tax refund, with stacked fees", "Pays for only a short wait"], ["Rent-to-own", "Small periodic payments until you own it", "Total far exceeds the price"]]),
      qs: [MC("pr2", "$15 per $100 for two weeks works out to roughly…", ["15% a year", "40% a year", "390% a year"], 2)] },
    { h: "Do the arithmetic", body: `<p>Compare the <b>total you will pay</b> and the APR, not the payment. In the guide's rent-to-own example a $220 television costs $10 a time for 78 payments: $780 in all.</p>` +
      FLAG("the guide says those are <i>monthly</i> payments at 220% APR. Monthly payments would work out to about 53% APR; the 220% figure fits <i>weekly</i> payments, so it is probably a misprint. Either way you pay over three times the price. The military 36% cap it mentions covers many consumer loans to service members and dependents, not every loan."),
      qs: [MC("pr3", "78 payments of $10 on a $220 item means you pay…", ["$220", "$298", "$780"], 2)] }
  ], related: ["k-alternatives", "k-score"] }),

sheet(G260, { id: "k-alternatives", title: "Before a quick loan: cheaper options", summary: "Alternatives to payday-style borrowing, a need-to-want sort, and where to get free help.",
  similar: sim(["National Foundation for Credit Counseling", "https://www.nfcc.org"], ["IRS free tax preparation (VITA / TCE)", "irs.gov"], ["Benefits.gov / USA.gov benefits", "usa.gov/benefits"]),
  sections: [
    { h: "Options", body: UL(["Ask your employer for a pay advance.", "Get help with the bill itself: agencies, community and faith groups; food, utility, child-care and housing programmes.", "A credit union small-dollar loan (compare the APR).", "A credit card cash advance: expensive, with a fee and interest from day one, but usually far cheaper than a payday loan.", "Family or friends, with the risk to the relationship.", "Free tax preparation and direct deposit instead of a refund loan."]) +
      MINE("also ask the biller for a payment plan or later due date; it often costs nothing. Dialing 2-1-1 connects to local help in most of the U.S."),
      qs: [{ id: "tried", type: "checks", prompt: "Which could you realistically use?", options: ["Employer advance", "Payment plan with the biller", "Assistance programme", "Credit union", "Card cash advance", "Family or friend", "Free tax help"] }] },
    { h: "Need to want", body: `<p>A first-draft budget often costs more than you earn. Line expenses up from strongest need to purest want, and trim from the want end (concerts, streaming, cable) first.</p>`,
      qs: [{ id: "needwant", type: "grid", prompt: "Place your own spending on the line.", rows: ["Housing", "Groceries", "Phone", "Internet", "Eating out", "Streaming or subscriptions"], cols: ["Need", "In between", "Want"] },
        { id: "cut", type: "textarea", prompt: "What would you trim first?" }] }
  ], related: ["k-predatory", "k-goals"] }),

res(G235, { id: "k-debt-rights", title: "Debt collectors: what they may and may not do", summary: "Your rights under the Fair Debt Collection Practices Act: contact limits, disputes, harassment and complaints.",
  similar: sim(["CFPB: debt collection, with sample letters", "consumerfinance.gov/consumer-tools/debt-collection"], FTC),
  sections: [
    { h: "Who and what", body: `<p>The Act covers professional collectors (including lawyers) collecting <b>personal</b> debts owed to someone else, such as mortgages, medical bills, cards, car loans and rent-to-own. It doesn't cover business debt, and generally not a creditor collecting its own debt.</p>`,
      qs: [MC("dr1", "The Act generally applies to…", ["Any business you owe", "Third-party collectors of personal debts", "Business-to-business debts"], 1)] },
    { h: "Limits on contact", body: UL(["No unusual or inconvenient times or places; 8 a.m. to 9 p.m. is presumed convenient.", "Not at work if they know your employer forbids it.", "If you have a lawyer for the debt, they deal with the lawyer.", "They may ask others how to locate you, but not say you owe a debt; no postcards.", "Otherwise they may discuss the debt only with a narrow list, such as your lawyer, a credit bureau and the creditor."]),
      qs: [MC("dr2", "A collector may ask your neighbour…", ["Where to reach you", "To pass on the amount you owe", "To pay part of it"], 0)] },
    { h: "Disputing and stopping contact", body: `<p>Dispute the debt or ask for the original creditor, and collection must pause until they verify it. In writing you can dispute, refuse to pay, or tell them to stop contacting you; keep a copy and send it certified with return receipt. After that they may only say they're giving up, or that a specific step such as a lawsuit is coming.</p>` +
      FLAG("the guide leaves out the deadline: to make collection stop until verification, dispute <b>in writing within 30 days</b> of the collector's validation notice. Stopping contact doesn't cancel the debt, and they can still sue. Never ignore court papers. Before paying an old debt, ask a legal aid office about your state's time limit, since a payment can restart it in some places."),
      qs: [MC("dr3", "After you send a written stop-contact letter, the debt…", ["Is cancelled", "Still exists and could be sued over", "Becomes a business debt"], 1)] },
    { h: "Forbidden conduct and complaints", body: T(["Kind", "Examples"], [["Harassment", "Threats of violence or harm, obscene language, calls meant to annoy, publishing lists of debtors"], ["Unfair", "Cashing a post-dated check early, adding charges the contract or law doesn't allow, taking property without legal right"], ["False statements", "Posing as a lawyer, government or credit bureau, implying arrest, misstating the amount"]]) +
      `<p>Complain to your state attorney general or the FTC. You can sue within one year of a violation for actual losses, up to $1,000 more, plus costs and lawyer's fees.</p>` +
      MINE("the CFPB also takes these complaints (consumerfinance.gov/complaint). The guide gives New Mexico contacts; elsewhere use your own state's attorney general. Texas, for one, also has its own debt collection law."),
      qs: [MC("dr4", "A caller says you'll be arrested today unless you pay by gift card. That is…", ["Lawful pressure", "A false, abusive claim and likely a scam", "Normal for medical debt"], 1)] }
  ], related: ["k-debt-log", "k-fraud"] }),

sheet(G235, { id: "k-debt-log", title: "Debt collector contact log", summary: "Record every contact and keep a dispute checklist, so you have evidence if you need it.",
  similar: sim(["CFPB sample letters to debt collectors", "consumerfinance.gov"]),
  sections: [{ h: "Keep a record", body: `<p>Don't confirm the debt or give bank details on a first call. Ask for the company's name, address and a written notice.</p>` + MINE("those two steps are general safety advice. Leave account and Social Security numbers out of this log."),
    qs: [{ id: "calls", type: "log", prompt: "Add a contact", fields: [{ k: "d", label: "Date", type: "date" }, { k: "time", label: "Time", type: "time" }, { k: "co", label: "Company and caller" }, { k: "said", label: "What was said, and what you did", type: "textarea" }] },
      { id: "steps", type: "checks", prompt: "Dispute checklist", options: ["Got the validation notice and noted the 30-day deadline", "Checked the debt against my own records and credit report", "Sent a written dispute, certified with return receipt", "Kept a copy of everything", "Received verification (or noted that none came)"] }] }],
  related: ["k-debt-rights"] }),

/* ---- fraud and identity theft ---- */
res(G205, { id: "k-fraud", title: "Fraud: six habits of self-defence", summary: "Scammers lean on fear and urgency. Identify, take time, read contracts, guard payment details, say no, doubt bargains.",
  similar: sim(["FTC scam alerts", "https://consumer.ftc.gov/scams"], ["econsumer.gov (international complaints)", "econsumer.gov"]),
  sections: [
    { h: "The six", body: UL(["<b>Identify:</b> someone claiming to be a government office, your bank or another big name is owed nothing until you've confirmed it yourself.", "<b>Take time:</b> compare; threats and rush are tactics.", "<b>Contracts:</b> read all of it and sign nothing with blanks.", "<b>Payment:</b> give card or account numbers by phone only when you placed the call; don't pay in full before the service is done.", "<b>Say no:</b> hang up, close the door, ignore pop-ups. Practise the sentence.", "<b>Too good:</b> be wary of free prizes with fees; some scams are priced to look plausible, with polished sites and fake reviews."]) +
      MINE("demands to pay by gift card, wire, cryptocurrency or a payment app, or to \"move your money to keep it safe\", are strong signs of a scam. Call back on a number from your card or statement, not the one the caller gave."),
      qs: [MC("fr1", "Your \"bank\" calls asking you to confirm your password. Best move?", ["Confirm it quickly", "Hang up and call the number on your card", "Give half of it"], 1),
        MC("fr2", "A contract has a blank line. You should…", ["Sign and let them fill it in", "Not sign until it's filled or struck through", "Initial the blank"], 1)] },
    { h: "Robocalls", body: `<p>The guide says to hang up on recorded sales pitches and report them.</p>` + FLAG("it says robocalls are illegal. Unsolicited <i>sales</i> robocalls generally are without your written consent; some informational and political calls are allowed."),
      qs: [{ id: "fr3", type: "textarea", prompt: "Write the one sentence you'll use to end a pushy call." }] }
  ], related: ["k-scams", "k-idtheft-ways"] }),

res(G205, { id: "k-scams", title: "Fraud: common schemes and where to report", summary: "Mortgage rescue, card sign-up tables, \"please confirm\" messages, cloned cars, and scams aimed at newcomers.",
  similar: sim(["ReportFraud (FTC)", "https://reportfraud.ftc.gov"], ["HUD-approved housing counselors", "hud.gov"]),
  sections: [
    { h: "The schemes", body: T(["Scheme", "The hook", "The defence"], [["Mortgage rescue", "Large up-front fee to stop foreclosure; papers that sign the house away", "Ask your lender for a modification; it costs nothing"], ["Card sign-up freebies", "Free lunch or shirt for an application with your Social Security number", "Don't hand details to a table; apply directly"], ["\"Please confirm\"", "Urgent message with logos about security or suspension", "Don't click; contact the company yourself"], ["Cloned stolen car", "A bargain car wearing another car's VIN", "Check the VIN plate and door stickers for tampering, and run a history report"], ["Targeting newcomers", "Cars, housing, insurance, bail and phone cards sold to people new to the system", "Get a trusted second opinion"]]),
      qs: [{ id: "sm1", type: "grid", prompt: "Match the sign to the scheme.", rows: ["Pay up front and sign this deed", "Verify your account now or lose it", "Cheap car, sticker looks re-stuck"], cols: ["Mortgage rescue", "Please confirm", "Cloned car"], answers: [0, 1, 2] }] },
    { h: "Reporting", body: `<p>Report to your state attorney general and the FTC (1-877-382-4357; ReportFraud.ftc.gov). Reports help authorities spot patterns even when your own money isn't recovered. Sign up for scam alerts at ftc.gov/scams.</p>` +
      MINE("if money has already gone, contact your bank or card issuer first and fast; also report online fraud at ic3.gov. Be wary of anyone who then offers to recover it for a fee."),
      qs: [MC("sm2", "You've just sent money to a scammer. First call:", ["Your bank or card issuer", "A recovery company that emailed you", "No one, it's too late"], 0)] }
  ], related: ["k-fraud", "k-idtheft-recover"] }),

res(G200, { id: "k-idtheft-ways", title: "Identity theft: how information gets taken", summary: "Phishing, mail theft, skimmers, shoulder surfing, public Wi-Fi and more, each with a countermeasure.",
  similar: sim(["IdentityTheft.gov", "https://www.identitytheft.gov"], ["Do Not Call Registry", "https://www.donotcall.gov"]),
  sections: [
    { h: "What thieves want", body: `<p>Full legal name, Social Security number, mother's maiden name, date of birth, insurance card. With these someone can open credit, drain accounts, rent, borrow, get a job or commit insurance fraud in your name. No one can fully prevent it; habits lower the odds.</p>`,
      qs: [MC("iw1", "Which is often used as a security question?", ["Maiden name", "Shoe size", "Postal carrier"], 0)] },
    { h: "Methods and counters", body: T(["Method", "Counter"], [["Unsolicited calls and email", "Don't give details; look the organization up yourself"], ["Mail theft", "Know when statements are due; chase missing ones"], ["ATM skimmers and PIN pads", "Use ATMs you trust, check for add-ons, cover the keypad"], ["Phishing", "Delete; don't open links or attachments"], ["Dumpster diving", "Shred, including card offers"], ["Shoulder surfing", "Do sensitive things in private"], ["Store or restaurant staff", "Keep your card in sight"], ["Infected or fake sites", "Be choosy about sites"], ["Public Wi-Fi", "Use with care"], ["Pickpockets", "Carry less; keep it close in crowds"]]) +
      FLAG("the guide says a secure site is one with https. The padlock only means the connection is encrypted; scam sites use it too. Its optoutprescreen.com link stops prescreened credit and insurance offers, not unwanted email."),
      qs: [MC("iw2", "A site has https. That shows…", ["It's honest", "The connection is encrypted", "It's run by a bank"], 1)] },
    { h: "Public traces", body: `<p>Social posts and family links can answer your security questions (your first pet, say). Lock your phone and switch on "find my phone".</p>`,
      qs: [{ id: "iw3", type: "checks", prompt: "Which of these are visible about you online?", options: ["Birth date", "Pet names", "Relatives' names", "Schools", "Hometown"] }] }
  ], related: ["k-idtheft-protect", "k-fraud"] }),

sheet(G200, { id: "k-idtheft-protect", title: "Identity protection checklist", summary: "Practical habits for passwords, documents, credit reports and children's information.",
  similar: sim(["FTC: how to protect your identity", "consumer.ftc.gov"], ["CISA: secure your accounts", "cisa.gov"]),
  sections: [
    { h: "Checklist", body: `<p>Tick what you already do; the unticked ones are your to-do list.</p>` +
      FLAG("the guide advises changing passwords and PINs regularly. Current U.S. standards (NIST) favour a long, unique password per account, changed when there's a sign of compromise. A password manager and two-step verification (which the guide doesn't mention) help most."),
      qs: [{ id: "prot", type: "checks", prompt: "I…", options: ["Use a long, different password for each important account", "Have two-step verification on email and banking", "Keep my phone and computer updated and locked", "Avoid saving passwords on shared computers, and log out", "Cross-cut shred sensitive papers", "Keep Social Security card, passport and birth certificate at home, not on me", "Carry only the cards I need", "Check credit reports regularly", "Have considered a credit freeze", "Check my children's credit, if I have children", "Give my Social Security number only when truly needed"] }] },
    { h: "Paid monitoring", body: `<p>Services that watch reports and the dark web can alert you early and help with recovery, but cost about $10 to $30 a month, don't stop theft, miss some kinds (medical, criminal) and can breed false security. Free habits may be enough.</p>`,
      qs: [MC("ip1", "What does monitoring mainly do?", ["Prevent all theft", "Alert you after suspicious activity appears", "Freeze your credit for free automatically"], 1)] }
  ], related: ["k-idtheft-ways", "k-credit-report"] }),

res(G200, { id: "k-idtheft-recover", cat: "reference", format: "Action sheet", title: "If your identity or card is stolen", summary: "Who to contact and in what order, debit versus credit liability, and tax-related theft.",
  similar: sim(["IdentityTheft.gov recovery plan", "https://www.identitytheft.gov"], ["IRS Identity Protection PIN", "irs.gov/ippin"]),
  sections: [
    { h: "Act fast on cards", body: `<p>Report at once. Credit card liability for unauthorized use is generally at most $50. Debit losses leave your own account immediately, and how much you bear depends on how fast you report:</p>` +
      T(["When you report a lost debit card", "Most you can lose"], [["Before any unauthorized use", "$0"], ["Within 2 business days of learning of it", "$50"], ["After that, but within 60 days of the statement being sent", "$500"], ["More than 60 days after the statement", "Potentially everything taken, including from linked accounts"]]),
      qs: [MC("ir1", "You notice your debit card is gone on Monday. To cap loss at $50, report by about…", ["Wednesday", "Next month", "The end of the year"], 0)] },
    { h: "Recovery steps", body: UL(["Place a fraud alert with one bureau; it must tell the other two.", "Freeze your credit.", "Get your reports and note accounts that aren't yours.", "File a report at IdentityTheft.gov; a police report may also be asked for.", "Send these to the bureaus, collectors and businesses involved."]) +
      MINE("IdentityTheft.gov also builds a step-by-step plan and pre-filled letters."),
      qs: [{ id: "ir2", type: "checks", prompt: "Track your recovery (leave blank unless you need it)", options: ["Called bank and card issuers", "Fraud alert placed", "Credit frozen", "Reports reviewed", "IdentityTheft.gov report filed", "Police report (if asked for)", "Disputes sent"] }] },
    { h: "Tax identity theft", body: `<p>Signs: a delayed refund, a notice of a duplicate return or duplicated dependents, or a W-2 or 1099 from a company you don't know. IRS identity theft line: 800-908-4490. File early.</p>` +
      MINE("the IRS starts contact by mail; unexpected texts or emails claiming to be the IRS are scams. An Identity Protection PIN blocks others from filing under your number."),
      qs: [MC("ir3", "A text says the IRS needs your bank details today. It is…", ["Normal", "A scam"], 1)] }
  ], related: ["k-credit-report", "k-scams"] }),

/* ---- records and filing ---- */
res(G228, { id: "k-records", cat: "reference", format: "Reference sheet", title: "What records to keep, and for how long", summary: "Short-term receipts, the active file and the safe deposit box.",
  similar: sim(["IRS: how long should I keep records?", "irs.gov"], ["Household Inventory (NMSU G-532)", "pubs.nmsu.edu"]),
  sections: [
    { h: "Three places", body: `<p>Think about what you might need to prove value, payment, cost or ownership: insurance claims, estates, divorce, taxes, aid applications. Keep receipts that might be returned for a few days to a month, then toss.</p>` +
      T(["Active file", "Keep"], [["Utility bills", "1-3 months"], ["Card, mortgage and loan statements", "1-3 months, shred after checking"], ["Bank statements", "7 years"], ["Tax returns and supporting papers", "7 years"], ["Employment records", "7 years"], ["Insurance and benefit statements", "Replace yearly"], ["Shot records, education papers", "Indefinitely"], ["Manuals, warranties and their receipts", "Indefinitely"]]) +
      T(["Safe deposit box (keep indefinitely; copies in the active file)", "Examples"], [["Family and nationality", "Birth, marriage, death, adoption, divorce, citizenship papers, passports, Social Security cards"], ["Ownership and estate", "Wills, deeds, titles, stock and bond certificates"], ["Other", "Household inventory, veteran's papers, loan and lease contracts"]]) +
      FLAG("the guide says the IRS can audit up to six years. The general window is three years, six if a large share of income was left out, longer in a few cases. Keep loan and mortgage papers that support your taxes with the tax file rather than shredding them. A will locked in a box can be hard for family to reach; ask your attorney where it should live."),
      qs: [MC("rc1", "Which belongs in the safe deposit box?", ["This month's electric bill", "A property deed", "A grocery receipt"], 1),
        MC("rc2", "Households applying for aid should keep about how many months of bills and statements to hand?", ["At least three", "None", "Ten years"], 0)] },
    { h: "Digital copies", body: `<p>Scan important papers without damaging them, keep a backup somewhere other than one computer, and weigh the breach risk of putting identity documents online.</p>` + FLAG("the guide compares 2016 cloud storage plans; prices and services have changed (Amazon Drive has closed), so the table is left out."),
      qs: [{ id: "rc3", type: "checks", prompt: "Where are these now? Tick the ones you could find today.", options: ["Birth certificate", "Passport", "Social Security card", "Lease or deed", "Vehicle title", "Last tax return", "Insurance policies"] }] }
  ], related: ["k-filing", "k-networth"] }),

sheet(G229, { id: "k-filing", title: "Set up a home filing system", summary: "Gather, sort, label and keep consistent, with a category checklist.",
  similar: sim(["Ready.gov Emergency Financial First Aid Kit", "ready.gov"]),
  sections: [
    { h: "Steps", body: UL(["<b>Gather</b> every paper from drawers, cabinets and boxes into one space away from traffic.", "<b>Read and decide</b> for each: store, recycle, shred, or ask an attorney.", "<b>Categorize</b> simply enough that someone else could follow; label and colour-code folders.", "<b>Keep it consistent</b>: remove old records as you add new ones. A box or portable file is enough."]) +
      `<p>A good system helps with taxes, claims, legal matters and emergencies, and lets family find things.</p>` + FLAG("the guide's warnings about penalties for not keeping licences and contracts are loosely worded; the practical point is that missing proof can cost you money or a dispute."),
      qs: [MC("fl1", "A test of good categories is that…", ["Only you understand them", "Someone else could use them", "There is one folder per paper"], 1)] },
    { h: "Categories", body: `<p>Adapt these; merge any you don't need.</p>`,
      qs: [{ id: "folders", type: "checks", prompt: "Tick each folder once it exists", options: ["Financial (budget, net worth, earnings, loans, paid bills)", "Bank accounts", "Income tax", "Insurance", "Housing (lease or mortgage, utilities, inventory)", "Vehicles", "Investments", "Employment and benefits", "Personal (education, medical, military, pets, wills, certificates)", "Equipment and warranties", "Correspondence", "Addresses and dates", "Reference material"] },
        { id: "when", type: "line", prompt: "When will you do the first sorting session?" }] }
  ], related: ["k-records"] })

);
}
