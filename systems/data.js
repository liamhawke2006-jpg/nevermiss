/* NeverMiss — System Demos. Content source: "Everything We Can Offer (Evergreen Loom Guide)".
   All scenarios are SAMPLES with fictional businesses. Stats carry their source and are directional. */

window.NM_PARTS = [
  { n: 1, title: "Leads that never reach you" },
  { n: 2, title: "Leads that reach you and don't close" },
  { n: 3, title: "Customers you already paid for" },
  { n: 4, title: "Not being found" },
  { n: 5, title: "Running the business" }
];

/* Industry presets — swap the whole demo into the viewer's world. */
window.NM_IND = {
  plumbing:   { label: "Plumbing",     biz: "Harbor Plumbing",        cust: "Mike",   svc: "a water heater replacement", need: "My water heater is leaking all over the garage", slot: "tomorrow, 8–10 AM",  value: 1200, unit: "job",         staff: "tech",      offer: "a $49 water-heater safety check", quote: "$2,850 water heater install", city: "Long Beach", search: "plumber" },
  hvac:       { label: "HVAC",         biz: "Northwind Heating & Air", cust: "Dana",   svc: "an AC repair visit",         need: "My AC is blowing warm air",                      slot: "today, 2–4 PM",      value: 900,  unit: "job",         staff: "tech",      offer: "a $79 pre-summer tune-up",        quote: "$7,400 system replacement",    city: "Phoenix",    search: "AC repair" },
  roofing:    { label: "Roofing",      biz: "Summit Roofing",          cust: "Carlos", svc: "a roof inspection",          need: "I've got a leak after last night's storm",       slot: "Thursday, 9 AM",     value: 9500, unit: "job",         staff: "estimator", offer: "a free storm-damage inspection",  quote: "$14,200 roof replacement",     city: "Dallas",     search: "roofer" },
  medspa:     { label: "Med spa",      biz: "Lumen Med Spa",           cust: "Jess",   svc: "a Botox consult",            need: "How much is Botox, and do you have anything this week?", slot: "Friday, 3:30 PM", value: 450, unit: "appointment", staff: "provider",  offer: "$50 off your next treatment",     quote: "$1,800 treatment package",     city: "Scottsdale", search: "med spa" },
  dental:     { label: "Dental",       biz: "Brightside Dental",       cust: "Priya",  svc: "a new-patient exam",         need: "I chipped a tooth — can someone see me?",        slot: "tomorrow, 11 AM",    value: 350,  unit: "appointment", staff: "hygienist", offer: "free whitening with your cleaning", quote: "$3,900 implant treatment plan", city: "Tampa",    search: "dentist" },
  boats:      { label: "Boat rentals", biz: "Bluewater Boat Rentals",  cust: "Tyler",  svc: "a pontoon for Saturday",     need: "Do you have a pontoon for 8 people this Saturday?", slot: "Saturday, 10 AM–2 PM", value: 520, unit: "booking",   staff: "dock crew", offer: "15% off a weekday rental",        quote: "$1,400 full-day charter",      city: "Long Beach", search: "boat rental" },
  restaurant: { label: "Restaurants",  biz: "Olive & Ember",           cust: "Sam",    svc: "a table for 6",              need: "Can I get a table for 6 this Friday?",           slot: "Friday, 7:30 PM",    value: 65,   unit: "visit",       staff: "host",      offer: "a free appetizer",                quote: "$2,200 private-dining event",  city: "Austin",     search: "Italian restaurant" },
  realestate: { label: "Real estate",  biz: "Keystone Realty",         cust: "Morgan", svc: "a showing",                  need: "Is the house on Maple still available?",         slot: "Saturday, 1 PM",     value: 9000, unit: "deal",        staff: "agent",     offer: "a free home-value report",        quote: "listing proposal",             city: "Denver",     search: "realtor" },
  b2b:        { label: "Wholesale / B2B", biz: "Ridgeline Supply",     cust: "Alex",   svc: "an intro call",              need: "Can you send pricing for a standing weekly order?", slot: "Tuesday, 10 AM",  value: 4800, unit: "account",     staff: "rep",       offer: "priority pricing on a reorder",   quote: "$18,000 quarterly order",      city: "Sacramento", search: "wholesale supplier" }
};

var $ = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
var N = function (n) { return Math.round(n).toLocaleString("en-US"); };

