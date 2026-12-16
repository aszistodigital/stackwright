import { useInView } from '../hooks/useInView';
import { SectionLabel, CTAButton } from './Primitives';

export default function CTASection() {
  const [ref, visible] = useInView();
  const r = (d) => `reveal ${d} ${visible ? 'in' : ''}`;

  return (
    <section id="book-call" ref={ref} className="sec sec-warm">
      <div className="wrap sec-head sec-head-flush">
        <div>
          <SectionLabel className={r('d1')}>Ready to talk?</SectionLabel>
          <h2 className={`h2 h2-lg ${r('d2')}`}>Relief doesn't happen just because someone was hired.</h2>
        </div>
        <div className={`sec-text ${r('d3')}`}>
          <p>
            Most founders have tried the hire. They brought someone in, handed over the login credentials, hoped it would help. It didn't. Not because the person was wrong, but because the problem wasn't a headcount problem.
          </p>
          <p>
            It was a structure problem. And putting AI on top of a structure problem just makes it move faster. I fix the structure, then build the AI on it.
          </p>
          <p>If your business is running through you instead of with you, that's the conversation worth having.</p>
          <div style={{ marginTop: '2.25rem' }}><CTAButton large>Book a Discovery Call</CTAButton></div>
        </div>
      </div>
    </section>
  );
}
