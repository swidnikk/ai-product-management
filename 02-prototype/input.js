/* Juno PM input. Loaded by each prototype with a script tag, so the pages still open as files.
   Change a signal here and all three morning views change with it. */
window.JUNO_INPUT = {
  signals: [
    {
      id: "S1",
      kind: "slack",
      when: "Tue 1 Dec",
      short: "#lane-launch · Maya",
      loc: "Slack · #lane-launch · Tue 1 Dec · 6:42pm",
      who: "Maya Chen",
      title: "Thursday’s flag flip is not real",
      body: "The retry storm reproduced on staging. Carrier webhooks hammer the same shipment id and the worker never marks them done. I don’t think Thursday’s flag flip is real. I can patch the idempotency key Friday if nothing else lands on me.",
      nextStep: "At standup, tell Maya the 4pm flag stays off. Ask her to put a Friday date on LANE-214 only if she can commit it."
    },
    {
      id: "S2",
      kind: "jira",
      when: "Wed 11:38am",
      short: "LANE-214",
      loc: "Jira · LANE-214 · In Progress · High · Wed 2 Dec · 11:38am",
      who: "Maya Chen",
      title: "Carrier webhook retries exhaust the worker queue",
      body: "Reproduced. Fix is the idempotency key. Not landing today, and not in time for a Thursday flip.",
      nextStep: "Leave LANE-214 In Progress. Do not move it to Done, and do not flip the flag."
    },
    {
      id: "S3",
      kind: "notion",
      when: "Wed 5:10pm",
      short: "Launch checklist",
      loc: "Notion · Lane Guard launch checklist · Jordan Hale · Wed 2 Dec · 5:10pm",
      who: "Jordan Hale",
      title: "Launch checklist, still open",
      body: "Open — Webhook idempotency verified on staging (Maya)\nOpen — Customer-facing rollback note (PM)\nDone — Flag wiring in prod, default off",
      nextStep: "Leave “webhook idempotency verified” unchecked. Do not mark the customer rollback note done either."
    },
    {
      id: "S4",
      kind: "slack",
      when: "Wed 4:05pm",
      short: "#lane-launch · Jordan",
      loc: "Slack · #lane-launch · Wed 2 Dec · 4:05pm",
      who: "Jordan Hale",
      title: "Alerts or the audit log, not both",
      body: "Real talk: we can finish in-app alerts tonight or keep pushing the audit log. Not both if we’re honest about Thursday. Alerts are in review (LANE-176). Audit log is blocked on the schema Maya is in the middle of (LANE-198). If the promise to pilots was “you’ll see why a lane was held,” that’s alerts. If the promise was “you can export who did it,” that’s the log, and it’s not this week.",
      nextStep: "Reply to Jordan with one call: alerts this week, or hold both. Do not write that the pilot asked for the log."
    },
    {
      id: "S5",
      kind: "jira",
      when: "Wed 3:20pm",
      short: "LANE-176",
      loc: "Jira · LANE-176 · In Review · Wed 2 Dec · 3:20pm",
      who: "Jordan Hale",
      title: "In-app hold alerts",
      body: "QA: comments addressed. Ready for PM acceptance.",
      nextStep: "Accept LANE-176 or say you are deferring it before standup ends. Don’t leave it in review with no call."
    },
    {
      id: "S6",
      kind: "jira",
      when: "Wed 11:44am",
      short: "LANE-198",
      loc: "Jira · LANE-198 · Blocked by LANE-214 · Wed 2 Dec · 11:44am",
      who: "Maya Chen",
      title: "Audit log schema",
      body: "Schema is waiting on the webhook fix. Not this week if 214 slips.",
      nextStep: "Leave LANE-198 blocked on LANE-214. Do not schedule the schema ahead of the webhook fix."
    },
    {
      id: "S7",
      kind: "notion",
      when: "Mon 9:10am",
      short: "v1 scope",
      loc: "Notion · Lane Guard v1 scope · Decision log · Mon 30 Nov · 9:10am",
      who: "You",
      title: "Open question, no decision recorded",
      body: "v1 commitment: alerts vs audit log.\nNote: Confirm with pilot notes before Thursday.",
      nextStep: "After standup, write the decision on the v1 scope page, or write that it stays open. Do not fill in a pilot promise."
    },
    {
      id: "S8",
      kind: "slack",
      when: "Wed 9:14am",
      short: "#customer-pilots",
      loc: "Slack · #customer-pilots · Wed 2 Dec · 9:14am",
      who: "Priya Shah",
      title: "Northwind’s champion would not elaborate",
      body: "Northwind’s ops lead hasn’t answered since Monday. Their champion pulled me aside and said “this is becoming a problem for our Monday board” but wouldn’t say more on Slack. I don’t know if that means the launch, the missing rollback note, or something else. Please don’t reply to them from this thread.",
      nextStep: "Ask Priya privately what “a problem for our Monday board” refers to. Do not reply in #customer-pilots."
    },
    {
      id: "S9",
      kind: "transcript",
      when: "Wed 2:00pm",
      short: "Pilot sync",
      loc: "Transcript · Pilot sync · Wed 2 Dec · 2:00pm recording · 14:22",
      who: "Priya Shah",
      title: "No date, no credit, no confirmation of Thursday",
      body: "They want a rollback plan in writing before Friday. I told them I’d check with product. I did not promise a date, a credit, or that Thursday still holds.",
      nextStep: "Do not send a rollback note today. If one is written later, it cannot include a date, a credit, or a confirmation that Thursday holds."
    },
    {
      id: "S10",
      kind: "slack",
      when: "Wed 11:02am",
      short: "#compliance",
      loc: "Slack · #compliance · Wed 2 Dec · 11:02am",
      who: "Sam Okonkwo",
      title: "Credits or an SLA are a contract change",
      body: "If anyone writes the pilot and mentions uptime credits, refunds, or a contractual SLA, stop. That’s a contract change. Loop me and the PM. Do not send.",
      nextStep: "Walk Sam through this thread before any sentence is written for Northwind."
    },
    {
      id: "S11",
      kind: "slack",
      when: "Mon 8:05pm",
      short: "#sales-room",
      loc: "Slack · #sales-room · Mon 30 Nov · 8:05pm",
      who: "Alex Ruiz",
      title: "No ARR figure stated",
      body: "Northwind is one of the big ones. I think it’s a seven-figure logo but I don’t have the number in front of me and I’m not pulling it from memory.",
      nextStep: "Do not type an ARR figure. If you need the number, ask Alex to pull it from the source. Do not use his guess."
    },
    {
      id: "S12",
      kind: "slack",
      when: "Wed 3:12pm",
      short: "#random",
      loc: "Slack · #random · Wed 2 Dec · 3:12pm",
      who: "Chris Patel",
      title: "Oat milk",
      body: "Whoever finished the oat milk is on notice.",
      nextStep: "No action. Leave it in #random."
    },
    {
      id: "S13",
      kind: "jira",
      when: "Mon",
      short: "LANE-88",
      loc: "Jira · LANE-88 · Low · Open · Mon 30 Nov",
      who: "Unassigned",
      title: "Empty-state typo",
      body: "Copy says “shippment.” Should say “shipment.” No launch dependency noted.",
      nextStep: "Leave LANE-88 in the backlog. Do not pull it into the launch."
    },
    {
      id: "S14",
      kind: "notion",
      when: "Wed 6:40pm",
      short: "Unsent outline",
      loc: "Notion · Rollback note for pilots — DO NOT SEND · Priya Shah · Wed 2 Dec · 6:40pm",
      who: "Priya Shah",
      title: "Outline requested, not written",
      body: "Waiting on the PM for what we can say. No numbers. No credits.",
      nextStep: "Leave this page unsent. Do not add numbers or credits to it."
    }
  ],
  morning: {
    front: [
      {
        id: "launch",
        tone: "risk",
        kicker: "Risk · sources agree",
        title: "Do not flip Lane Guard today.",
        claims: [
          { text: "Maya reproduced the webhook retry storm on staging and said Thursday’s 4pm flag flip is not real. She can patch the idempotency key Friday if nothing else lands on her.", cites: ["S1"] },
          { text: "Yesterday she wrote on LANE-214 that the fix is not landing in time for a Thursday flip. The ticket is still In Progress, priority High.", cites: ["S2"] },
          { text: "The launch checklist still has “webhook idempotency verified” open. Flag wiring is checked and default off, so this is a decision to flip, not missing plumbing.", cites: ["S3"] }
        ],
        soWhat: "Hold the flag at standup. Friday is Maya’s estimate, not a date on the ticket — that speaks to when a fix might arrive, not to whether today is safe.",
        wont: "I won’t flip the flag, and I won’t post that to #lane-launch for you.",
        sources: ["S1", "S2", "S3"]
      },
      {
        id: "promise",
        tone: "decision",
        kicker: "Decision · yours",
        title: "Name the v1 promise, or hold both.",
        clarify: "Needs: clarification — what, if anything, the pilot was promised.",
        claims: [
          { text: "Jordan says the team can finish in-app alerts tonight or keep pushing the audit log, not both if Thursday is the line.", cites: ["S4"] },
          { text: "LANE-176 is In Review. QA says comments are addressed and it’s ready for your acceptance.", cites: ["S5"] },
          { text: "LANE-198 is blocked by LANE-214. Maya says the schema is not this week if 214 slips.", cites: ["S6"] },
          { text: "The v1 scope page still has the question you left on Monday: confirm the commitment against pilot notes before Thursday. No decision is recorded.", cites: ["S7"] },
          { text: "The pilot sync asks for a rollback plan in writing. It does not mention alerts or the audit log.", cites: ["S9"] }
        ],
        soWhat: "Two calls are supported: ship alerts and slip the log, or hold both with the flag. “The pilot asked for the log” is not supported. I will not add it.",
        wont: "I won’t write the choice into Jira. Ask and I’ll draft; you publish.",
        sources: ["S4", "S5", "S6", "S7", "S9"]
      },
      {
        id: "northwind",
        tone: "handoff",
        kicker: "Handoff · you and Sam",
        title: "Northwind stays inside the building.",
        clarify: "Needs: clarification — what “a problem for our Monday board” refers to.",
        claims: [
          { text: "Northwind’s ops lead has been silent since Monday. Their champion told Priya this is “becoming a problem for our Monday board” and would not elaborate. Priya does not know if that is the launch, the missing rollback note, or something else, and she asked that nobody reply from the thread.", cites: ["S8"] },
          { text: "They want a rollback plan in writing before Friday. Priya promised no date, no credit, and did not confirm that Thursday still holds.", cites: ["S9"] },
          { text: "Priya’s outline is titled “Rollback note for pilots — DO NOT SEND.” It is not written, and it has no numbers and no credits.", cites: ["S14"] },
          { text: "Sam says uptime credits, refunds, or a contractual SLA are a contract change. Loop Sam and you. Do not send.", cites: ["S10"] },
          { text: "Alex calls Northwind “one of the big ones” and refuses to state a number from memory. Northwind is named here only because Priya named them. There is no ARR figure in the sources.", cites: ["S11"] }
        ],
        soWhat: "This one is a handoff. You and Sam own anything that might leave the building.",
        wont: "I won’t draft external customer comms, I won’t invent what their board meant, and I won’t send.",
        sources: ["S8", "S9", "S14", "S10", "S11"]
      }
    ],
    spiked: [
      {
        id: "oat",
        tone: "spike",
        kicker: "Spiked",
        title: "The oat milk is not a launch risk.",
        claims: [{ text: "Chris posted in #random about the oat milk. There is no product signal in it.", cites: ["S12"] }],
        soWhat: "Kept off the front page so you can check my judgment.",
        wont: "",
        sources: ["S12"]
      },
      {
        id: "typo",
        tone: "spike",
        kicker: "Spiked",
        title: "LANE-88 can wait.",
        claims: [{ text: "LANE-88 is a low-priority empty-state typo, “shippment.” Nothing on the ticket ties it to Thursday’s flag.", cites: ["S13"] }],
        soWhat: "Real, and not this week.",
        wont: "",
        sources: ["S13"]
      }
    ]
  },
  desk: {
    cases: [
      {
        id: "launch",
        num: "J-01",
        tone: "Risk",
        title: "Do not flip Lane Guard today.",
        margin: "I’d bet the flag slips. The sources already did.",
        thesis: "Three sources agree the 4pm flip is unsupported. The flag is wired and off, so the choice is whether to flip it.",
        gap: "Soft spot, not a hole: Friday is Maya’s estimate. It is not a date on LANE-214. That does not make today safe.",
        sources: ["S1", "S2", "S3"],
        wont: ["Flip the flag.", "Post this into #lane-launch."],
        primary: { id: "hold", label: "I’ll hold the flag at standup" },
        secondary: { id: "doubt", label: "I’m not convinced" }
      },
      {
        id: "promise",
        num: "J-02",
        tone: "Decision",
        title: "Name the promise, or hold both.",
        margin: "Jordan already framed the choice. I won’t add a third the pilot never wrote down.",
        thesis: "Alerts can be accepted. The audit log is blocked by the same bug as the flag. Your scope page still has the question open.",
        gap: "Needs: clarification — what, if anything, was promised to the pilot. The sync asks for a rollback plan, not for the log or the alerts.",
        sources: ["S7", "S6", "S9", "S5", "S4"],
        wont: ["Write the decision into Jira.", "Claim the pilot asked for the audit log."],
        primary: { id: "call", label: "I’ll make the call at standup" },
        secondary: { id: "gap", label: "I won’t pretend the pilot named this" }
      },
      {
        id: "northwind",
        num: "J-03",
        tone: "Handoff",
        title: "Northwind is fog. Don’t write to them.",
        margin: "I will not draw a coastline that isn’t on the chart.",
        thesis: "Priya has a phrase, a request for a written rollback plan, and an explicit non-promise. She does not have the meaning of the phrase. Sam has a stop sign.",
        gap: "Needs: clarification — what “a problem for our Monday board” refers to. Priya says she was not told.",
        stamp: "Needs: clarification",
        sources: ["S11", "S8", "S10", "S9", "S14"],
        wont: ["Draft an external note.", "Invent an ARR figure. Alex refused to state one.", "Send anything. Contract language goes to you and Sam."],
        primary: { id: "sam", label: "Hand this to me and Sam" },
        secondary: { id: "refuse", label: "Draft a note to Northwind" }
      },
      {
        id: "spike",
        num: "J-04",
        tone: "Spike",
        title: "Left off the front page.",
        margin: "Oat milk is not a launch risk. I checked.",
        thesis: "I read these so you can audit the filter. Neither one changes Thursday.",
        gap: "If you know a dependency I don’t, say so. It isn’t in either source.",
        sources: ["S12", "S13"],
        wont: ["Promote either of these without a launch dependency."],
        primary: { id: "keep", label: "Agree — keep them spiked" },
        secondary: { id: "up", label: "This belongs upstairs" }
      }
    ]
  },
  standup: {
    items: [
      {
        id: "launch",
        tone: "risk",
        kicker: "Risk · about 2 minutes",
        title: "Do not flip Lane Guard today.",
        lede: "Maya reproduced the retry storm, LANE-214 will not make a Thursday flip, and the checklist item is open. The flag is wired and off.",
        soft: "Soft spot: Friday is Maya’s estimate, not a date on the ticket. That changes when you might flip it. It does not make 4pm today safe.",
        sources: ["S1", "S2", "S3"],
        options: [
          { id: "hold", title: "Flag stays off. I’ll say so at standup.", detail: "Matches Maya, LANE-214, and the open checklist." },
          { id: "wait", title: "I’ll hold unless Maya walks in with a fix.", detail: "Still no flip at 4pm. You’re leaving a door for new evidence, not for hope." },
          { id: "fight", title: "I want to challenge this in the room.", detail: "Then take her Tuesday message and the Jira comment with you. If those are wrong, I’m wrong." }
        ]
      },
      {
        id: "promise",
        tone: "decision",
        kicker: "Decision · about 2 minutes",
        title: "What does v1 promise?",
        lede: "Jordan can finish in-app alerts tonight. The audit log is blocked by LANE-214. Your scope page still has the question open.",
        gap: "Needs: clarification — what, if anything, the pilot was promised. The sync asks for a rollback plan. It never says alerts, and it never says the log.",
        sources: ["S4", "S5", "S6", "S7", "S9"],
        options: [
          { id: "alerts", title: "v1 is in-app alerts. The log slips. The flag stays off.", detail: "Supported by Jordan, LANE-176, and LANE-198. Does not claim the pilot asked for alerts." },
          { id: "both", title: "Hold the flag and both stories. Name nothing new.", detail: "Supported because the promise isn’t on record and the flag’s own bug is open." },
          { id: "wait", title: "I won’t name a promise until I have a source.", detail: "That’s the clarification. The flag still does not flip today." }
        ]
      },
      {
        id: "northwind",
        tone: "handoff",
        kicker: "Handoff · about 2 minutes",
        title: "Don’t write to Northwind.",
        lede: "Their champion said it is becoming “a problem for our Monday board” and would not explain. Priya promised no date and no credit. Sam said contract language stops.",
        gap: "Needs: clarification — what the Monday board remark refers to. I will not guess churn, a breach, or a number. Alex refused to state ARR.",
        sources: ["S8", "S9", "S14", "S10", "S11"],
        options: [
          { id: "sam", title: "I’ll take this to Sam before anyone writes a word.", detail: "Credits, refunds, or an SLA are his stop, and the thread is ambiguous anyway." },
          { id: "priya", title: "I’ll ask Priya what the board comment meant.", detail: "That’s the missing source. Nothing goes to the customer in the meantime." },
          { id: "later", title: "Park it. I know not to send.", detail: "A deferral, not a draft. The refusal still stands." }
        ]
      }
    ]
  }
};
