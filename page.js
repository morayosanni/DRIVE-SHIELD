'use client'

import { useMemo, useState } from 'react'

const plans = [
  {
    name: 'Basic',
    price: 5000,
    support: 200000,
    contribution: 40,
    description: 'Essential support for private and low-mileage drivers.',
    features: ['Annual vehicle inspection', 'Certified mechanic access', 'Discounted parts', 'Maintenance reminders']
  },
  {
    name: 'Plus',
    price: 10000,
    support: 600000,
    contribution: 25,
    description: 'More protection for daily commuters and working vehicles.',
    features: ['Everything in Basic', 'Priority approvals', 'One towing service yearly', 'Annual health report'],
    popular: true
  },
  {
    name: 'Premium',
    price: 20000,
    support: 1500000,
    contribution: 15,
    description: 'Premium service for SUVs, executives and high-mileage drivers.',
    features: ['Everything in Plus', 'Two towing services yearly', 'Roadside assistance', 'Dedicated support']
  }
]

const steps = [
  ['01', 'Register your vehicle', 'Create an account, add your car details and upload the required documents.'],
  ['02', 'Complete inspection', 'A DriveShield-approved assessor records your vehicle condition and health score.'],
  ['03', 'Choose a plan', 'Select a membership level based on your driving needs and vehicle profile.'],
  ['04', 'Report a fault', 'Submit a fault in the app and get matched with a certified mechanic.'],
  ['05', 'Get repair support', 'Approved repair support is paid directly to the mechanic; you pay your contribution.']
]

