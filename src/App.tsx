/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useForm, ValidationError } from '@formspree/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  LineChart,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import heroVideo from './assets/hero-sec-vid.mp4';
import jellyfish from './assets/jellyfish.png';
import {
  resolveActiveNavHref,
  shouldHandleSoftAnchorClick,
  shouldSnapContactReturnToHeroTop,
  type SectionSnapshot,
} from './navigation';

type ServiceTone = 'light' | 'purple' | 'dark';

interface Service {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  tone: ServiceTone;
  image: string;
  result: string;
  timeline: string;
  details: string;
  deliverables: string[];
}

interface CaseStudy {
  title: string;
  category: string;
  metric: string;
  description: string;
  image: string;
}

interface LegalPageData {
  slug: string;
  title: string;
  updated: string;
  sections: Array<{
    heading: string;
    body: string[];
  }>;
}

type AppRoute =
  | { kind: 'landing'; hash: string }
  | { kind: 'service'; service: Service }
  | { kind: 'legal'; page: LegalPageData };

const company = {
  name: 'WORLDWIDEMARKETINGHU LIMITED',
  email: 'marketfirmww@inbox.eu',
  phone: '+44 7311 134982',
};

const images = {
  budget:
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=85&w=900',
  website:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=85&w=1200',
  branding:
    'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&q=85&w=1200',
  marketing:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=85&w=1200',
  copy:
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=85&w=1200',
  launch:
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=85&w=1200',
  clinic:
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=85&w=1200',
  b2b:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=85&w=1200',
  commerce:
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=85&w=1200',
};

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Cases', href: '#cases' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

const navSectionIds = navItems.map((item) => item.href.slice(1));

const trustCards = [
  {
    number: '01',
    title: 'Open route',
    text: 'Structured flow and open dialogue - every step of the way.',
  },
  {
    number: '02',
    title: 'Up to $1500',
    text: 'In savings per project, no double spend. One synchronized team handles strategy, design, content, launch, and support.',
  },
  {
    number: '03',
    title: 'No templates',
    text: 'Only the scope, creative direction, and growth system your business really needs.',
  },
  {
    number: '04',
    title: 'Active team',
    text: 'Flexible execution without cutting corners, losing clarity, or slowing the launch rhythm.',
  },
];

const services: Service[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    subtitle: 'Sites that lead to actions',
    description:
      'Structure, copy, design, layout, SEO basics, landing pages, portfolios, corporate websites, blogs, and commerce.',
    tone: 'light',
    image: images.website,
    result: 'A precise website that explains the offer, earns trust, and turns qualified visitors into requests.',
    timeline: '2-6 weeks depending on scope',
    details:
      'We build the whole route: page architecture, conversion copy, responsive design, frontend implementation, forms, analytics, and launch support. The site is shaped around your offer rather than a generic template.',
    deliverables: [
      'Conversion-focused structure and page map',
      'UX/UI design with responsive states',
      'Frontend implementation and basic SEO setup',
      'Contact forms, analytics events, and launch QA',
    ],
  },
  {
    slug: 'branding-visual-identity',
    title: 'Branding & Visual Identity',
    subtitle: 'Identity that reflects your meaning',
    description:
      'A visual language for the brand: logo direction, color, type, components, social templates, and launch assets.',
    tone: 'purple',
    image: images.branding,
    result: 'A brand system that feels premium, consistent, and usable across digital surfaces.',
    timeline: '2-5 weeks',
    details:
      'We define the visual logic behind the brand and turn it into practical assets: typography, color, image direction, UI components, deck style, and guidelines for future campaigns.',
    deliverables: [
      'Creative direction and visual mood system',
      'Logo direction or refinement',
      'Color, typography, components, and image rules',
      'Brand guidelines and launch assets',
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing: SMM, Ads, Email',
    subtitle: 'Performance-driven digital presence',
    description:
      'Traffic strategy, ad creatives, funnels, email flows, analytics, and campaigns built around measurable growth.',
    tone: 'purple',
    image: images.marketing,
    result: 'A measurable acquisition system with campaigns, creative testing, and clear reporting.',
    timeline: 'Launch in 10-20 business days',
    details:
      'We connect channels to a real funnel: paid ads, landing pages, email capture, content logic, campaign analytics, and weekly optimization. The goal is not activity, but useful demand.',
    deliverables: [
      'Channel strategy and campaign structure',
      'Ad creative direction and copy variants',
      'Email flow and lead nurturing logic',
      'Dashboard, reports, and optimization loop',
    ],
  },
  {
    slug: 'creative-copywriting',
    title: 'Creative & Copywriting',
    subtitle: 'Texts and ideas that work for business',
    description:
      'Positioning, offers, website copy, content concepts, scripts, tone of voice, and conversion-focused messaging.',
    tone: 'purple',
    image: images.copy,
    result: 'Clear language that makes the offer sharper, easier to trust, and easier to buy.',
    timeline: '1-4 weeks',
    details:
      'We translate business meaning into practical copy: landing pages, offers, headlines, email sequences, campaign hooks, scripts, and a voice that stays consistent across touchpoints.',
    deliverables: [
      'Positioning and offer formulation',
      'Website and landing page copy',
      'Campaign hooks, scripts, and content ideas',
      'Tone of voice notes and rewrite support',
    ],
  },
  {
    slug: 'full-cycle-digital-launch',
    title: 'Full-Cycle Digital Launch',
    subtitle: 'From meaning to conversion',
    description:
      'A complete route from market logic and identity to website, launch campaign, analytics, and optimization.',
    tone: 'dark',
    image: images.launch,
    result: 'One connected launch system instead of separate vendors and disconnected deliverables.',
    timeline: '4-10 weeks',
    details:
      'We assemble strategy, brand, website, content, campaign setup, analytics, and post-launch optimization into one managed launch. This is for founders and teams who want one route from idea to demand.',
    deliverables: [
      'Audit, strategy, positioning, and roadmap',
      'Visual identity and landing experience',
      'Launch campaign, email, and content assets',
      'Analytics, QA, reporting, and growth iteration',
    ],
  },
];

