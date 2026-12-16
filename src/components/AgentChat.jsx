import { useState } from 'react';

// A mockup, not a screenshot. The prompts and outputs follow the operating guide
// I wrote for these agents. The client is made up.
const agents = [
  {
    name: 'Manny', job: 'Call to handoff',
    ask: 'Please process the transcript from the Northwind discovery call.',
    file: 'northwind-call.vtt',
    intro: 'Here is what I pulled from the call.',
    rows: [
      ['Decided', 'Social posts and one monthly email.'],
      ['Action items', '4 tasks, with owners and dates.'],
      ['Fit', 'Strong. Good to move to a proposal.'],
      ['Unknown', 'Ad budget. Ask before you quote.'],
    ],
    out: 'northwind_Petey_handoff.zip',
  },
  {
    name: 'Petey', job: 'Handoff to proposal',
    ask: "Use the Manny handoff in this project's sources to generate the standard proposal for this client.",
    intro: 'The proposal draft for Northwind Bakery is ready to review.',
    rows: [
      ['Scope', 'Social posts, one monthly email, a monthly report.'],
      ['Timeline', 'Setup in week 1, first posts in week 2.'],
      ['Left blank', 'Ad budget. The handoff marks it as unknown.'],
    ],
    end: 'Tell me what to change, one request at a time.',
  },
  {
    name: 'Missy', job: 'Proposal to playbook',
    ask: 'Please build the marketing playbook using the Manny outputs in this project and the intake info below.',
    intro: 'The playbook draft is ready. All 15 parts are in this chat.',
    rows: [
      ['Audience', 'Local families who order ahead for weekends.'],
      ['Channels', 'Instagram, email, Google Business Profile.'],
      ['First 30 days', 'Photo day, welcome email, 12 posts.'],
    ],
    end: 'Review it here first. I make the Google Doc after you approve it.',
  },
];

export default function AgentChat() {
  const [on, setOn] = useState(0);
  return (
    <div className="gpt" role="group" aria-label="Mockup of three ChatGPT agents, with a made-up client">
      <div className="gpt-side">
        <span>Agents</span>
        {agents.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
            <i aria-hidden="true">{x.name[0]}</i><b>{x.name}</b><small>{x.job}</small>
          </button>
        ))}
      </div>
      <div className="gpt-main">
        {/* All three chats share one cell, so the height never jumps when you switch. */}
        <div className="gpt-chats" aria-live="polite">
          {agents.map((a, i) => (
            <div key={a.name} className={`gpt-chat ${i === on ? 'on' : ''}`} aria-hidden={i !== on}>
              <p className="gpt-ask">{a.file && <em>{a.file}</em>}<b>@{a.name}</b> {a.ask}</p>
              <p>{a.intro}</p>
              <dl>{a.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              {a.out && <p><em>{a.out}</em></p>}
              {a.end && <p>{a.end}</p>}
            </div>
          ))}
        </div>
        <div className="gpt-box" aria-hidden="true">Ask {agents[on].name}<span>&uarr;</span></div>
      </div>
    </div>
  );
}
