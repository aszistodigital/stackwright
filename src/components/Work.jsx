import { useRef, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { SectionLabel } from './Primitives';
import { ArrowRight } from './Icons';
import AgentChat from './AgentChat';

const DRIVE_URL = 'https://drive.google.com/drive/folders/1ixxwln8jrgDbadr2MzF8p-Gx5CBli_XS?usp=sharing';

// The lead project. Screenshots use fictional sample data only.
const lead = {
  kicker: 'Custom tool with AI / The Marketing Department (TMD)',
  title: 'The time tracker that flags the overrun before the invoice.',
  steps: [
    ['The problem', 'An agency running several clients at once needs to know where the hours are going while there is still time to act on it, not at the end of the month.'],
    ['What I built', 'A team time tracker built with Claude and connected to GitHub Issues. Time is logged against a client, a task, or an issue. Team members can paste an end-of-day note and AI drafts the time entries, then a person checks them before anything is saved.'],
    ['What changed', 'Issues that go over their dedicated hours are flagged early. Hours by client and by person are already totaled when it is time to report or bill, so both go faster.'],
  ],
  shots: [
    { src: '/work/time-tracker-dashboard.jpg', width: 1800, height: 1266, alt: "Time tracker dashboard with the week's hours by client and an alert showing two issues over their dedicated hours", caption: 'The dashboard, with two issues flagged over their hours' },
    { src: '/work/time-tracker-tasks.jpg', width: 1800, height: 1266, alt: 'Tasks screen where Claude flags a possible duplicate task, two tasks over their estimate, and a new task filed under the wrong project', caption: 'Claude checks tasks for duplicates, overruns, and the wrong project. A person decides.' },
    { src: '/work/time-tracker-reports.jpg', width: 1400, height: 984, alt: 'Time tracker report showing hours by client for the month', caption: 'Hours by client, ready for billing' },
    { src: '/work/time-tracker-timesheets.jpg', width: 1400, height: 984, alt: 'Weekly timesheet listing daily entries and one entry that still needs a client or task', caption: 'Weekly timesheets that show what is missing' },
  ],
};

// The first two slides are the real page design with made-up content. The third is
// the real run history.
const brief = {
  kicker: 'AI agent / RomandaMedia team',
  title: 'A morning brief for the whole team, ready before the day starts.',
  steps: [
    ['The problem', 'The day starts in six places: Slack, Gmail, Asana, Google Calendar, HubSpot, and AskElephant. Things get missed in between.'],
    ['What I built', 'A scheduled Claude routine that reads all six every weekday morning and writes one page per person: what is on today, what to do first, what is already prepared, and who they are waiting on.'],
    ['The guardrail', 'It may change one thing, which is the brief page. Everywhere else is read only: no sending, posting, editing, or deleting. It also lists what it could not check.'],
  ],
  stat: ['26', 'weekday runs in a row on my own copy, November 9 to December 14, 2026'],
  shots: [
    { src: '/work/team-brief-today.jpg', width: 1800, height: 1266, alt: "Morning brief page showing today's calendar, upcoming dates, and assigned work with the next step for each", caption: 'Today, and what is assigned to you' },
    { src: '/work/team-brief-do-first.jpg', width: 1800, height: 1266, alt: 'Morning brief page ranking what to do first, then what is waiting on someone else and what was not covered', caption: 'What to do first, who you are waiting on, and what it could not check' },
    { src: '/work/team-brief-runs.jpg', width: 1400, height: 985, alt: 'The instruction that keeps the brief read only, above a run history with one run every weekday', caption: 'The read-only rule and the weekday run history' },
  ],
};

// Real screenshots. The client name, contacts, and conversion rates are cropped out,
// and the program name and dollar amounts are blurred.
const ghl = {
  kicker: 'GoHighLevel / CRM and automation',
  title: 'The GoHighLevel rescue',
  sub: 'And lead follow-up that sorts itself.',
  steps: [
    ['The problem', 'An agency had two failed buildouts, one half-finished migration, and a team that had stopped using the tool because nothing worked the way it was supposed to.'],
    ['What I rebuilt', 'CRM logic, pipelines, email and SMS, client onboarding, and reporting, with AI-assisted lead qualification on top. The team is back in the tool and the automation is running.'],
    ['The follow-up', 'For a coaching company, each new lead is tagged, sorted by readiness, and sent its own email path.'],
  ],
  stat: ['18 months', 'of paying for it before the system actually worked'],
  shots: [
    { src: '/work/ghl-pipelines.jpg', width: 1440, height: 826, phone: [860, 1461], alt: 'GoHighLevel dashboard with two sales pipelines, showing how many leads reach each stage', caption: 'Two pipelines, with every lead counted at each stage' },
    { src: '/work/ghl-follow-up.jpg', width: 1598, height: 917, phone: [860, 1461], alt: 'GoHighLevel workflow that branches leads by readiness into separate email sequences', caption: 'The follow-up workflow, with a path for each readiness level' },
  ],
};

// The client is not named, so this shows the rebuild itself instead of their pages.
const flow = [
  ['Positioning', 'A cleaner message'],
  ['Targeting', 'A tighter audience'],
  ['Conversion', 'Steps in a better order'],
  ['Follow-up', 'Automated, so no lead is dropped'],
];

const CampaignFlow = () => (
  <div className="remade">
    <p>What we rebuilt</p>
    <ol>{flow.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}</ol>
    <p>Then it feeds the next campaign.</p>
  </div>
);

const projects = [
  {
    kicker: 'AI agents / VA+',
    title: 'Manny, Petey, and Missy',
    sub: 'From sales call to proposal to playbook.',
    Media: AgentChat,
    body: [
      'I set the strategy and wrote the brief for three ChatGPT agents that hand work to each other. A teammate built them from it and reported to me.',
      'Manny turns a sales call into notes, action items, and a handoff. Petey turns the handoff into a proposal. Missy builds the marketing playbook once the proposal is approved.',
      'I also wrote the guide the team follows: review one output before you call the next agent. Nothing goes to a client without a person.',
    ],
    stat: ['3 agents', 'that draft. A person checks every step.'],
  },
  {
    kicker: 'Campaign architecture / Six-year client',
    title: 'Same core offer. A campaign that finally compounded.',
    Media: CampaignFlow,
    body: [
      'A founder had been running the same core offer for six years. The infrastructure was stable. The marketing was not compounding.',
      'We rebuilt the campaign: cleaner positioning, tighter targeting, better conversion sequencing, and automated follow-up so leads stopped falling through the cracks. The engagement is still ongoing.',
    ],
    stat: ['$405K', 'in tracked campaign revenue across 12 months'],
  },
];

const builds = [
  { name: 'Three sales agents for Sentry IT', tools: 'ChatGPT agents, Outlook, SharePoint',
    site: 'sentryitgroup.com',
    text: 'Built for Marlon at Sentry IT: a briefing before every external meeting, follow-up drafts every day, and a market brief every Monday. Marlon reviews and sends.',
    imgs: [
      { src: '/work/sentry-guide.jpg', full: '/work/sentry-guide-full.jpg', width: 1536, height: 960, at: '0 0', alt: 'AI Agent Operating Guide for Sentry IT, with a table of the meeting prep, follow-up, and market research agents' },
      { src: '/work/sentry-chat.jpg', full: '/work/sentry-chat-full.jpg', width: 1112, height: 695, alt: 'Chat where Trixie shares the Sentry IT agents plan and Marlon replies: approved, yes please' },
    ] },
  { name: 'AI resume screening', tools: 'n8n, OpenAI, Monday.com',
    text: 'Scores every applicant against one rubric. Mid-range scores go to a person for review instead of being rejected.',
    imgs: [{ src: '/work/resume-screening.jpg', width: 1770, height: 1035, alt: 'n8n workflow that reads each resume, scores it with AI, and routes it by score' }] },
  { name: 'Store, subscription, and community automation', tools: 'Shopify, Appstle, Skool, n8n',
    text: 'Connects purchase, subscription, and member access so the team stops moving data by hand.',
    imgs: [{ src: '/work/store-automation.jpg', width: 1290, height: 710, at: '0 0', alt: 'n8n workflow that invites new subscribers to Skool and logs cancelled subscriptions' }] },
  { name: 'Deadline and priority system', tools: 'Monday.com, Slack',
    text: '16 automations for start, revision, and due date alerts, so work is tracked in one place instead of in chat threads.',
    imgs: [{ src: '/work/deadline-system.jpg', width: 1140, height: 985, alt: 'Written guide inside Monday.com explaining the creative pipeline, its intake form, and when each person is notified' }] },
];

const Pic = ({ src, full = src, alt, width, height, at }) => (
  <a className="pic" href={full} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${alt}`}>
    <img src={src} alt={alt} width={width} height={height} style={at && { objectPosition: at }} loading="lazy" decoding="async" />
  </a>
);

const Steps = ({ items }) => (
  <dl className="work-steps">
    {items.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
  </dl>
);

const Stat = ({ stat }) => <div className="work-stat"><b>{stat[0]}</b><span>{stat[1]}</span></div>;

// Phones get the tool's own mobile layout, so the screenshots stay readable.
const Shot = ({ src, alt, caption, width, height, eager, phone = [860, 1876] }) => (
  <figure className="work-shot">
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${caption}`}>
      <picture>
        <source media="(max-width: 700px)" srcSet={src.replace('.jpg', '-phone.jpg')} width={phone[0]} height={phone[1]} />
        <img src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </picture>
    </a>
    <figcaption>{caption}</figcaption>
  </figure>
);