const processSteps = [
  ['01', 'Dive', 'We map the offer, audience, competitors, weak points, and the business goal behind the request.'],
  ['02', 'Shape', 'We assemble a clear route: brand logic, landing architecture, visual direction, channels, and KPIs.'],
  ['03', 'Build', 'Design, copy, development, content, campaign setup, and launch assets move as one connected flow.'],
  ['04', 'Surface', 'After launch we read the data, tune the system, and keep improving what brings qualified demand.'],
];

const cases: CaseStudy[] = [
  {
    title: 'Premium clinic launch',
    category: 'Website + Ads',
    metric: '+62% qualified requests',
    description: 'A calmer brand system, new landing structure, and segmented campaigns for high-ticket consultations.',
    image: images.clinic,
  },
  {
    title: 'B2B software repositioning',
    category: 'Strategy + Identity',
    metric: '3.4x demo intent',
    description: 'Sharper product narrative, refreshed UI direction, and a conversion route for enterprise leads.',
    image: images.b2b,
  },
  {
    title: 'Creator commerce ecosystem',
    category: 'Shop + Email',
    metric: '$250K+ tracked revenue',
    description: 'Store architecture, retention emails, seasonal creative, and performance reporting in one operating loop.',
    image: images.commerce,
  },
];

const reviews = [
  {
    quote:
      'They turned a vague idea into a launch plan we could actually execute. The work felt precise, fast, and unusually calm.',
    name: 'Mira L.',
    role: 'Founder, wellness brand',
  },
  {
    quote:
      'The biggest difference was clarity. Website, copy, ads, and analytics stopped being separate problems.',
    name: 'Daniel K.',
    role: 'CEO, SaaS platform',
  },
  {
    quote:
      'They understood the premium tone we needed without making the product feel cold. That is rare.',
    name: 'Ari S.',
    role: 'Marketing lead',
  },
  {
    quote:
      'The launch finally had rhythm: direction, assets, tracking, and decisions were in one place.',
    name: 'Nora V.',
    role: 'E-commerce operator',
  },
];

const faqs = [
  ['How fast can we start?', 'Most projects begin with a discovery call and a first strategic map within 3-5 business days.'],
  ['Can we order only one service?', 'Yes. The work can be focused on one task, but we still keep the wider business route in mind.'],
  ['Do you work internationally?', 'Yes. We work with clients across regions, time zones, and English-language launches.'],
  ['What happens after launch?', 'We can stay for analytics, campaign tuning, content updates, and growth experiments.'],
];

