import { useInView } from '../hooks/useInView';
import { SectionLabel } from './Primitives';

// How every agent runs. The third step is the point of the whole section.
const flow = [
  ['Something happens', 'A call ends, a lead comes in, a report is due.'],
  ['The agent drafts', 'A brief, a reply, a summary. If something is missing, it says so.'],
  ['A person decides', 'Someone on your team approves it, edits it, or stops it.'],
  ['The work moves', 'Without waiting on you to push it.'],
];

const cards = [
  {
    title: 'One owner for AI',
    body: 'Someone has to decide which tools stay, which workflows come first, what data AI can touch, and what stays human. I own that roadmap, so AI stops being everyone\'s side experiment.',
  },
  {
    title: 'AI agents that earn their keep',
    body: 'Meeting prep, follow-up, lead qualification, content, reporting, and internal decision support. Every agent and workflow I build has a clear job, a clear owner, and a clear off-switch.',
  },
  {
    title: 'Guardrails before scale',
    body: 'Agents draft, people decide. Nothing reaches a client without a human review, edge cases go to a person, and when the data is missing the system says so instead of guessing.',
  },
  {
    title: 'Automation your team can maintain',
    body: 'GoHighLevel, n8n, and the tools you already pay for, connected and kept clean as you scale. Full buildouts, migrations, and rescue jobs, documented so your team can run them without me.',
  },
];

export default function AutomationSection() {
  const [ref, visible] = useInView({ threshold: 0.05 });
  const [ref2, visible2] = useInView({ threshold: 0.3 });
  const [ref3, visible3] = useInView();
  const r  = (d) => `reveal ${d} ${visible  ? 'in' : ''}`;
  const r3 = (d) => `reveal ${d} ${visible3 ? 'in' : ''}`;

  return (
    <section id="ai" ref={ref} className="sec sec-ink">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <SectionLabel className={r('d1')}>Fractional Chief AI Officer</SectionLabel>
            <h2 className={`h2 ${r('d2')}`}>AI is not a feature. <em>It is how the business runs.</em></h2>
          </div>
          <div className={`sec-text ${r('d3')}`}>
            <p>
              Most founders have already bought the AI. The team has the subscriptions, someone stitched together a few automations, GoHighLevel is half set up, and the work still gets done by hand because nobody trusts the output. That is more tools, not more capacity.
            </p>
            <p>
              As your fractional Chief AI Officer, I treat AI as structure, not as a project. Every engagement looks at three things: where your team is doing work a system should be doing, where AI can take on the repetitive judgment calls that are eating your founder hours, and who checks the output before it reaches a client.
            </p>
          </div>
        </div>

        <ol ref={ref2} className={`flow ${visible2 ? 'is-in' : ''}`}>
          {flow.map(([title, text], i) => (
            <li key={title} className={i === 2 ? 'flow-key' : ''} style={{ '--i': i }}>
              <b>{title}</b><span>{text}</span>
            </li>
          ))}
        </ol>

        <div ref={ref3} className="ai-grid">
          {cards.map((card, i) => (
            <div key={card.title} className={`ai-card ${r3(`d${i + 1}`)}`}>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>

        <p className={`ai-note ${r3('d5')}`}>
          I do not sell AI as a product. I build it as part of the operating system. If AI is not the right answer for your bottleneck, I will tell you.
        </p>
      </div>
    </section>
  );
}
