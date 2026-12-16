import { useInView } from '../hooks/useInView';
import { SectionLabel } from './Primitives';
import { HubIcon, ForkIcon, ForesightIcon } from './Icons';

const steps = [
  {
    title: 'Find where you are still the real system',
    body: "Within the first week, I identify where the business actually routes through you: who people go to when something is unclear, where decisions really get made, whether priorities live in the tool or in your DMs. A newer operator often does not see this until month three.",
    Icon: HubIcon,
  },
  {
    title: 'Separate the people problem from the structure problem',
    body: 'Most operators assume the team is dropping the ball. Most of the time the real issue is unclear ownership, no decision rights, or contradictory priorities from the founder. I do not rush to label anyone underperforming until I have looked at the environment they are operating inside.',
    Icon: ForkIcon,
  },
  {
    title: 'See the next bottleneck before it is visible',
    body: 'Before anything else, I am asking: if sales increase 20%, what breaks first? If you step away for two weeks, where does work stall? I have seen the same movie enough times to recognize the first ten minutes.',
    Icon: ForesightIcon,
  },
];

export default function HowIWork() {
  const [ref, visible] = useInView();
  const r = (d) => `reveal ${d} ${visible ? 'in' : ''}`;

  return (
    <section id="how-i-work" ref={ref} className="sec sec-warm">
      <div className="wrap how">
        <div className="how-intro">
          <SectionLabel className={r('d1')}>How I Work</SectionLabel>
          <h2 className={`h2 ${r('d2')}`}>I look at the operating model, not the task list.</h2>
          <div className={`sec-text ${r('d3')}`}>
            <p>
              You don't need another consultant who shows up, talks in frameworks, and hands you a deck. You need
              someone who can read what's actually happening inside your business and fix the thing that's breaking it.
            </p>
            <p>
              Every engagement starts with a diagnostic: what's the real constraint, where does execution actually break
              down, which work should AI take on and which should stay human, and what would need to be true for this
              business to run without you in every loop. Then we build for that. Not for a template. For your business.
            </p>
          </div>
          <figure className={`portrait ${r('d4')}`}>
            <img src="/trixie-portrait.jpg" alt="Trixie Shane Maningding" width={1000} height={1250} loading="lazy" decoding="async" />
            <figcaption><b>Trixie Shane Maningding</b>Fractional Chief AI Officer, Ops &amp; Marketing Lead</figcaption>
          </figure>
        </div>

        <div className="how-steps">
          {steps.map((s, i) => (
            <div key={s.title} className={`how-step ${r(`d${i + 2}`)}`}>
              <s.Icon size={30} />
              <div><h3>{s.title}</h3><p>{s.body}</p></div>
            </div>
          ))}
          <blockquote className={`how-quote ${r('d6')}`}>
            <p>"Being indispensable is not the same as being effective."</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