const legalPages: LegalPageData[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    updated: 'Updated May 7, 2026',
    sections: [
      {
        heading: 'Who we are',
        body: [
          `${company.name} is the company responsible for this website and incoming project requests. You can contact us at ${company.email} or ${company.phone}.`,
        ],
      },
      {
        heading: 'What we collect',
        body: [
          'We collect information you send through contact forms, email, or phone, such as your name, company, contact details, project notes, and communication history.',
          'We may also receive basic technical information such as browser type, device information, page interactions, and analytics events when analytics tools are enabled.',
        ],
      },
      {
        heading: 'How we use data',
        body: [
          'We use submitted data to answer requests, prepare proposals, provide services, support active projects, improve the website, and comply with legal obligations.',
          'We do not sell personal data. We only share it with service providers when needed to operate the website, communicate with you, or deliver agreed work.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You may request access, correction, deletion, or restriction of your personal data by contacting us. We will respond within a reasonable period required by applicable law.',
        ],
      },
    ],
  },
  {
    slug: 'terms-of-service',
    title: 'Terms of Service',
    updated: 'Updated May 7, 2026',
    sections: [
      {
        heading: 'Use of this website',
        body: [
          'By using this website, you agree to use it lawfully and not attempt to disrupt, copy, scrape, or misuse the website, its content, or its technical systems.',
        ],
      },
      {
        heading: 'Service discussions',
        body: [
          'Information on this website is provided for general understanding. A project starts only after scope, timing, payment terms, and deliverables are confirmed in writing.',
        ],
      },
      {
        heading: 'Intellectual property',
        body: [
          'Website content, visual design, copy, and brand materials belong to their respective owners and may not be reused without permission. Client work ownership is defined in the project agreement.',
        ],
      },
      {
        heading: 'Limitation',
        body: [
          'We aim to keep the website accurate and available, but we do not guarantee uninterrupted access or that every detail is free from error.',
        ],
      },
    ],
  },
  {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    updated: 'Updated May 7, 2026',
    sections: [
      {
        heading: 'Cookies and similar technologies',
        body: [
          'This website may use essential cookies for basic functionality and optional analytics technologies to understand performance and improve the experience.',
        ],
      },
      {
        heading: 'Analytics',
        body: [
          'Analytics data, when enabled, is used in aggregated form to understand page visits, user journeys, device types, and conversion points.',
        ],
      },
      {
        heading: 'Managing cookies',
        body: [
          'You can control cookies through your browser settings. Blocking some cookies may affect site functionality or analytics accuracy.',
        ],
      },
    ],
  },
  {
    slug: 'refund-policy',
    title: 'Refund & Cancellation Policy',
    updated: 'Updated May 7, 2026',
    sections: [
      {
        heading: 'Project payments',
        body: [
          'Payments, deposits, milestones, and cancellations are defined in the written project agreement or invoice terms for each project.',
        ],
      },
      {
        heading: 'Deposits and started work',
        body: [
          'Deposits may be non-refundable once strategy, research, design, development, or campaign work has started, unless the written agreement says otherwise.',
        ],
      },
      {
        heading: 'Cancellation requests',
        body: [
          `To request cancellation or discuss a payment issue, contact ${company.email} with your company name, invoice number, and project name.`,
        ],
      },
    ],
  },
  {
    slug: 'company-details',
    title: 'Company Details',
    updated: 'Updated May 7, 2026',
    sections: [
      {
        heading: company.name,
        body: [
          `Email: ${company.email}`,
          `Phone: ${company.phone}`,
          'Registered in the United Kingdom.',
        ],
      },
      {
        heading: 'Business communication',
        body: [
          'For project requests, legal notices, privacy requests, or billing questions, contact us by email first so we can route the request correctly.',
        ],
      },
    ],
  },
];

const getCurrentRoute = (): AppRoute => {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const service = services.find((item) => `service-${item.slug}` === hash);
  const page = legalPages.find((item) => item.slug === hash);

  if (service) return { kind: 'service', service };
  if (page) return { kind: 'legal', page };
  return { kind: 'landing', hash };
};