window.NM_SYSTEMS = [
/* ───────────── PART 1 ───────────── */
{
  n: 1, slug: "ai-receptionist", part: 1, name: "AI Receptionist",
  leak: "Calls nobody answers",
  stat: { num: 85, suffix: "%", label: "of callers who hit voicemail never call back.", src: "Cited by Aira" },
  open: "Every call you miss just called your competitor.",
  what: ["Answers every call in seconds, 24/7", "Answers questions and books the appointment", "Texts a confirmation and alerts you on anything urgent"],
  pipe: ["Phone rings", "AI picks up", "Books the {unit}", "Texts confirmation"],
  inds: ["plumbing", "hvac", "roofing", "medspa", "dental", "boats", "restaurant", "realestate"],
  demo: { kind: "call", metric: "Answered in 2 rings", script: [
    ["sys", "Incoming call · 7:42 PM · you're on a job"], ["pipe", 0], ["wait", 900], ["answer"], ["pipe", 1],
    ["out", "Thanks for calling {biz}, this is the assistant. How can I help?"],
    ["in", "{need}"],
    ["out", "Got it — I can get you taken care of. I have {slot} open. Want me to lock that in?"],
    ["in", "Yes, that works."], ["pipe", 2],
    ["card", { t: "Booked", l: ["{svc_cap}", "{slot}", "{cust} · new customer"] }], ["pipe", 3],
    ["sms", "{biz}: You're confirmed for {slot}. Reply here if anything changes."],
    ["metric", "Call answered · {unit} booked · 0 voicemails"]
  ] },
  calc: { inputs: [
      { k: "missed", label: "Missed calls per week", min: 1, max: 60, def: 12 },
      { k: "close", label: "Close rate on answered calls", min: 5, max: 80, def: 35, fmt: "%" },
      { k: "value", label: "Average {unit} value", min: 50, max: 15000, step: 50, def: 1200, fmt: "$" } ],
    out: function (v) { var m = v.missed * 4.33 * (v.close / 100) * v.value; return { big: $(m), label: "walking out the door every month", sub: N(v.missed * 4.33) + " missed calls a month × " + v.close + "% × " + $(v.value) }; } },
  say: "Every call you miss is a customer that just called your competitor. This picks up every call, books the job, and texts them back before they hang up. How many calls do you miss in a week?",
  numbers: "Unanswered calls range from 27% of home-services calls (Invoca) to 62% of small-business calls (Ruby Receptionist) depending on the study. 85% of callers who hit voicemail never call back (cited by Aira). Invoca estimates an average missed home-services call costs about $1,200 in immediate revenue. The math: missed calls per week × close rate × average job value."
},
{
  n: 2, slug: "missed-call-text-back", part: 1, name: "Missed-Call Text-Back + SMS Inbox",
  leak: "Callers who hang up at voicemail",
  stat: { text: "<3%", label: "of callers who reach voicemail leave a message.", src: "Entagl, citing home-services data" },
  open: "Nobody leaves voicemails anymore. So what happens to that call?",
  what: ["Missed call triggers an instant text from your number", "The conversation keeps going by SMS", "Every channel lands in one inbox, AI handles the first reply"],
  pipe: ["Call missed", "Text sent in seconds", "AI keeps them talking", "{unit_cap} saved"],
  inds: ["plumbing", "hvac", "roofing", "medspa", "dental", "boats", "restaurant", "realestate"],
  demo: { kind: "sms", metric: "Text-back in 4 seconds", script: [
    ["sys", "Missed call · 2:14 PM"], ["pipe", 0], ["wait", 700], ["pipe", 1],
    ["out", "Hey, it's {biz} — sorry we missed you! What can we help with?"],
    ["in", "{need}"], ["pipe", 2],
    ["out", "We can help with that. I have {slot} available — want it?"],
    ["in", "Yes please"], ["pipe", 3],
    ["card", { t: "Booked", l: ["{svc_cap}", "{slot}"] }],
    ["metric", "Missed call → booked in under 2 minutes"]
  ] },
  calc: { inputs: [
      { k: "missed", label: "Missed calls per week", min: 1, max: 60, def: 12 },
      { k: "reply", label: "Reply to the text", min: 5, max: 80, def: 40, fmt: "%" },
      { k: "close", label: "Of those, book", min: 5, max: 80, def: 35, fmt: "%" },
      { k: "value", label: "Average {unit} value", min: 50, max: 15000, step: 50, def: 1200, fmt: "$" } ],
    out: function (v) { var j = v.missed * 4.33 * v.reply / 100 * v.close / 100; return { big: $(j * v.value), label: "saved per month from calls you'd already lost", sub: j.toFixed(1) + " extra " + "{unit}s a month" }; } },
  say: "If you miss the call, they get a text in seconds, so you don't lose the job. Want to see what that looks like on your own number?",
  numbers: "Fewer than 3% of callers who reach voicemail leave a message (Entagl, citing home-services data). SMS open rates are commonly cited around 98%. Cheapest, fastest save for a missed call — good entry point for owners not ready for a voice agent."
},
{
  n: 3, slug: "speed-to-lead", part: 1, name: "Speed-to-Lead",
  leak: "Web, ad and form leads answered too slowly",
  stat: { num: 391, suffix: "%", prefix: "up to ", label: "higher conversion when you respond within one minute.", src: "Velocify study, cited by Chili Piper" },
  open: "You're paying for leads and then making them wait.",
  what: ["Replies by text and email within seconds of the lead", "Qualifies them and books them in", "Can call them back, even at 11 PM"],
  pipe: ["Lead comes in", "Reply in seconds", "Qualified", "Booked"],
  inds: ["medspa", "roofing", "hvac", "plumbing", "dental", "realestate"],
  demo: { kind: "sms", metric: "First reply: 6 seconds", script: [
    ["sys", "New lead · Facebook ad form · 11:07 PM"], ["pipe", 0], ["wait", 600], ["pipe", 1],
    ["out", "Hi {cust}, it's {biz}. Just saw your request for {svc}. Got a quick minute?"],
    ["in", "Wow that was fast. Yes"], ["pipe", 2],
    ["out", "Great. Is this for this week, or are you planning ahead?"],
    ["in", "This week if possible"],
    ["out", "I can do {slot}. Should I hold it for you?"],
    ["in", "Book it"], ["pipe", 3],
    ["card", { t: "Booked", l: ["{svc_cap}", "{slot}", "Source: Facebook ad"] }],
    ["metric", "Lead → booked in 3 minutes, at 11 PM"]
  ] },
  calc: { inputs: [
      { k: "leads", label: "Paid leads per month", min: 5, max: 500, step: 5, def: 60 },
      { k: "cpl", label: "Cost per lead", min: 5, max: 250, def: 45, fmt: "$" },
      { k: "lost", label: "Leads that go cold waiting", min: 5, max: 90, def: 40, fmt: "%" } ],
    out: function (v) { return { big: $(v.leads * v.cpl * v.lost / 100), label: "of ad spend wasted every month on slow replies", sub: N(v.leads * v.lost / 100) + " leads you paid for and never spoke to" }; } },
  say: "You're paying for these leads. If they wait an hour, they've already booked someone else. This responds in seconds, every time, even at 11 p.m.",
  numbers: "Responding within one minute is associated with up to 391% higher conversion (Velocify, cited by Chili Piper). Conversion drops sharply when follow-up is delayed even five minutes (InsideSales). One med-spa vendor (PatientNow) puts average lead response at 29+ hours; another vendor says 40–47 hours. Vendor numbers — directional."
},
{
  n: 4, slug: "website-ai-chat", part: 1, name: "Website AI Chat & Booking",
  leak: "Visitors who leave without reaching out",
  stat: { num: 68, suffix: "%", prefix: "~", label: "of people who start a web form abandon it.", src: "Zuko Analytics" },
  open: "There are people on your website right now. They're about to leave.",
  what: ["Chat assistant that answers in your business's voice", "Asks one easy question at a time instead of a six-field form", "Books straight onto your calendar"],
  pipe: ["Visitor lands", "Chat opens", "Questions answered", "On the calendar"],
  inds: ["medspa", "dental", "roofing", "hvac", "boats", "realestate"],
  demo: { kind: "chat", metric: "Visitor → booked, no form", script: [
    ["pipe", 0], ["wait", 900], ["pipe", 1],
    ["out", "Hi! Looking for {svc}? I can answer questions or get you booked."],
    ["in", "{need}"], ["pipe", 2],
    ["out", "Happy to help with that. The next opening is {slot}. Want it?"],
    ["in", "Sure"],
    ["out", "Perfect — what's the best number to confirm?"],
    ["in", "(555) 010-0142"], ["pipe", 3],
    ["card", { t: "Booked", l: ["{svc_cap}", "{slot}"] }],
    ["metric", "Captured a visitor the form would have lost"]
  ] },
  calc: { inputs: [
      { k: "visits", label: "Website visitors per month", min: 100, max: 20000, step: 100, def: 1500 },
      { k: "now", label: "Become leads today", min: 0.5, max: 10, step: 0.5, def: 3, fmt: "%" },
      { k: "chat", label: "With chat", min: 1, max: 15, step: 0.5, def: 6, fmt: "%" },
      { k: "value", label: "Average {unit} value", min: 50, max: 15000, step: 50, def: 450, fmt: "$" } ],
    out: function (v) { var extra = Math.max(0, v.visits * (v.chat - v.now) / 100); return { big: "+" + N(extra), label: "extra leads a month from traffic you already have", sub: "If 1 in 4 books: " + $(extra * 0.25 * v.value) + " a month" }; } },
  say: "Your website has people on it right now who are leaving. This talks to them, answers their questions, and books them.",
  numbers: "About 68% form abandonment (Zuko Analytics). In one 2026 vendor A/B test across 340 sites, chat captured leads at 11.4% versus 3.8% for forms (Conferbot) — vendor-reported, directional, not a promise."
},
{
  n: 5, slug: "social-dm-setter", part: 1, name: "Social DM Setter",
  leak: "Instagram and Facebook DMs left on read",
  stat: { num: 30, suffix: " min", label: "A DM reply slower than this kills the conversion.", src: "Vendor-reported (MediaBloom)" },
  open: "Your ads are working. Your DMs are where the money dies.",
  what: ["Answers Instagram and Facebook DMs instantly", "Qualifies the person in the thread", "Gets them to book or call"],
  pipe: ["DM arrives", "Reply in seconds", "Qualified", "Booked"],
  inds: ["medspa", "boats", "restaurant", "dental", "realestate"],
  demo: { kind: "dm", metric: "Reply time: under 2 minutes", script: [
    ["sys", "Replied to your ad · 9:48 PM"], ["pipe", 0],
    ["in", "Hii saw your ad 😍 {need_l}"], ["wait", 500], ["pipe", 1],
    ["out", "Hey {cust}! Thanks for reaching out 🙌 Happy to help. Have you been in with us before?"],
    ["in", "No first time"], ["pipe", 2],
    ["out", "Love it. I've got {slot} open — want me to save it for you?"],
    ["in", "Yes!!"], ["pipe", 3],
    ["card", { t: "Booked from Instagram", l: ["{svc_cap}", "{slot}"] }],
    ["metric", "Ad click → DM → booked, while you slept"]
  ] },
  calc: { inputs: [
      { k: "dms", label: "DMs per week", min: 5, max: 400, step: 5, def: 50 },
      { k: "slow", label: "Answered late or never", min: 5, max: 95, def: 50, fmt: "%" },
      { k: "book", label: "Book when answered fast", min: 2, max: 50, def: 15, fmt: "%" },
      { k: "value", label: "Average {unit} value", min: 50, max: 5000, step: 10, def: 450, fmt: "$" } ],
    out: function (v) { var b = v.dms * 4.33 * v.slow / 100 * v.book / 100; return { big: $(b * v.value), label: "a month sitting in unanswered DMs", sub: N(b) + " bookings a month from messages you already get" }; } },
  say: "If your ads send people to Instagram, someone has to answer those DMs the second they come in. This does it, all day and all night.",
  numbers: "A med-spa AI vendor (MediaBloom) says human DM replies over 30 minutes kill conversion and reports response under two minutes. Vendor-reported."
},
/* ───────────── PART 2 ───────────── */
{
  n: 6, slug: "quote-follow-up", part: 2, name: "Quote & Estimate Follow-Up",
  leak: "Quotes that die in silence",
  stat: { text: "15–20 pts", label: "close-rate lift contractors report from a 3–4 touch follow-up.", src: "Vendor-reported — what other contractors report, not a guarantee" },
  open: "How many quotes did you send last month and never chase?",
  what: ["Texts and emails that keep every estimate alive", "Check-ins, objection answers, a last-call nudge", "Stops the moment they reply or sign"],
  pipe: ["Quote sent", "Day 2 check-in", "Day 5 nudge", "Signed"],
  inds: ["roofing", "hvac", "plumbing", "medspa", "dental", "b2b"],
  demo: { kind: "sms", metric: "Every quote chased, automatically", script: [
    ["sys", "Quote sent · {quote}"], ["pipe", 0], ["wait", 600],
    ["sys", "Day 2"], ["pipe", 1],
    ["out", "Hi {cust}, {biz} here. Any questions on the estimate I sent over?"],
    ["wait", 700], ["sys", "Day 5 · no reply"], ["pipe", 2],
    ["out", "Still holding your spot on the schedule, {cust}. Want me to walk you through the options?"],
    ["in", "Sorry, got busy. Can we do the mid option?"],
    ["out", "Absolutely. Sending the agreement now."], ["pipe", 3],
    ["card", { t: "Signed", l: ["{quote}", "Sequence stopped automatically"] }],
    ["metric", "A quote you'd have lost → signed"]
  ] },
  calc: { inputs: [
      { k: "quotes", label: "Quotes sent per month", min: 2, max: 200, def: 30 },
      { k: "avg", label: "Average quote", min: 200, max: 50000, step: 100, def: 4500, fmt: "$" },
      { k: "lift", label: "Close-rate lift", min: 1, max: 20, def: 8, fmt: " pts" } ],
    out: function (v) { var j = v.quotes * v.lift / 100; return { big: $(j * v.avg), label: "a month in quotes that currently go quiet", sub: j.toFixed(1) + " more signed quotes a month at +" + v.lift + " points" }; } },
  say: "How many quotes did you send last month, and how many did you chase more than once? This chases every one of them for you.",
  numbers: "Contractor follow-up vendors report close-rate lifts of roughly 15–20 percentage points from a 3–4 touch sequence; one HVAC owner reported adding about $143,000 in the first year. Vendor and podcast anecdotes — frame as 'what other contractors report', never a guarantee."
},
{
  n: 7, slug: "no-show-killer", part: 2, name: "Reminders & No-Show Killer",
  leak: "Empty chairs and empty slots",
  stat: { text: "10–30%", label: "typical no-show rate in appointment businesses.", src: "SchedulingKit" },
  open: "A no-show isn't a scheduling problem. It's a revenue problem.",
  what: ["Confirmations and reminders that people actually answer", "One-tap reschedule instead of a ghost", "Waitlist backfill and optional deposits"],
  pipe: ["Appointment set", "Reminder + confirm", "Reschedule caught", "Slot backfilled"],
  inds: ["medspa", "dental", "boats", "restaurant", "hvac"],
  demo: { kind: "sms", metric: "Slot saved instead of empty", script: [
    ["sys", "48 hours before · {slot}"], ["pipe", 0], ["pipe", 1],
    ["out", "Hi {cust}! Reminder from {biz}: you're booked {slot}. Reply C to confirm or R to reschedule."],
    ["in", "R — something came up 😬"], ["pipe", 2],
    ["out", "No problem. I can move you to the same time next week. Want it?"],
    ["in", "Yes thank you!"],
    ["sys", "Waitlist texted · open slot offered"], ["pipe", 3],
    ["card", { t: "Slot backfilled", l: ["Waitlist customer took {slot}", "{cust} moved to next week"] }],
    ["metric", "0 empty slots · 2 appointments kept"]
  ] },
  calc: { inputs: [
      { k: "appts", label: "Appointments per day", min: 2, max: 80, def: 20 },
      { k: "value", label: "Average {unit} value", min: 20, max: 3000, step: 10, def: 80, fmt: "$" },
      { k: "rate", label: "No-show rate", min: 2, max: 40, def: 20, fmt: "%" },
      { k: "cut", label: "No-shows prevented", min: 10, max: 60, def: 34, fmt: "%" } ],
    out: function (v) { var lost = v.appts * v.value * v.rate / 100 * 260; return { big: $(lost), label: "a year lost to no-shows today", sub: "Cut by " + v.cut + "%: " + $(lost * v.cut / 100) + " a year back" }; } },
  say: "What's a no-show cost you? Multiply it by how many you get a week. This cuts that number down by reminding people the right way.",
  numbers: "Typical service-industry no-show rates run 10–30% (SchedulingKit). Example: 20 appointments a day at $80 with a 20% no-show rate loses over $83,000 a year. Vendor studies report AI reminders cutting no-shows 34–50%. Forgetting is behind up to ~31.5% of no-shows in one cited study."
},
{
  n: 8, slug: "ai-proposal-builder", part: 2, name: "AI Proposal & Quote Builder",
  leak: "Slow quoting",
  stat: { num: 88, suffix: "%", label: "close rate on proposals delivered within 48 hours, vs 69.6% for the slowest.", src: "D-Tools integrator study" },
  open: "The fastest quote usually wins. Yours is taking four days.",
  what: ["Site-visit notes in, branded proposal out", "Good / better / best options built in", "You review price and promises before it sends"],
  pipe: ["Site-visit notes", "AI drafts it", "You approve", "Sent same day"],
  inds: ["roofing", "hvac", "plumbing", "b2b", "realestate"],
  demo: { kind: "doc", metric: "Notes → proposal in minutes" },
  calc: { inputs: [
      { k: "props", label: "Proposals per month", min: 2, max: 120, def: 20 },
      { k: "hrs", label: "Hours saved per proposal", min: 0.25, max: 3, step: 0.25, def: 1, fmt: " hr" },
      { k: "rate", label: "What your hour is worth", min: 25, max: 400, step: 5, def: 120, fmt: "$" } ],
    out: function (v) { return { big: N(v.props * v.hrs) + " hrs", label: "of evenings back every month", sub: "Worth " + $(v.props * v.hrs * v.rate) + " — before counting the jobs faster quotes win" }; } },
  say: "You go to the site visit, we turn your notes into the quote. Same day, looks professional, no more nights at the kitchen table.",
  numbers: "Proposal-tool vendors say AI cuts draft time 70–85%. One integrator study found proposals delivered within 48 hours closed at 88% versus 69.6% for the slowest quartile (D-Tools). One owner's honest report: real savings were closer to an hour per proposal than the 'full 3 hours' marketing claims — a human still reviews price and promises."
},
/* ───────────── PART 3 ───────────── */
{
  n: 9, slug: "database-reactivation", part: 3, name: "Database Reactivation",
  leak: "Old leads and past customers nobody contacts",
  stat: { text: "5–15%", label: "response rates reported on dormant-list campaigns.", src: "Vendor sources — varies with list quality" },
  open: "You're sitting on a list of people who already said yes once.",
  what: ["Texts past customers and old leads a personal offer", "AI handles every reply", "Books the people who raise their hand — consent-only lists"],
  pipe: ["Dormant list", "Personal offer sent", "Replies handled", "Booked"],
  inds: ["medspa", "dental", "hvac", "plumbing", "boats", "realestate"],
  demo: { kind: "blast", metric: "Revenue from a list you already own", script: [
    ["out", "Hi {cust}, it's {biz}. It's been a while! We're offering past customers {offer} this month. Want me to save you a spot?"],
    ["in", "Oh perfect timing, yes"],
    ["out", "Done. I have {slot} — does that work?"],
    ["in", "👍"],
    ["card", { t: "Booked", l: ["{slot}", "Past customer · last visit 14 months ago"] }]
  ] },
  calc: { inputs: [
      { k: "list", label: "Past customers & old leads", min: 100, max: 20000, step: 100, def: 1500 },
      { k: "resp", label: "Respond", min: 1, max: 20, def: 6, fmt: "%" },
      { k: "book", label: "Of those, book", min: 5, max: 70, def: 30, fmt: "%" },
      { k: "value", label: "Average {unit} value", min: 50, max: 15000, step: 50, def: 450, fmt: "$" } ],
    out: function (v) { var b = v.list * v.resp / 100 * v.book / 100; return { big: $(b * v.value), label: "from one campaign to a list you already paid for", sub: N(b) + " bookings from " + N(v.list) + " contacts" }; } },
  say: "You already paid to get these people. We wake them up and see who's ready to book again.",
  numbers: "Vendor sources cite 5–15% response rates on dormant-list campaigns — an estimate that varies by list quality. Only text people the business has consent and an existing relationship with."
},
{
  n: 10, slug: "retention-rebooking", part: 3, name: "Retention, Rebooking & Membership",
  leak: "One-and-done customers",
  stat: { text: "40–50%", label: "of med-spa clients never rebook without follow-up.", src: "Vendor-reported — ask for their own rebook rate" },
  open: "What percent of your first-timers ever come back?",
  what: ["Post-visit follow-up that feels personal", "Rebooking prompts timed to the service interval", "Membership reminders and win-backs when someone lapses"],
  pipe: ["Visit done", "Next-day check-in", "Timed rebook prompt", "Rebooked"],
  inds: ["medspa", "dental", "hvac", "boats", "restaurant"],
  demo: { kind: "sms", metric: "Repeat revenue, no ad spend", script: [
    ["sys", "Day after visit"], ["pipe", 0], ["pipe", 1],
    ["out", "Hi {cust}! Thanks for coming in to {biz} yesterday. How's everything feeling?"],
    ["in", "So good, thank you!"],
    ["wait", 600], ["sys", "Weeks later · right on schedule"], ["pipe", 2],
    ["out", "Hey {cust}, you're due for your next visit. I have {slot} open — want it?"],
    ["in", "Yes book me"], ["pipe", 3],
    ["card", { t: "Rebooked", l: ["{slot}", "Visit #2 · no ad spend"] }],
    ["metric", "First-timer → repeat customer"]
  ] },
  calc: { inputs: [
      { k: "newc", label: "New customers per month", min: 5, max: 500, step: 5, def: 40 },
      { k: "value", label: "Average {unit} value", min: 20, max: 5000, step: 10, def: 450, fmt: "$" },
      { k: "lift", label: "More of them rebook", min: 1, max: 40, def: 15, fmt: " pts" },
      { k: "visits", label: "Extra visits per year each", min: 1, max: 12, def: 3 } ],
    out: function (v) { return { big: $(v.newc * 12 * v.lift / 100 * v.visits * v.value), label: "a year in repeat revenue", sub: N(v.newc * 12 * v.lift / 100) + " more customers a year who come back" }; } },
  say: "What percent of your first-time customers come back? This is how you make that number go up without more ad spend.",
  numbers: "Vendors report that 40–50% of med-spa clients never rebook without follow-up and that automation lifts retention substantially. Vendor-reported — use it as a conversation starter and ask for their own rebook rate. Check HIPAA / BAA before automating anything with clinical details."
},
{
  n: 11, slug: "review-engine", part: 3, name: "Review & Reputation Engine",
  leak: "Too few reviews, unanswered reviews",
  stat: { num: 83, suffix: "%", label: "of consumers asked to leave a review do.", src: "BrightLocal 2026, via Swydo" },
  open: "Your happy customers would leave a review. Nobody asked them.",
  what: ["Asks every happy customer right after the job", "Routes unhappy ones to you privately", "Drafts a reply to every review"],
  pipe: ["{unit_cap} done", "Asked by text", "5★ posted", "Reply drafted"],
  inds: ["plumbing", "hvac", "roofing", "medspa", "dental", "boats", "restaurant", "realestate"],
  demo: { kind: "review", metric: "Every happy customer asked" },
  calc: { inputs: [
      { k: "jobs", label: "Customers served per month", min: 5, max: 1000, step: 5, def: 60 },
      { k: "rate", label: "Leave a review when asked", min: 5, max: 80, def: 25, fmt: "%" } ],
    out: function (v) { var r = v.jobs * v.rate / 100; return { big: "+" + N(r * 12), label: "new Google reviews in a year", sub: N(r) + " a month, every month, without anyone remembering to ask" }; } },
  say: "Most of your happy customers will leave a review if you ask. We make sure every one of them is asked.",
  numbers: "97% of consumers read online reviews for local businesses (BrightLocal 2026). 49% avoid a business after reading negative reviews (BrightLocal 2025). 83% of consumers who are asked to leave a review do (BrightLocal 2026, via Swydo). Review signals are roughly 20% of local-pack ranking weight (Whitespark 2026)."
},
{
  n: 12, slug: "qr-to-sms", part: 3, name: "QR-to-SMS List Builder",
  leak: "Walk-in customers you can never reach again",
  stat: { text: "0", label: "ways to reach a walk-in customer after they leave — unless you got their number.", src: "" },
  open: "Every customer who walks out your door is gone forever. Unless.",
  what: ["QR code at the table, counter or front desk", "A small offer in exchange for a text opt-in", "An owned list you can message again, with permission"],
  pipe: ["Customer scans", "Opts in by text", "Offer delivered", "On your list"],
  inds: ["restaurant", "boats", "medspa", "dental"],
  demo: { kind: "qr", metric: "A list you own, built daily" },
  calc: { inputs: [
      { k: "walk", label: "Customers through the door per day", min: 10, max: 1000, step: 10, def: 120 },
      { k: "opt", label: "Scan and opt in", min: 1, max: 40, def: 10, fmt: "%" },
      { k: "value", label: "Average visit value", min: 5, max: 500, step: 5, def: 65, fmt: "$" } ],
    out: function (v) { var l = v.walk * v.opt / 100 * 90; return { big: N(l), label: "customers on your text list in 90 days", sub: "If 1 in 10 comes back from one text: " + $(l * 0.1 * v.value) }; } },
  say: "Every customer who walks in and leaves is gone forever unless you have their number. This gets it, with their permission.",
  numbers: "Repeat-customer revenue is the main upside. Vendor claim: loyal restaurant customers generate far more lifetime revenue than new ones — directional. Opt-in only."
},
/* ───────────── PART 4 ───────────── */
{
  n: 13, slug: "local-seo", part: 4, name: "Local SEO & Google Business Profile",
  leak: "Invisible in Maps and local search",
  stat: { num: 126, suffix: "%", label: "more traffic for businesses in the Google 3-pack than positions 4–10.", src: "SOCi, cited" },
  open: "Search your service plus your city. Are you in the top three?",
  what: ["Google Business Profile cleaned up and optimized", "Citations, categories, photos and posts handled", "Local pages so you show up in Maps and the 3-pack"],
  pipe: ["Profile audit", "Fix & optimize", "Reviews + posts", "Into the 3-pack"],
  inds: ["plumbing", "hvac", "roofing", "medspa", "dental", "boats", "restaurant", "realestate"],
  demo: { kind: "maps", metric: "From page two to the 3-pack" },
  calc: { inputs: [
      { k: "calls", label: "Calls from Google per month now", min: 5, max: 500, step: 5, def: 40 },
      { k: "lift", label: "More calls from ranking higher", min: 10, max: 200, step: 5, def: 50, fmt: "%" },
      { k: "close", label: "Close rate", min: 5, max: 80, def: 35, fmt: "%" },
      { k: "value", label: "Average {unit} value", min: 50, max: 15000, step: 50, def: 1200, fmt: "$" } ],
    out: function (v) { var c = v.calls * v.lift / 100; return { big: $(c * v.close / 100 * v.value), label: "a month from customers already searching for you", sub: "+" + N(c) + " calls a month from Maps" }; } },
  say: "Search your service plus your city. If you're not in those top three, you're invisible.",
  numbers: "Businesses in the Google 3-pack get 126% more traffic and 93% more actions than positions 4–10 (SOCi). Google Business Profile signals are the top local-pack ranking factor group at about 32% (Whitespark 2026)."
},
{
  n: 14, slug: "ai-search-visibility", part: 4, name: "AI Search Visibility (GEO)",
  leak: "Not recommended by ChatGPT, Gemini, Perplexity",
  stat: { num: 1.2, dec: 1, suffix: "%", prefix: "~", label: "of local businesses get recommended by ChatGPT.", src: "SOCi analysis of 350,000+ locations" },
  open: "Ask ChatGPT who the best one in your city is. Is it you?",
  what: ["Consistent business info everywhere AI looks", "Strong reviews and structured website content", "Local citations that make you easy to recommend"],
  pipe: ["Customer asks AI", "AI checks its sources", "Your info is clean", "You're recommended"],
  inds: ["plumbing", "hvac", "roofing", "medspa", "dental", "boats", "restaurant", "realestate"],
  demo: { kind: "ai", metric: "Named in the answer" },
  calc: { inputs: [
      { k: "newc", label: "New customers per month", min: 5, max: 500, step: 5, def: 40 },
      { k: "share", label: "Who now ask AI before choosing", min: 1, max: 45, def: 10, fmt: "%" },
      { k: "value", label: "Average {unit} value", min: 50, max: 15000, step: 50, def: 1200, fmt: "$" } ],
    out: function (v) { return { big: $(v.newc * v.share / 100 * v.value), label: "a month riding on whether AI names you", sub: "Adds to local SEO — Google is still the biggest channel" }; } },
  say: "Ask ChatGPT who the best plumber in your city is. If it's not you, that's a customer you'll never even know you lost.",
  numbers: "BrightLocal 2026: 45% of consumers used AI tools to find a local business in the past year, up from 6% a year earlier. A SOCi analysis of 350,000+ locations found ChatGPT recommends only about 1.2% of local businesses. Google is still the biggest channel — this adds to local SEO, it doesn't replace it."
},
{
  n: 15, slug: "paid-ads-engine", part: 4, name: "Paid Ads Engine",
  leak: "Ad spend wasted by slow follow-up and weak creative",
  stat: { num: 45.5, dec: 2, prefix: "$", label: "average Meta cost per lead for local service businesses.", src: "Ryze 2026 benchmark · range roughly $25–120 by vertical" },
  open: "Your ads aren't the problem. What happens after the click is.",
  what: ["Meta and Google campaigns set up and managed", "AI-produced ad creative in volume", "Instant lead response and reporting tied to booked jobs"],
  pipe: ["Creative tested", "Lead comes in", "Answered in seconds", "Booked + tracked"],
  inds: ["roofing", "hvac", "plumbing", "medspa", "dental", "boats"],
  demo: { kind: "ads", metric: "Spend tied to booked {unit}s" },
  calc: { inputs: [
      { k: "spend", label: "Ad spend per month", min: 300, max: 30000, step: 100, def: 3000, fmt: "$" },
      { k: "cpl", label: "Cost per lead", min: 10, max: 250, def: 45, fmt: "$" },
      { k: "un", label: "Leads never reached", min: 5, max: 80, def: 35, fmt: "%" } ],
    out: function (v) { return { big: $(v.spend * v.un / 100), label: "of your monthly ad budget buying leads nobody talks to", sub: N(v.spend / v.cpl) + " leads a month · " + N(v.spend / v.cpl * v.un / 100) + " never reached" }; } },
  say: "We don't just run ads. We make sure every lead from them gets answered in seconds and we show you the dollars that came back.",
  numbers: "Local service businesses average around $45.50 per lead on Meta (Ryze 2026 benchmark), ranging about $25–120 by vertical. A lead that doesn't get answered is wasted spend — which is why this pairs with Speed-to-Lead."
},
{
  n: 16, slug: "social-content-engine", part: 4, name: "Social Content Engine",
  leak: "Inconsistent or dead social presence",
  stat: { num: 93, suffix: "%", label: "of consumers prefer businesses that look active online.", src: "BrightLocal 2026, as cited by Apaya" },
  open: "A dead social page looks like a closed business.",
  what: ["Content plan, short-form video and captions in your voice", "Built from real photos and video of your business", "You approve before anything publishes"],
  pipe: ["Your real footage", "AI drafts the week", "You approve", "Scheduled"],
  inds: ["boats", "restaurant", "medspa", "dental", "roofing"],
  demo: { kind: "calendar", metric: "A full week, approved in minutes" },
  calc: { inputs: [
      { k: "posts", label: "Posts per week you want live", min: 1, max: 14, def: 5 },
      { k: "mins", label: "Minutes each takes you today", min: 10, max: 120, step: 5, def: 45, fmt: " min" },
      { k: "rate", label: "What your hour is worth", min: 25, max: 400, step: 5, def: 100, fmt: "$" } ],
    out: function (v) { var h = v.posts * v.mins / 60 * 4.33; return { big: N(h) + " hrs", label: "a month you stop spending on posting", sub: "Worth " + $(h * v.rate) + " of your time — and the page stays alive" }; } },
  say: "We keep your page alive with real content from your business without you having to think about it.",
  numbers: "93% of consumers prefer businesses that look active online (BrightLocal 2026, as cited by Apaya). Honest caveat: audiences notice low-effort AI content, so the system uses real photos and video from the business."
},
{
  n: 17, slug: "outbound-appointment-setting", part: 4, name: "Outbound Email & AI Appointment Setting",
  leak: "No proactive pipeline",
  stat: { text: "24/7", label: "A sales rep that finds prospects, writes, follows up and books — and never sleeps.", src: "" },
  open: "Referrals are great. They're also not a pipeline.",
  what: ["Finds the businesses you actually want as customers", "Writes personalized emails and handles replies", "Books the meeting — a human reviews anything sensitive"],
  pipe: ["Targets found", "Personal email", "Reply handled", "Meeting booked"],
  inds: ["b2b", "realestate", "roofing", "hvac"],
  demo: { kind: "email", metric: "Meetings on the calendar, not referrals" },
  calc: { inputs: [
      { k: "emails", label: "Prospects contacted per month", min: 100, max: 10000, step: 100, def: 1500 },
      { k: "reply", label: "Reply rate", min: 0.5, max: 8, step: 0.5, def: 2, fmt: "%" },
      { k: "meet", label: "Replies that become meetings", min: 5, max: 60, def: 30, fmt: "%" },
      { k: "value", label: "Average {unit} value", min: 500, max: 100000, step: 500, def: 4800, fmt: "$" } ],
    out: function (v) { var m = v.emails * v.reply / 100 * v.meet / 100; return { big: N(m), label: "sales meetings a month you didn't have to chase", sub: "Close 1 in 4: " + $(m * 0.25 * v.value) + " in new accounts" }; } },
  say: "This is a sales rep that never sleeps. It finds your ideal customers, reaches out and books the meeting.",
  numbers: "Cold email reply rates sit in the low single digits (Mailshake), so the value comes from volume plus good targeting plus deliverability. Deliverability and list quality are where AI outreach quietly fails. Email follows CAN-SPAM: honest headers, physical address, working opt-out."
},
{
  n: 18, slug: "conversion-website", part: 4, name: "Conversion Website",
  leak: "A site that looks fine and converts nothing",
  stat: { text: "2–3%", label: "of visitors become leads on most small-business websites.", src: "Commonly cited" },
  open: "If your website doesn't make the phone ring, it's a brochure.",
  what: ["Fast, mobile-first site built to produce calls and bookings", "Receptionist, chat and tracking wired in", "The front door every other system sends people through"],
  pipe: ["Old brochure site", "Rebuilt to convert", "Chat + call wired in", "Visitors become bookings"],
  inds: ["plumbing", "hvac", "roofing", "medspa", "dental", "boats", "restaurant"],
  demo: { kind: "site", metric: "Same traffic, more bookings" },
  calc: { inputs: [
      { k: "visits", label: "Website visitors per month", min: 100, max: 20000, step: 100, def: 1500 },
      { k: "now", label: "Convert today", min: 0.5, max: 10, step: 0.5, def: 2.5, fmt: "%" },
      { k: "next", label: "After the rebuild", min: 1, max: 15, step: 0.5, def: 5, fmt: "%" },
      { k: "value", label: "Average {unit} value", min: 50, max: 15000, step: 50, def: 1200, fmt: "$" } ],
    out: function (v) { var e = Math.max(0, v.visits * (v.next - v.now) / 100); return { big: "+" + N(e), label: "more leads a month from the same traffic", sub: "If 1 in 3 books: " + $(e / 3 * v.value) + " a month" }; } },
  say: "If your website doesn't make the phone ring, it's a brochure. We build it to book customers.",
  numbers: "Most small-business sites convert only a few percent of visitors into leads (commonly cited 2–3%). A weak website wastes every other system on the list."
},
/* ───────────── PART 5 ───────────── */
{
  n: 19, slug: "invoice-chasing", part: 5, name: "Invoice & Payment Chasing",
  leak: "Cash stuck in unpaid invoices",
  stat: { num: 17500, prefix: "$", label: "average unpaid invoices at the 56% of US small businesses that have them.", src: "Intuit QuickBooks, 2025" },
  open: "How much money are you owed right now? Exactly.",
  what: ["Invoice reminders by text and email", "One-tap pay links", "Polite escalation that stops the second payment lands"],
  pipe: ["Invoice due", "Friendly reminder", "Pay link tapped", "Paid — sequence stops"],
  inds: ["roofing", "hvac", "plumbing", "b2b", "dental"],
  demo: { kind: "sms", metric: "Paid, with zero awkward emails", script: [
    ["sys", "Invoice #1042 · due today"], ["pipe", 0], ["pipe", 1],
    ["out", "Hi {cust}, friendly reminder from {biz}: invoice #1042 is due today. Pay in one tap: pay.link/1042"],
    ["wait", 800], ["sys", "3 days later · unpaid"],
    ["out", "Hi {cust}, just making sure this didn't get buried. Here's that link again: pay.link/1042"],
    ["in", "Thanks for the nudge — paying now"], ["pipe", 2], ["wait", 500], ["pipe", 3],
    ["card", { t: "Payment received", l: ["Invoice #1042 · paid in full", "Reminders stopped automatically"] }],
    ["metric", "Collected without a single awkward call"]
  ] },
  calc: { inputs: [
      { k: "inv", label: "Invoiced per month", min: 2000, max: 500000, step: 1000, def: 60000, fmt: "$" },
      { k: "days", label: "Days faster you get paid", min: 1, max: 30, def: 8 } ],
    out: function (v) { return { big: $(v.inv / 30 * v.days), label: "more cash in the bank instead of in someone's inbox", sub: "Getting paid " + v.days + " days sooner on " + $(v.inv) + " a month" }; } },
  say: "How much money is sitting in unpaid invoices right now? This gets it moving without you sending a single awkward email.",
  numbers: "Intuit QuickBooks 2025: 56% of US small businesses had unpaid invoices, averaging $17,500 each. Xero data puts the typical wait around 29 days, with payments about 8.5 days late in mid-2026. Online pay links and reminders get invoices paid faster."
},
{
  n: 20, slug: "money-dashboard", part: 5, name: "Money Dashboard (ROI Tracking)",
  leak: "Not knowing what's working",
  stat: { text: "Every $", label: "traced back to the system that made it. Owners cancel what they can't see.", src: "" },
  open: "You're paying for marketing. Can you tell me what it made you?",
  what: ["Live view of calls answered, leads captured, appointments booked", "Revenue each system brought in, in dollars", "Ask it questions about your own numbers"],
  pipe: ["Calls + leads logged", "Bookings matched", "Revenue attributed", "You see it daily"],
  inds: ["plumbing", "hvac", "roofing", "medspa", "dental", "boats", "restaurant", "b2b"],
  demo: { kind: "dash", metric: "Proof, in dollars, every day" },
  calc: null,
  say: "You'll see exactly what each system made you, in dollars, every day.",
  numbers: "No external stat — this is the proof layer. It makes every other system provable, which is why every client gets it."
},
{
  n: 21, slug: "internal-ai-operator", part: 5, name: "Internal AI Operator",
  leak: "The owner stuck doing admin",
  stat: { text: "1", label: "bottleneck in most small businesses: the owner.", src: "" },
  open: "You don't have a staffing problem. You're the bottleneck.",
  what: ["Answers staff questions straight from your SOPs", "Summarizes calls, updates the CRM, drafts follow-ups", "Texts you only when something needs your decision"],
  pipe: ["Question or task", "AI checks your SOPs", "Handles it", "Pings you only if needed"],
  inds: ["plumbing", "hvac", "roofing", "medspa", "dental", "realestate", "b2b"],
  demo: { kind: "ops", metric: "Admin handled · 1 decision for you" },
  calc: { inputs: [
      { k: "hrs", label: "Hours a week you spend on admin", min: 2, max: 40, def: 12, fmt: " hr" },
      { k: "pct", label: "That an operator can take", min: 10, max: 80, def: 40, fmt: "%" },
      { k: "rate", label: "What your hour is worth", min: 25, max: 500, step: 5, def: 150, fmt: "$" } ],
    out: function (v) { var h = v.hrs * v.pct / 100 * 4.33; return { big: N(h) + " hrs", label: "a month back for the work only you can do", sub: "Worth " + $(h * v.rate) + " of owner time" }; } },
  say: "This is a chief of staff that handles the admin and tells you only what needs you.",
  numbers: "No external stat. Best for owner-operators with a small team, firms with a growing CRM, any business with repeatable admin."
},
{
  n: 22, slug: "custom-builds", part: 5, name: "Custom Builds",
  leak: "Anything off the menu",
  stat: { text: "Off-menu", label: "The problem you think nobody can solve. If it can be built, we build it.", src: "" },
  open: "Tell me the problem you think nobody can solve.",
  what: ["Scoped, custom systems for bigger accounts", "Multi-location ops, wholesale ordering, inventory, lead engines", "Integrated with the software you already run"],
  pipe: ["Map the workflow", "Scope the build", "Wire into your tools", "Live + measured"],
  inds: ["b2b", "realestate", "boats", "medspa", "roofing"],
  demo: { kind: "blueprint", metric: "One system, built around how you work" },
  calc: null,
  say: "If you have a problem you think nobody can solve, bring it to us. If it can be built, we build it.",
  numbers: "No external stat. For accounts with real revenue and a specific operational problem: multi-location operations, wholesale ordering and inventory, lead engines, custom dashboards, real-estate walkthrough tools, integrations."
}
];

window.NM_RULES = [
  "No guaranteed results. Say “industry data shows” and “here's what to measure.”",
  "Most numbers come from vendor blogs and secondary sources — directional. Swap in the owner's own numbers.",
  "Texts and AI calls need consent, disclosure and opt-out. We don't cold-text or cold-call with AI.",
  "Email outreach follows CAN-SPAM. Healthcare / med-spa messaging: check HIPAA and the BAA first."
];