function formatNaira(value) {
  return `₦${Number(value).toLocaleString('en-NG')}`
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('Plus')
  const [repairCost, setRepairCost] = useState(300000)
  const [submitted, setSubmitted] = useState(false)

  const selected = plans.find((plan) => plan.name === selectedPlan)
  const estimate = useMemo(() => {
    const memberShare = repairCost * (selected.contribution / 100)
    const platformShare = Math.min(repairCost - memberShare, selected.support)
    const uncovered = Math.max(0, repairCost - memberShare - platformShare)
    return { memberShare, platformShare, uncovered }
  }, [repairCost, selected])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <main>
      <nav className="nav shell">
        <button className="brand" onClick={() => scrollTo('top')} aria-label="DriveShield home">
          <span className="brandMark">D</span><span>DriveShield</span>
        </button>
        <button className="menuBtn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
        <div className={`navLinks ${menuOpen ? 'open' : ''}`}>
          <button onClick={() => scrollTo('how')}>How it works</button>
          <button onClick={() => scrollTo('plans')}>Plans</button>
          <button onClick={() => scrollTo('calculator')}>Repair calculator</button>
          <button onClick={() => scrollTo('join')} className="navCta">Join the waitlist</button>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="heroCopy">
          <span className="eyebrow">Vehicle protection, reimagined for Nigeria</span>
          <h1>Unexpected car repairs should not stop your journey.</h1>
          <p>DriveShield gives drivers access to certified mechanics, transparent repair pricing and annual financial support for eligible mechanical repairs.</p>
          <div className="heroActions">
            <button className="primary" onClick={() => scrollTo('plans')}>Explore plans</button>
            <button className="secondary" onClick={() => scrollTo('how')}>See how it works</button>
          </div>
          <div className="trustRow">
            <span>✓ Not traditional insurance</span>
            <span>✓ Cashless approved repairs</span>
            <span>✓ Nationwide partner network</span>
          </div>
        </div>
        <div className="heroVisual">
          <div className="phone">
            <div className="phoneTop"><span>9:41</span><span>● ● ●</span></div>
            <div className="appHeader"><div><small>Welcome back</small><strong>Hi, Morayo</strong></div><span className="avatar">MS</span></div>
            <div className="healthCard"><small>Vehicle Health Score</small><strong>86</strong><span>Good condition</span><div className="meter"><i /></div></div>
            <div className="appGrid">
              <button>🔧<span>Report fault</span></button><button>🚘<span>My vehicle</span></button>
              <button>📍<span>Find mechanic</span></button><button>📄<span>Repair history</span></button>
            </div>
            <div className="supportCard"><div><small>Your plan</small><strong>Protect Plus</strong></div><div><small>Annual support</small><strong>Up to ₦600k</strong></div></div>
          </div>
          <div className="floatCard one"><span>✓</span><div><strong>Repair approved</strong><small>Mechanic assigned in Lekki</small></div></div>
          <div className="floatCard two"><span>24/7</span><div><strong>Roadside support</strong><small>Help when you need it</small></div></div>
        </div>
      </section>

      <section className="stats">
        <div className="shell statsGrid"><div><strong>3</strong><span>Flexible protection plans</span></div><div><strong>15%</strong><span>Lowest member contribution</span></div><div><strong>₦1.5m</strong><span>Maximum annual repair support</span></div><div><strong>24/7</strong><span>Digital support access</span></div></div>
      </section>

      <section className="section shell" id="how">
        <div className="sectionHead"><span className="eyebrow">Simple by design</span><h2>From fault report to approved repair</h2><p>DriveShield coordinates the process so members spend less time negotiating with mechanics and more time moving.</p></div>
        <div className="steps">{steps.map(([n, title, text]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="section soft" id="plans">
        <div className="shell">
          <div className="sectionHead"><span className="eyebrow">Choose your protection level</span><h2>Plans for every kind of driver</h2><p>Annual Repair Support is a maximum benefit limit, not a cash balance. All repairs remain subject to inspection, approval and membership terms.</p></div>
          <div className="planGrid">
            {plans.map((plan) => <article className={`planCard ${plan.popular ? 'featured' : ''}`} key={plan.name}>
              {plan.popular && <span className="badge">Most popular</span>}
              <h3>Protect {plan.name}</h3><p>{plan.description}</p>
              <div className="price"><strong>{formatNaira(plan.price)}</strong><span>/month</span></div>
              <div className="support"><small>Annual Repair Support</small><strong>Up to {formatNaira(plan.support)}</strong></div>
              <div className="contribution"><span>Member contribution</span><strong>{plan.contribution}%</strong></div>
              <ul>{plan.features.map((feature) => <li key={feature}>✓ {feature}</li>)}</ul>
              <button className={plan.popular ? 'primary full' : 'secondary full'} onClick={() => { setSelectedPlan(plan.name); scrollTo('join') }}>Choose {plan.name}</button>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section shell calculator" id="calculator">
        <div className="calcIntro"><span className="eyebrow">Interactive estimate</span><h2>See how repair cost-sharing could work</h2><p>This illustration shows the potential split on an approved repair. Actual support depends on diagnosis, eligibility and remaining annual limits.</p></div>
        <div className="calcCard">
          <label>Selected plan<select value={selectedPlan} onChange={(e) => setSelectedPlan(e.target.value)}>{plans.map(p => <option key={p.name}>{p.name}</option>)}</select></label>
          <label>Estimated approved repair cost<input type="range" min="50000" max="2000000" step="50000" value={repairCost} onChange={(e) => setRepairCost(Number(e.target.value))} /><strong>{formatNaira(repairCost)}</strong></label>
          <div className="resultGrid"><div><span>DriveShield support</span><strong>{formatNaira(estimate.platformShare)}</strong></div><div><span>Your contribution</span><strong>{formatNaira(estimate.memberShare)}</strong></div><div><span>Above plan limit</span><strong>{formatNaira(estimate.uncovered)}</strong></div></div>
          <small className="disclaimer">Demo calculation only. It is not a quote or guarantee of payment.</small>
        </div>
      </section>

      <section className="section dark">
        <div className="shell split"><div><span className="eyebrow light">More than repair support</span><h2>Your complete vehicle care ecosystem</h2><p>Verified mechanics, digital service records, preventive maintenance reminders and transparent approvals—all in one platform.</p></div><div className="benefitGrid"><div>🛠️<strong>Certified mechanics</strong><span>Vetted partners with quality and pricing standards.</span></div><div>📱<strong>Digital approvals</strong><span>Track each repair request from diagnosis to completion.</span></div><div>🧭<strong>Roadside help</strong><span>Fast towing and support when eligible members break down.</span></div><div>📊<strong>Health scoring</strong><span>Know your vehicle condition and recommended next actions.</span></div></div></div>
      </section>

      <section className="section shell join" id="join">
        <div><span className="eyebrow">Early access</span><h2>Join the DriveShield waitlist</h2><p>Be among the first drivers invited to inspections, pilot memberships and launch offers.</p></div>
        {submitted ? <div className="success"><span>✓</span><h3>You're on the list.</h3><p>Thanks for registering your interest in DriveShield.</p></div> : <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
          <input required placeholder="Full name" />
          <input required type="email" placeholder="Email address" />
          <input required placeholder="Phone number" />
          <select value={selectedPlan} onChange={(e) => setSelectedPlan(e.target.value)}>{plans.map(p => <option key={p.name}>Protect {p.name}</option>)}</select>
          <button className="primary" type="submit">Request early access</button>
          <small>Demo form only. No information is transmitted or stored.</small>
        </form>}
      </section>

      <footer><div className="shell footerGrid"><div><div className="brand lightBrand"><span className="brandMark">D</span><span>DriveShield</span></div><p>Keep moving. We've got your back.</p></div><div><strong>Product</strong><button onClick={() => scrollTo('how')}>How it works</button><button onClick={() => scrollTo('plans')}>Plans</button></div><div><strong>Important</strong><p>DriveShield is a vehicle protection membership and not traditional insurance. Repair support is subject to approval, limits and terms.</p></div></div><div className="shell copyright">© 2026 DriveShield. Demo website.</div></footer>
    </main>
  )
}