const serviceSlugs = services.map((service) => service.slug);
const legalSlugs = legalPages.map((page) => page.slug);

const Logo = () => (
  <a href="#hero" className="logo" aria-label={`${company.name} home`}>
    <span className="logo-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
    <span className="logo-name">{company.name}</span>
  </a>
);

const Star = ({ className = '' }: { className?: string }) => <span className={`star ${className}`} aria-hidden="true" />;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      const sections: SectionSnapshot[] = navSectionIds.flatMap((id) => {
        const section = document.getElementById(id);
        if (!section) return [];

        const rect = section.getBoundingClientRect();
        return [{ id, top: rect.top, bottom: rect.bottom }];
      });

      const nextActive = resolveActiveNavHref({
        hash: window.location.hash,
        viewportHeight: window.innerHeight,
        navSectionIds,
        serviceSlugs,
        legalSlugs,
        sections,
      });

      setActiveHref(nextActive);
    };

    const requestUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('hashchange', requestUpdate);
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('hashchange', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="site-container nav-inner">
        <Logo />

        <nav className="nav-pill" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={item.href === activeHref ? 'is-active' : ''}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="contact-pill">
          Contact Us
        </a>
      </div>
    </header>
  );
};

const Hero = () => (
  <section id="hero" className="hero section-frame">
    <div className="hero-gradient" />
    <div className="particle-field" />

    <motion.div
      className="jellyfish-stage"
      animate={{ y: [0, -20, 10, 0], rotate: [-0.8, 1.2, -0.4, -0.8], scale: [1, 1.015, 0.995, 1] }}
      transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
    >
      <video
        src={heroVideo}
        poster={jellyfish}
        className="jellyfish-video"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Pink glowing jellyfish floating in deep water"
      />
      <div className="jellyfish-halo" />
    </motion.div>

    <div className="site-container hero-layout">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="hero-eyebrow">
          <span />
          From idea to launch
        </div>

        <h1>
          Digital that
          <br />
          moves deeper <Star className="hero-title-star" />
        </h1>

        <div className="hero-action-row">
          <a href="#contact" className="arrow-button hero-button">
            <span>Get a free consultation</span>
            <span className="arrow-disc">
              <ArrowRight size={24} strokeWidth={1.4} />
            </span>
          </a>
          <p>Leave a request right now and get a free 30-minute consultation.</p>
        </div>

        <div className="hero-stats" aria-label="Agency statistics">
          <article>
            <strong>30+</strong>
            <span>services</span>
            <p>We close the full cycle: from positioning to advertising</p>
          </article>
          <article>
            <strong>120+</strong>
            <span>projects</span>
            <p>Collaborating with clients across 15+ countries</p>
          </article>
        </div>
      </motion.div>

      <aside className="hero-side">
        <p className="hero-note">
          No noise, no templates - just thoughtful strategy, aesthetic precision, and a team that delivers.
        </p>

        <a className="budget-card" href="#contact" aria-label="Discuss a performance budget">
          <img src={images.budget} alt="Marketing analytics dashboard on a laptop" />
          <div className="budget-body">
            <strong>$250K+</strong>
            <span>ad budget</span>
            <Star />
            <p>We know how to get leads without blowing your budget</p>
            <div className="avatar-row" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </a>
      </aside>

      <div className="hero-perks" aria-label="Core advantages">
        <article>
          <Target size={22} strokeWidth={1.2} />
          <span>Strategy</span>
        </article>
        <article>
          <LineChart size={22} strokeWidth={1.2} />
          <span>Lead flow</span>
        </article>
        <article>
          <ShieldCheck size={22} strokeWidth={1.2} />
          <span>Clear delivery</span>
        </article>
      </div>
    </div>
  </section>
);

