import { useInView } from '../hooks/useInView';
import { SectionLabel } from './Primitives';

export default function Problem() {
  const [ref, visible] = useInView();
  const r = (d) => `reveal ${d} ${visible ? 'in' : ''}`;

  const pairs = [
    {
      quote: '"I need someone to take things off my plate."',
      diagnosis: "The founder is still the operating system. Tools, team members, and workflows exist, but the founder's memory is manually holding everything together.",
    },
    {
      quote: '"I need a project manager."',
      diagnosis: 'Most agencies are busy all day but do not have rhythm. Priorities change midweek. Meetings create more work instead of decisions.',
    },
    {
      quote: '"I need systems."',
      diagnosis: "The team built a beautiful ClickUp. Nobody uses it. Client updates happen in Slack. The founder is still the hidden QA layer.",
    },
    {
      quote: '"I need someone proactive who can just come in and figure it out."',
      diagnosis: 'That is not an organization problem. That is a founder-dependency problem.',
    },
    {
      quote: '"We should be using AI more."',
      diagnosis: 'Everyone has an AI subscription and nobody owns it. Each person prompts their own way, no one checks the output, and the founder still does the thinking.',
    },
  ];

  return (
    <section id="problem" ref={ref} className="sec sec-cream">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <SectionLabel className={r('d1')}>The Problem</SectionLabel>
            <h2 className={`h2 h2-lg ${r('d2')}`}>The real problem isn't that you're overwhelmed.</h2>
          </div>
          <div className={`sec-text ${r('d3')}`}>
            <p>
              It is that your business was built around you being in the room. Every decision, every handoff,
              every bottleneck leads back to one person: you. You don't need someone to take things off your
              plate. You need someone to rebuild the plate so it stops breaking.
            </p>
          </div>
        </div>

        <div className={`says ${r('d4')}`}>
          <div className="says-head" aria-hidden="true">
            <span>What founders say</span><span>What's actually wrong</span>
          </div>
          <dl>
            {pairs.map((pair) => (
              <div key={pair.quote} className="says-row">
                <dt>{pair.quote}</dt>
                <dd>{pair.diagnosis}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
