import React, { useEffect, useState } from 'react';
import './DaycarePage.css';
import {
  AUDIENCES,
  CALCULATOR,
  COMPARE,
  CTA,
  FAQ,
  HERO,
  HOW_IT_WORKS,
  JENNY,
  JSON_LD,
  NAV_LINKS,
  OLIVIA,
  PROBLEMS,
  RELATED_LINKS,
  SEO,
  SITE,
  TICKER_PHRASES,
  TRUST,
  WORKFLOWS,
} from './data';

function Nav() {
  return (
    <div className="dc-nav-wrap">
      <nav className="dc-nav" aria-label="Primary navigation">
        <a href={SITE.homeUrl} className="dc-nav__logo" aria-label="JobGen.AI home">
          <img src={SITE.logoSrc} alt="JobGen.AI" />
        </a>
        <ul className="dc-nav__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a href={SITE.demoUrl} className="dc-btn dc-btn--primary dc-nav__cta">
          Book a free demo <span aria-hidden="true">→</span>
        </a>
      </nav>
    </div>
  );
}

function Hero() {
  return (
    <header className="dc-hero">
      <div className="dc-container dc-hero__grid">
        <div>
          <h1 className="dc-h1">
            {HERO.headlineStart}{' '}
            <span className="dc-teal">{HERO.headlineTeal}</span>
          </h1>
          <p className="dc-lead">{HERO.lead}</p>
          <div className="dc-btn-row">
            <a href={SITE.demoUrl} className="dc-btn dc-btn--primary">
              {HERO.primaryCta} <span aria-hidden="true">→</span>
            </a>
            <a href="#sample-call" className="dc-btn dc-btn--secondary">
              {HERO.secondaryCta}
            </a>
          </div>
          <div className="dc-chips">
            {HERO.chips.map((chip) => (
              <span key={chip} className="dc-chip">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="dc-hero__media">
          <div className="dc-hero__photo-card">
            <img src={HERO.image} alt={HERO.imageAlt} />
          </div>
          <div className="dc-float-card dc-float-card--incoming">
            <span className="dc-float-card__kicker">{HERO.incomingLabel}</span>
            <p className="dc-float-card__text">{HERO.incomingQuote}</p>
          </div>
          <div className="dc-float-card dc-float-card--booked">
            <span className="dc-float-card__kicker">{HERO.bookedLabel}</span>
            <p className="dc-float-card__text">{HERO.bookedText}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

function Ticker() {
  const repeated = [...TICKER_PHRASES, ...TICKER_PHRASES, ...TICKER_PHRASES, ...TICKER_PHRASES];
  return (
    <div className="dc-ticker" aria-hidden="true">
      <div className="dc-ticker__track">
        {repeated.map((phrase, idx) => (
          <span key={`${phrase}-${idx}`} className="dc-ticker__item">
            {phrase}
            <span className="dc-ticker__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Problems() {
  const firstFour = PROBLEMS.cards.slice(0, 4);
  const lastFour = PROBLEMS.cards.slice(4, 8);
  return (
    <section id="problem" className="dc-section">
      <div className="dc-container">
        <h2 className="dc-h2">
          {PROBLEMS.headlineStart}{' '}
          <span className="dc-teal">{PROBLEMS.headlineTeal}</span>
        </h2>
        <p className="dc-lead">{PROBLEMS.intro}</p>

        <div className="dc-problems__top">
          <div className="dc-problems__quad">
            {firstFour.map((item) => (
              <article key={item.title} className="dc-card">
                <div className="dc-pain-square" aria-hidden="true" />
                <h3 className="dc-pain-title">{item.title}</h3>
                <p className="dc-pain-body">{item.body}</p>
              </article>
            ))}
          </div>
          <figure className="dc-problems__photo">
            <div className="dc-problems__photo-frame">
              <img src={PROBLEMS.photo} alt={PROBLEMS.photoAlt} />
            </div>
            <figcaption>{PROBLEMS.photoCaption}</figcaption>
          </figure>
        </div>

        <div className="dc-problems__row">
          {lastFour.map((item) => (
            <article key={item.title} className="dc-card">
              <div className="dc-pain-square" aria-hidden="true" />
              <h3 className="dc-pain-title">{item.title}</h3>
              <p className="dc-pain-body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Calculator() {
  const [modeId, setModeId] = useState(CALCULATOR.modes[0].id);
  const [missed, setMissed] = useState(CALCULATOR.modes[0].defaults.missed);
  const [value, setValue] = useState(CALCULATOR.modes[0].defaults.value);
  const [conversion, setConversion] = useState(CALCULATOR.modes[0].defaults.conversion);

  const handleModeChange = (mode) => {
    setModeId(mode.id);
    setMissed(mode.defaults.missed);
    setValue(mode.defaults.value);
    setConversion(mode.defaults.conversion);
  };

  const estimated = Math.round(missed * 52 * value * (conversion / 100));
  const formatted = estimated.toLocaleString('en-AU', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  });

  return (
    <section className="dc-section dc-section--pale" aria-labelledby="calc-heading">
      <div className="dc-container">
        <h2 id="calc-heading" className="dc-h2">
          {CALCULATOR.headlineStart}{' '}
          <span className="dc-teal">{CALCULATOR.headlineTeal}</span>
        </h2>
        <p className="dc-lead">{CALCULATOR.intro}</p>

        <div className="dc-calc__grid">
          <div className="dc-card">
            <div className="dc-toggle" role="tablist" aria-label="Service type">
              {CALCULATOR.modes.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={modeId === mode.id}
                  className={`dc-toggle__btn ${modeId === mode.id ? 'dc-toggle__btn--active' : ''}`}
                  onClick={() => handleModeChange(mode)}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="dc-slider-group">
              <div className="dc-slider-head">
                <label htmlFor="dc-missed">{CALCULATOR.sliders.missed.label}</label>
                <span className="dc-slider-val">{missed}</span>
              </div>
              <input
                id="dc-missed"
                type="range"
                className="dc-slider"
                min={CALCULATOR.sliders.missed.min}
                max={CALCULATOR.sliders.missed.max}
                step={CALCULATOR.sliders.missed.step}
                value={missed}
                onChange={(e) => setMissed(Number(e.target.value))}
              />
            </div>

            <div className="dc-slider-group">
              <div className="dc-slider-head">
                <label htmlFor="dc-value">{CALCULATOR.sliders.value.label}</label>
                <span className="dc-slider-val">${value.toLocaleString('en-AU')}</span>
              </div>
              <input
                id="dc-value"
                type="range"
                className="dc-slider"
                min={CALCULATOR.sliders.value.min}
                max={CALCULATOR.sliders.value.max}
                step={CALCULATOR.sliders.value.step}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
              />
            </div>

            <div className="dc-slider-group">
              <div className="dc-slider-head">
                <label htmlFor="dc-conv">{CALCULATOR.sliders.conversion.label}</label>
                <span className="dc-slider-val">{conversion}%</span>
              </div>
              <input
                id="dc-conv"
                type="range"
                className="dc-slider"
                min={CALCULATOR.sliders.conversion.min}
                max={CALCULATOR.sliders.conversion.max}
                step={CALCULATOR.sliders.conversion.step}
                value={conversion}
                onChange={(e) => setConversion(Number(e.target.value))}
              />
            </div>

            <p className="dc-calc__note">
              Formula: missed enquiries per week × 52 × yearly fees × conversion share.{' '}
              {CALCULATOR.disclaimer}
            </p>
          </div>

          <div className="dc-calc__result" aria-live="polite">
            <span className="dc-eyebrow" style={{ color: '#6FE3EC' }}>
              {CALCULATOR.resultLabel}
            </span>
            <div className="dc-calc__amount">{formatted}</div>
            <p className="dc-calc__formula">
              {missed} × 52 × ${value.toLocaleString('en-AU')} × {conversion}% — based on your own
              inputs. {CALCULATOR.disclaimer}
            </p>
            <a href={SITE.demoUrl} className="dc-btn dc-btn--bright">
              {CALCULATOR.ctaLabel} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Jenny() {
  return (
    <section id="jenny" className="dc-section">
      <div className="dc-container dc-jenny__grid">
        <div>
          <h2 className="dc-h2">
            {JENNY.headlineStart}{' '}
            <span className="dc-teal">{JENNY.headlineTeal}</span>
          </h2>
          <div className="dc-portrait-wrap">
            <img src={JENNY.portrait} alt={JENNY.portraitAlt} className="dc-portrait" />
            <div>
              <strong>Jenny</strong>
              <span className="dc-portrait-label">
                AI inbound receptionist · {JENNY.portraitCaption}
              </span>
            </div>
          </div>
          <ul className="dc-check-list">
            {JENNY.checks.map((item) => (
              <li key={item}>
                <span className="dc-tick" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a href={SITE.demoUrl} className="dc-btn dc-btn--primary">
            {JENNY.ctaLabel} <span aria-hidden="true">→</span>
          </a>
        </div>

        <div id="sample-call">
          <div className="dc-card dc-card--featured">
            <div className="dc-chat-head">
              <span>{JENNY.callHeader}</span>
              <span>{JENNY.callCaption}</span>
            </div>
            <div className="dc-bubbles">
              {JENNY.messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`dc-bubble ${m.from === 'jenny' ? 'dc-bubble--jenny' : 'dc-bubble--caller'}`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div className="dc-summary-box">
              {JENNY.summary.map((row) => (
                <div key={row.label} className="dc-summary-item">
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
            </div>
          </div>
          <p className="dc-caption">{JENNY.callCaption}</p>
        </div>
      </div>
    </section>
  );
}

function Olivia() {
  return (
    <section id="olivia" className="dc-section dc-section--pale">
      <div className="dc-container">
        <h2 className="dc-h2">
          {OLIVIA.headlineStart}{' '}
          <span className="dc-teal">{OLIVIA.headlineTeal}</span>
        </h2>
        <p className="dc-lead">{OLIVIA.intro}</p>

        <div className="dc-steps-line">
          {OLIVIA.steps.map((step) => (
            <div key={step.num} className="dc-step-circle">
              <div className="dc-step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>

        <div className="dc-outlined-chips">
          {OLIVIA.chips.map((chip) => (
            <span key={chip} className="dc-outlined-chip">
              {chip}
            </span>
          ))}
        </div>

        <div className="dc-card dc-card--featured dc-duo-card dc-duo-card--single">
          <div className="dc-duo-person">
            <img
              src={OLIVIA.duoCard.jennyImg}
              alt="Jenny, AI inbound receptionist for daycare"
              className="dc-portrait"
            />
            <div>
              <h3>{OLIVIA.duoCard.jennyName}</h3>
              <span className="dc-duo-role">{OLIVIA.duoCard.jennyRole}</span>
              <p>{OLIVIA.duoCard.jennyDesc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Workflows() {
  return (
    <section id="workflows" className="dc-section">
      <div className="dc-container">
        <h2 className="dc-h2">
          {WORKFLOWS.headlineStart}{' '}
          <span className="dc-teal">{WORKFLOWS.headlineTeal}</span>
        </h2>

        <div className="dc-wf-grid">
          {WORKFLOWS.items.map((wf) => (
            <article key={wf.title} className="dc-card">
              <span className={`dc-tag dc-tag--${wf.tagClass}`}>{wf.lead}</span>
              <h3 className="dc-pain-title">{wf.title}</h3>
              <p className="dc-pain-body">{wf.body}</p>
            </article>
          ))}
        </div>

        <div className="dc-wf-extras">
          {WORKFLOWS.extras.map((ex) => (
            <article key={ex.title} className="dc-navy-card">
              <h3>{ex.title}</h3>
              <p>{ex.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Compare() {
  return (
    <section className="dc-section dc-section--pale">
      <div className="dc-container">
        <h2 className="dc-h2">
          {COMPARE.headlineStart}{' '}
          <span className="dc-teal">{COMPARE.headlineTeal}</span>
        </h2>

        <div className="dc-card dc-card--featured dc-compare-grid">
          <div className="dc-compare-col dc-compare-col--without">
            <h3 className="dc-compare-col__title">{COMPARE.withoutLabel}</h3>
            <ul className="dc-compare-list">
              {COMPARE.withoutItems.map((line) => (
                <li key={line}>
                  <span className="dc-cross" aria-hidden="true">✕</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="dc-compare-col dc-compare-col--with">
            <h3 className="dc-compare-col__title dc-compare-col__title--teal">
              {COMPARE.withLabel}
            </h3>
            <ul className="dc-compare-list">
              {COMPARE.withItems.map((line) => (
                <li key={line}>
                  <span className="dc-tick" aria-hidden="true">✓</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Audiences() {
  return (
    <section className="dc-section dc-section--navy">
      <div className="dc-container">
        <h2 className="dc-h2">
          {AUDIENCES.headlineStart}{' '}
          <span className="dc-teal-bright">{AUDIENCES.headlineTeal}</span>
        </h2>
        <div className="dc-aud-grid">
          {AUDIENCES.cards.map((card) => (
            <article key={card.title} className="dc-aud-card">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
        <a href={SITE.demoUrl} className="dc-btn dc-btn--bright">
          {AUDIENCES.ctaLabel} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="dc-section">
      <div className="dc-container">
        <h2 className="dc-h2">
          {HOW_IT_WORKS.headlineStart}{' '}
          <span className="dc-teal">{HOW_IT_WORKS.headlineTeal}</span>
        </h2>

        <div className="dc-hiw-grid">
          {HOW_IT_WORKS.steps.map((step) => (
            <div key={step.num} className="dc-hiw-step">
              <span className="dc-hiw-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>

        <div className="dc-pilot-box">
          <strong>{HOW_IT_WORKS.pilotTitle}</strong>
          <p>{HOW_IT_WORKS.pilotBody}</p>
        </div>

        <p className="dc-pricing-line">
          {HOW_IT_WORKS.pricingLine}
          <a href={SITE.pricingUrl}>{HOW_IT_WORKS.pricingLinkLabel} →</a>
        </p>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="dc-section dc-section--pale">
      <div className="dc-container">
        <h2 className="dc-h2">
          {TRUST.headlineStart}{' '}
          <span className="dc-teal">{TRUST.headlineTeal}</span>
        </h2>

        <div className="dc-scope-note">{TRUST.scopeNote}</div>

        <div className="dc-trust-grid">
          <div className="dc-trust-photo">
            <img src={TRUST.photo} alt={TRUST.photoAlt} />
          </div>
          <ul className="dc-check-list" style={{ marginBottom: 0 }}>
            {TRUST.checks.map((item) => (
              <li key={item.title}>
                <span className="dc-tick" aria-hidden="true">✓</span>
                <span>
                  <strong>{item.title}:</strong> {item.body}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="dc-compliance-box">
          <h3>{TRUST.complianceTitle}</h3>
          <span className="dc-compliance-date">{TRUST.complianceDate}</span>
          <p>{TRUST.complianceIntro}</p>
          <ul className="dc-compliance-links">
            {TRUST.complianceLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <section id="faq" className="dc-section">
      <div className="dc-container">
        <h2 className="dc-h2">
          {FAQ.headlineStart}{' '}
          <span className="dc-teal">{FAQ.headlineTeal}</span>
        </h2>

        <div className="dc-faq-list">
          {FAQ.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="dc-faq-item">
                <button
                  type="button"
                  className="dc-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="dc-faq-plus" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && <div className="dc-faq-panel">{item.a}</div>}
              </div>
            );
          })}
        </div>

        <p className="dc-faq-more">
          Can&apos;t find your answer?{' '}
          <a href={SITE.contactUrl}>Talk to our team →</a>
        </p>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="dc-cta-band">
      <div className="dc-container">
        <h2 className="dc-h2">{CTA.headline}</h2>
        <p className="dc-lead">{CTA.sub}</p>
        <div className="dc-btn-row">
          <a href={SITE.demoUrl} className="dc-btn dc-btn--bright">
            {CTA.primaryLabel} <span aria-hidden="true">→</span>
          </a>
          <a href={SITE.phoneHref} className="dc-btn dc-btn--outline-white">
            {CTA.secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="dc-footer">
      <div className="dc-container">
        <div className="dc-footer__grid">
          <div>
            <img src={SITE.logoSrc} alt="JobGen.AI" className="dc-footer__logo" />
            <p style={{ margin: '0 0 8px' }}>{SITE.address}</p>
            <p style={{ margin: '0 0 4px' }}>
              <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> ·{' '}
              <a href={SITE.emailHref}>{SITE.email}</a>
            </p>
            <p style={{ margin: 0 }}>
              {SITE.legalName} ABN {SITE.abn}
            </p>
          </div>
          <div>
            <strong style={{ display: 'block', marginBottom: 10, color: '#fff' }}>
              Related links
            </strong>
            <ul className="dc-footer__links">
              {RELATED_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <strong style={{ display: 'block', marginBottom: 10, color: '#fff' }}>
              Get started
            </strong>
            <ul className="dc-footer__links">
              <li>
                <a href={SITE.demoUrl}>Book a free demo</a>
              </li>
              <li>
                <a href={SITE.contactUrl}>Contact our team</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="dc-footer__meta">
          <span>Last reviewed {SITE.lastReviewed}</span>
          <span>Illustrative content. Features and integrations are confirmed in your demo.</span>
        </div>
      </div>
    </footer>
  );
}

export default function DaycarePage() {
  useEffect(() => {
    document.documentElement.lang = 'en-AU';
    document.title = SEO.title;

    const setMeta = (attr, key, content) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', SEO.description);
    setMeta('property', 'og:title', SEO.title);
    setMeta('property', 'og:description', SEO.description);
    setMeta('property', 'og:url', SITE.canonicalUrl);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:locale', SEO.locale);
    setMeta('property', 'og:image', SEO.ogImage);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', SITE.canonicalUrl);

    const scriptId = 'dc-json-ld';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(JSON_LD);
  }, []);

  return (
    <div className="dc-page">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Problems />
        <Calculator />
        <Jenny />
        <Olivia />
        <Workflows />
        <Compare />
        <Audiences />
        <HowItWorks />
        <Trust />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