const AboutSection = () => {
  const [activeCard, setActiveCard] = useState(1);

  const changeCard = (direction: number) => {
    setActiveCard((current) => (current + direction + trustCards.length) % trustCards.length);
  };

  return (
    <section id="about" className="section about-section">
      <div className="site-container split-layout">
        <aside className="section-rail">
          <Star />
          <span>Who we are and why clients trust us</span>
          <p>We combine strategy, design, and content to build solutions that look sharp and deliver results.</p>
          <div className="rail-arrows">
            <button aria-label="Previous trust card" onClick={() => changeCard(-1)}>
              <ArrowLeft size={24} strokeWidth={1.3} />
            </button>
            <button aria-label="Next trust card" onClick={() => changeCard(1)}>
              <ArrowRight size={24} strokeWidth={1.3} />
            </button>
          </div>
        </aside>

        <div className="about-content">
          <h2>
            We're a <span>full-cycle</span> digital agency that dives deep into your business and{' '}
            <span>works as a partner</span>, not just a provider.
          </h2>

          <div className="trust-grid">
            {trustCards.map((card, index) => (
              <motion.article
                key={card.number}
                className={activeCard === index ? 'trust-card trust-card--active' : 'trust-card'}
              >
                <span className="trust-number">{card.number}</span>
                <div>
                  <strong>{card.title}</strong>
                  <p>{card.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => (
  <section id="services" className="section services-section">
    <div className="site-container">
      <h2 className="section-title service-title">
        We don't sell a set of services.
        <br />
        We choose <span>the tools for your specific goals.</span>
      </h2>

      <div className="services-grid">
        <article className="service-intro">
          <Logo />
          <p>
            We don't believe in one-size-fits-all solutions. You bring the request - we bring the mix of tools that{' '}
            <span>will actually work.</span>
          </p>
          <a href="#contact" className="arrow-button compact">
            <span>Find the right service</span>
            <span className="arrow-disc">
              <ArrowRight size={22} strokeWidth={1.4} />
            </span>
          </a>
        </article>

        {services.map((service) => (
          <article key={service.title} className={`service-card service-card--${service.tone}`}>
            <div>
              <h3>{service.title}</h3>
              <p className="service-subtitle">{service.subtitle}</p>
            </div>
            <p>{service.description}</p>
            <a className="service-open" href={`#service-${service.slug}`} aria-label={`Open ${service.title}`}>
              <ArrowUpRight size={25} strokeWidth={1.2} />
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const ProcessSection = () => (
  <section className="section process-section">
    <div className="site-container">
      <div className="section-heading-row">
        <div>
          <span className="tiny-label">Process</span>
          <h2 className="section-title">A launch path with no loose ends.</h2>
        </div>
        <p>
          Every stage keeps strategy, visuals, content, development, and acquisition connected so the final result feels
          intentional from first click to first request.
        </p>
      </div>

      <div className="process-grid">
        {processSteps.map(([step, title, text]) => (
          <article key={step}>
            <span>{step}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const CasesSection = () => (
  <section id="cases" className="section cases-section">
    <div className="site-container">
      <div className="section-heading-row">
        <div>
          <span className="tiny-label">Selected cases</span>
          <h2 className="section-title">
            Work that looks quiet
            <br />
            and performs loudly.
          </h2>
        </div>
        <a href="#contact" className="text-link">
          Discuss a project <ArrowUpRight size={20} strokeWidth={1.4} />
        </a>
      </div>

      <div className="cases-grid">
        {cases.map((item, index) => (
          <article key={item.title} className="case-card">
            <div className="case-visual">
              <img src={item.image} alt={`${item.title} project preview`} />
              <span>{item.category}</span>
            </div>
            <div className="case-info">
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <strong>{item.metric}</strong>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const OutcomesSection = () => (
  <section className="section outcomes-section">
    <div className="site-container outcome-band">
      <div>
        <span className="tiny-label">What you get</span>
        <h2>One team for the whole digital route, from first thought to measurable demand.</h2>
      </div>

      <div className="outcome-grid">
        {[
          ['Strategy', 'A clear map of what to build, why it matters, and how success is measured.'],
          ['Aesthetic system', 'Typography, colors, components, visuals, and content direction that belong together.'],
          ['Conversion route', 'Pages, offers, forms, campaigns, and analytics shaped around real user behavior.'],
          ['Launch support', 'No handoff chaos after delivery - we stay close while the system starts moving.'],
        ].map(([title, text]) => (
          <article key={title}>
            <Sparkles size={20} strokeWidth={1.1} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const ReviewsSection = () => {
  const [active, setActive] = useState(0);
  const activeReview = reviews[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % reviews.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="section reviews-section">
      <div className="site-container">
        <div className="section-heading-row">
          <div>
            <span className="tiny-label">Reviews</span>
            <h2 className="section-title">Clients come for design and stay for clarity.</h2>
          </div>
          <div className="carousel-actions">
            <button aria-label="Previous review" onClick={() => setActive((active - 1 + reviews.length) % reviews.length)}>
              <ArrowLeft size={22} strokeWidth={1.3} />
            </button>
            <button aria-label="Next review" onClick={() => setActive((active + 1) % reviews.length)}>
              <ArrowRight size={22} strokeWidth={1.3} />
            </button>
          </div>
        </div>

        <div className="review-carousel">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeReview.name}
              className="review-feature"
              initial={{ opacity: 0, x: 42 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -42 }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
            >
              <p>"{activeReview.quote}"</p>
              <div>
                <span>{activeReview.name}</span>
                <small>{activeReview.role}</small>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="review-dots">
            {reviews.map((review, index) => (
              <button
                key={review.name}
                className={active === index ? 'is-active' : ''}
                aria-label={`Show review ${index + 1}`}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section faq-section">
      <div className="site-container faq-layout">
        <div>
          <span className="tiny-label">FAQ</span>
          <h2 className="section-title">Answers before the first call.</h2>
        </div>

        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article key={question} className={openIndex === index ? 'is-open' : ''}>
              <button onClick={() => setOpenIndex(openIndex === index ? -1 : index)}>
                <span>{question}</span>
                <ChevronDown size={22} strokeWidth={1.2} />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    {answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const [state, handleSubmit, reset] = useForm('xrejlnzw');

  return (
    <section id="contact" className="section contact-section">
      <div className="site-container contact-layout">
        <div className="contact-copy">
          <span className="tiny-label">Contact us</span>
          <h2>
            Digital that moves <span>deeper.</span>
          </h2>
          <p>
            Tell us what you want to launch, repair, or scale. We will answer with a focused route, not a generic package.
          </p>

          <div className="contact-lines">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href="tel:+447311134982">{company.phone}</a>
          </div>
        </div>

        <div className="contact-panel">
          <AnimatePresence mode="wait">
            {state.succeeded ? (
              <motion.div
                key="success"
                className="success-state"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
              >
                <CheckCircle2 size={54} strokeWidth={1.1} />
                <h3>Request received</h3>
                <p>A strategy lead will review it and contact you within 24 business hours.</p>
                <button onClick={reset}>Send another request</button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                action="https://formspree.io/f/xrejlnzw"
                method="POST"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
              >
                <input type="hidden" name="_subject" value={`New request for ${company.name}`} />
                <input type="hidden" name="source" value="WORLDWIDEMARKETINGHU LIMITED landing page" />

                <label>
                  <span>Your name</span>
                  <input required type="text" name="name" placeholder="Name / Company" autoComplete="name" />
                  <ValidationError field="name" errors={state.errors} className="form-error" />
                </label>

                <label>
                  <span>Email, Telegram or phone</span>
                  <input required type="text" name="contact" placeholder="Where should we answer?" autoComplete="email" />
                  <ValidationError field="contact" errors={state.errors} className="form-error" />
                </label>

                <label>
                  <span>Project details</span>
                  <textarea
                    required
                    rows={5}
                    name="message"
                    placeholder="What are we building, improving, or launching?"
                  />
                  <ValidationError field="message" errors={state.errors} className="form-error" />
                </label>

                <ValidationError errors={state.errors} className="form-error form-error--global" />

                <button className="submit-button" disabled={state.submitting}>
                  <span>{state.submitting ? 'Sending...' : 'Contact Us'}</span>
                  <Send size={21} strokeWidth={1.3} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const LandingPage = () => (
  <main className="landing-main">
    <Hero />
    <AboutSection />
    <ServicesSection />
    <ProcessSection />
    <CasesSection />
    <OutcomesSection />
    <ReviewsSection />
    <FAQSection />
    <ContactSection />
  </main>
);

const ServicePage = ({ service }: { service: Service }) => (
  <main className="detail-page">
    <section className="detail-hero">
      <div className="site-container detail-layout">
        <div className="detail-copy">
          <a href="#services" className="back-link">
            <ArrowLeft size={20} strokeWidth={1.4} /> Services
          </a>
          <span className="tiny-label">{service.subtitle}</span>
          <h1>{service.title}</h1>
          <p>{service.details}</p>
          <div className="detail-actions">
            <a href="#contact" className="arrow-button">
              <span>Start this service</span>
              <span className="arrow-disc">
                <ArrowRight size={22} strokeWidth={1.4} />
              </span>
            </a>
            <span>{service.timeline}</span>
          </div>
        </div>

        <div className="detail-image">
          <img src={service.image} alt={`${service.title} service preview`} />
        </div>
      </div>
    </section>

    <section className="section detail-section">
      <div className="site-container detail-grid">
        <article>
          <span>Expected result</span>
          <h2>{service.result}</h2>
        </article>
        <article>
          <span>Deliverables</span>
          <ul>
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>

    <ContactSection />
  </main>
);

const LegalPage = ({ page }: { page: LegalPageData }) => (
  <main className="legal-page">
    <section className="legal-hero">
      <div className="site-container">
        <a href="#hero" className="back-link">
          <ArrowLeft size={20} strokeWidth={1.4} /> Home
        </a>
        <span className="tiny-label">{page.updated}</span>
        <h1>{page.title}</h1>
      </div>
    </section>

    <section className="section legal-section">
      <div className="site-container legal-content">
        {page.sections.map((section) => (
          <article key={section.heading}>
            <h2>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
        ))}
      </div>
    </section>
  </main>
);

const Footer = () => (
  <footer className="footer">
    <div className="site-container footer-inner">
      <Logo />
      <nav aria-label="Footer navigation">
        {navItems.slice(1).map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <p>(c) 2026 {company.name}. Registered in UK.</p>
    </div>
    <div className="site-container legal-links" aria-label="Legal pages">
      {legalPages.map((page) => (
        <a key={page.slug} href={`#${page.slug}`}>
          {page.title}
        </a>
      ))}
    </div>
  </footer>
);

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => getCurrentRoute());
  const previousRouteKind = useRef<AppRoute['kind'] | null>(null);
  const contactReturnPending = useRef(false);
  const previousScrollY = useRef(0);
  const routeKey =
    route.kind === 'service' ? `service-${route.service.slug}` : route.kind === 'legal' ? `legal-${route.page.slug}` : 'landing';

  useEffect(() => {
    const onHashChange = () => setRoute(getCurrentRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onSoftAnchorClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>('a[href="#contact"]');
      if (!link) return;

      const target = document.getElementById('contact');
      const isModified = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
      const shouldHandle = shouldHandleSoftAnchorClick({
        href: link.getAttribute('href'),
        targetExists: Boolean(target),
        button: event.button,
        isModified,
      });

      if (!shouldHandle || !target) return;

      event.preventDefault();
      if (event.detail > 0) link.blur();
      contactReturnPending.current = true;
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      target.scrollIntoView({ block: 'start', behavior: 'auto' });
    };

    document.addEventListener('click', onSoftAnchorClick);
    return () => document.removeEventListener('click', onSoftAnchorClick);
  }, []);

  useEffect(() => {
    previousScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingUp = currentScrollY < previousScrollY.current;
      previousScrollY.current = currentScrollY;

      if (!contactReturnPending.current) return;

      const hero = document.getElementById('hero');
      if (!hero) return;

      const heroRect = hero.getBoundingClientRect();
      const shouldSnap = shouldSnapContactReturnToHeroTop({
        contactReturnPending: contactReturnPending.current,
        isScrollingUp,
        heroTop: heroRect.top,
        heroBottom: heroRect.bottom,
        viewportHeight: window.innerHeight,
      });

      if (!shouldSnap) return;

      contactReturnPending.current = false;
      window.history.replaceState(null, '', '#hero');
      hero.scrollIntoView({ block: 'start', behavior: 'auto' });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const cameFromDifferentPage = previousRouteKind.current !== 'landing';
    previousRouteKind.current = route.kind;

    if (route.kind !== 'landing') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!cameFromDifferentPage) return;

    const id = route.hash || 'hero';
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    });
  }, [route]);

  return (
    <div className="app-shell">
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={routeKey}
          className="route-shell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          {route.kind === 'service' && <ServicePage service={route.service} />}
          {route.kind === 'legal' && <LegalPage page={route.page} />}
          {route.kind === 'landing' && <LandingPage />}
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