// Swipe on a phone or trackpad, or use the arrows. The browser does the scrolling.
const Gallery = ({ shots, label, near }) => {
  const strip = useRef(null);
  const [at, setAt] = useState(0);
  const step = () => strip.current.children[1].offsetLeft - strip.current.children[0].offsetLeft;
  // Read the position once the strip settles, so quick clicks on an arrow all count.
  const settle = useRef(0);
  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const el = strip.current;
      if (!el) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      setAt(atEnd ? shots.length - 1 : Math.round(el.scrollLeft / step()));
    }, 120);
  };
  const go = (i) => {
    setAt(i);
    strip.current.scrollTo({
      left: i * step(),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };
  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="work-gallery" ref={strip} onScroll={onScroll}>
        {shots.map((shot) => <Shot key={shot.src} {...shot} eager={near} />)}
      </div>
      <div className="work-nav">
        <button type="button" aria-label="Previous screenshot" disabled={at === 0} onClick={() => go(at - 1)}>
          <ArrowRight size={18} strokeWidth={1.6} style={{ transform: 'rotate(180deg)' }} />
        </button>
        <button type="button" aria-label="Next screenshot" disabled={at === shots.length - 1} onClick={() => go(at + 1)}>
          <ArrowRight size={18} strokeWidth={1.6} />
        </button>
        <span aria-live="polite">{at + 1} of {shots.length}</span>
      </div>
    </div>
  );
};

