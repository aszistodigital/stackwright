import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { SectionLabel } from './Primitives';

const services = [
  {
    label: 'AI & Automation',
    items: [
      { name: 'Fractional Chief AI Officer', detail: 'Owning AI inside your business: deciding where it belongs, which tools stay, what data it can touch, and what stays human. One person accountable for AI, without the full-time executive hire.' },
      { name: 'AI Agents and Assisted Workflows', detail: 'Agents and workflows for meeting prep, follow-up, market research, lead qualification, content, and reporting. Built around what the business actually needs, not the newest model release.' },
      { name: 'AI Guardrails and Human Review', detail: 'Agents draft, people decide. Setting the review steps, escalation rules, and off-switches so nothing reaches a client without someone on your team approving it.' },
      { name: 'AI Training and Team Adoption', detail: 'Plain-language operating guides, SOPs, and hands-on support so the team uses the agents the same way, and keeps using them after the first week.' },
      { name: 'GoHighLevel Buildouts, Migrations, and Optimization', detail: 'Full GHL environments built clean from the start: CRM hygiene, pipeline logic, funnel and email infrastructure, SMS and voice automation, membership and client portals. Rescue jobs for founders who bought GHL and never got it working.' },
      { name: 'Custom Automation Across CRM, Email, Scheduling, and Reporting', detail: 'Connecting the tools that should already talk to each other, so the handoffs stop falling through the cracks and the team stops doing manual work a system should handle.' },
      { name: 'Lead Capture, Nurture, and Conversion Automation', detail: 'Building the automation underneath your funnel: lead capture, follow-up sequences, and conversion logic that runs without someone manually managing each step.' },
      { name: 'Client Onboarding and Internal Operations Automation', detail: 'Automating intake, onboarding, approvals, reports, and handoffs that keep ending up on a human, then documenting it so the team can maintain it without outside help.' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { name: 'Fractional COO and Embedded Operations', detail: 'Acting as the operational lead inside your business: running team direction, setting decision authority, and making the business function without the founder in every loop.' },
      { name: 'Hiring, Onboarding, and Team Infrastructure', detail: 'Building the people systems that let a team grow without constant founder involvement, from job scoping and onboarding flows to role clarity and escalation design.' },
      { name: 'SOP Builds and Process Documentation', detail: 'Building operating infrastructure that the team actually uses, not just polished tools that live in a tab nobody opens.' },
      { name: 'Reporting and Performance Infrastructure', detail: 'Creating repeatable cadences for planning, reporting, handoffs, and decisions so the business stops rebuilding the machine every season.' },
      { name: 'Decision Authority and Escalation Design', detail: 'Clarifying who owns what, what requires founder input, and what should move without them, so the team stops routing everything back to one person.' },
    ],
  },
  {
    label: 'Marketing',
    items: [
      { name: 'Campaign Strategy and Execution', detail: 'Building and executing campaigns across channels, from strategy and offer architecture through to deployment and in-flight optimization.' },
      { name: 'Funnel and Offer Architecture', detail: 'Designing conversion infrastructure that compounds: positioning, sequencing, and the logic that turns attention into revenue.' },
      { name: 'Content Systems and Editorial Infrastructure', detail: 'Creating content plans and production systems that connect to business goals, not just filling a publishing calendar.' },
      { name: 'Positioning and Messaging Refinement', detail: 'Tightening how the business communicates its value, so the offer holds up under scrutiny and the right clients self-select.' },
      { name: 'Marketing Team Management and Handoff', detail: 'Managing the marketing function end to end and building the handoff structure so execution does not require the founder to be the bottleneck.' },
    ],
  },
];

const titles = [
  'Fractional CAIO', 'Fractional Ops & Marketing Lead', 'Fractional COO', 'Chief of Systems',
  'Systems Operator', 'Revenue Operations Lead', 'Embedded Growth Operator', 'Operational Stack Builder',
];

export default function Services() {
  const [ref, visible] = useInView({ threshold: 0.05 });
  const r = (d) => `reveal ${d} ${visible ? 'in' : ''}`;
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(0);

  const pick = (i) => { setTab(i); setOpen(0); };
  const onKeyDown = (e) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    const next = (tab + move + services.length) % services.length;
    pick(next);
    e.currentTarget.children[next].focus();
  };

  return (
    <section id="services" ref={ref} className="sec sec-cream">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <SectionLabel className={r('d1')}>Services</SectionLabel>
            <h2 className={`h2 ${r('d2')}`}>AI &amp; automation. Operations. Marketing.</h2>
          </div>
          <div className={`sec-text ${r('d3')}`}>
            <p>
              Most fractional leaders work in one lane. I lead AI and automation on top of two lanes I already run,
              so the repetitive work has somewhere to go and the systems you pay for actually talk to each other.
              Operations keeps the business running. Marketing keeps it growing.
            </p>
            <p className="sec-strong">One operator, one system, one person accountable.</p>
          </div>
        </div>

        <div className={`svc-tabs ${r('d4')}`} role="tablist" aria-label="Service areas" onKeyDown={onKeyDown}>
          {services.map((s, i) => (
            <button key={s.label} type="button" role="tab" id={`svc-tab-${i}`} aria-controls="svc-panel"
              aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} onClick={() => pick(i)}>
              {s.label}
            </button>
          ))}
        </div>

        <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${tab}`} className={r('d5')}>
          {services[tab].items.map((item, i) => (
            <div key={`${tab}-${i}`} className={`svc ${open === i ? 'is-open' : ''}`}>
              <button type="button" className="svc-btn" aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}>
                <span>{item.name}</span><i aria-hidden="true" />
              </button>
              <div className="svc-body" inert={open !== i}><div><p>{item.detail}</p></div></div>
            </div>
          ))}
        </div>

        <div className={`titles ${r('d6')}`}>
          <p>However you'd search for me, I'm probably the person.</p>
          <ul>{titles.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