export default function Work() {
  const [ref, visible] = useInView({ threshold: 0.02 });
  const [ref2, visible2] = useInView({ threshold: 0.05 });
  const [ref3, visible3] = useInView();
  const r  = (d) => `reveal ${d} ${visible  ? 'in' : ''}`;
  const r2 = (d) => `reveal ${d} ${visible2 ? 'in' : ''}`;
  const r3 = (d) => `reveal ${d} ${visible3 ? 'in' : ''}`;

  return (
    <section id="work" ref={ref} style={{
      background: 'var(--bg-warm)', borderTop: '1px solid var(--border)',
      padding: 'var(--section-spacing-large) max(1.5rem,6vw)',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        <div style={{ maxWidth: 720, marginBottom: 'clamp(2.5rem,5vw,4rem)' }}>
          <SectionLabel className={r('d1')}>Work</SectionLabel>
          <h2 className={`h2 h2-lg ${r('d2')}`} style={{ marginBottom: '1.25rem' }}>What the work actually looks like.</h2>
          <p className={r('d3')} style={{ fontSize: 'clamp(0.95rem,1.2vw,1.05rem)', lineHeight: 1.75, color: 'var(--ink-2)', margin: 0 }}>
            AI builds, campaigns, and rescues. Some clients are named, some are not, and that is on purpose.
          </p>
        </div>

        {/* Lead project */}
        <article className={`work-lead ${r('d3')}`}>
          <div className="work-lead-copy">
            <div className="work-kicker">{lead.kicker}</div>
            <h3 className="work-h3 work-h3-lead">{lead.title}</h3>
            <Steps items={lead.steps} />
          </div>
          <div className="work-lead-media">
            <Gallery shots={lead.shots} label="Time tracker screenshots" near={visible} />
            <p className="work-note">Screenshots show fictional sample data.</p>
          </div>
        </article>

        {/* Morning brief */}
        <article className={`work-lead work-brief ${r('d4')}`}>
          <div className="work-lead-media">
            <Gallery shots={brief.shots} label="Morning brief screenshots" near={visible} />
            <p className="work-note">The first two show made-up sample data. The third is the real run history.</p>
          </div>
          <div className="work-lead-copy">
            <div className="work-kicker">{brief.kicker}</div>
            <h3 className="work-h3 work-h3-lead">{brief.title}</h3>
            <Steps items={brief.steps} />
            <Stat stat={brief.stat} />
          </div>
        </article>

        {/* Case studies */}
        <div ref={ref2} className={`work-grid ${r2('d1')}`}>
          {projects.map((p) => (
            <article key={p.title} className="work-card">
              {p.Media && <div className="work-media"><p.Media /></div>}
              <div className="work-kicker">{p.kicker}</div>
              <h3 className="work-h3">{p.title}{p.sub && <span>{p.sub}</span>}</h3>
              {p.body.map((t) => <p key={t}>{t}</p>)}
              <Stat stat={p.stat} />
            </article>
          ))}
        </div>

        {/* GoHighLevel */}
        <article className={`work-lead work-after ${r2('d2')}`}>
          <div className="work-lead-copy">
            <div className="work-kicker">{ghl.kicker}</div>
            <h3 className="work-h3 work-h3-lead">{ghl.title}<span>{ghl.sub}</span></h3>
            <Steps items={ghl.steps} />
            <Stat stat={ghl.stat} />
          </div>
          <div className="work-lead-media">
            <Gallery shots={ghl.shots} label="GoHighLevel screenshots" near={visible2} />
            <p className="work-note">From the coaching company&apos;s account. Names and dollar amounts are hidden.</p>
          </div>
        </article>

        {/* Smaller builds */}
        <div ref={ref3} className={r3('d1')} style={{ marginTop: 'clamp(3rem,5vw,4.5rem)' }}>
          <h3 className="work-h3" style={{ marginBottom: '1.5rem' }}>More AI and automation builds</h3>
          <ul className="tiles">
            {builds.map(({ name, text, tools, imgs, site }) => (
              <li key={name} className={imgs.length > 1 ? 'tile-wide' : undefined}>
                <div className="tile-shots">{imgs.map((img) => <div key={img.src} className="tile-media"><Pic {...img} /></div>)}</div>
                <h4>{name}</h4>
                <p>{text}</p>
                <small>{tools}{site && <> / <a href={`https://www.${site}/`} target="_blank" rel="noopener noreferrer">{site}</a></>}</small>
              </li>
            ))}
            <li>
              <a className="tile-more" href={DRIVE_URL} target="_blank" rel="noopener noreferrer">
                More samples in Google Drive <ArrowRight size={20} strokeWidth={1.6} />
              </a>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
