import { useEffect, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Instagram,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { faqs, logoPath, services, type Page } from '@/data';

interface HeaderProps {
  page: Page;
  navigate: (page: Page) => void;
}

export function Header({ page, navigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links: Array<{ label: string; page: Page }> = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Our Work', page: 'gallery' },
    { label: 'Contact', page: 'contact' },
  ];

  const go = (nextPage: Page): void => {
    navigate(nextPage);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="utility-bar">
        <span>Mobile auto care near Deltona, Florida</span>
        <a href="tel:+13865645501"><Phone size={12} /> (386) 564-5501</a>
      </div>
      <div className="nav-shell">
        <button className="brand" onClick={() => go('home')} aria-label="Backwater Mobile Detailing home">
          <span className="brand-mark"><img src={logoPath} alt="Backwater Mobile Detailing logo" /></span>
          <span className="brand-copy"><strong>BACKWATER</strong><small>MOBILE DETAILING</small></span>
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {links.map((link) => (
            <button key={link.page} className={page === link.page ? 'nav-link active' : 'nav-link'} onClick={() => go(link.page)}>
              {link.label}
            </button>
          ))}
          <button className="mobile-book" onClick={() => go('contact')}>Book your detail <ArrowUp size={15} /></button>
        </nav>
        <button className="header-cta" onClick={() => go('contact')}>Book your detail <ArrowUp size={14} /></button>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

export function Footer({ navigate }: { navigate: (page: Page) => void }) {
  const go = (page: Page): void => {
    navigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <button className="brand footer-logo" onClick={() => go('home')}>
            <span className="brand-mark"><img src={logoPath} alt="Backwater Mobile Detailing logo" /></span>
            <span className="brand-copy"><strong>BACKWATER</strong><small>MOBILE DETAILING</small></span>
          </button>
          <p>Professional mobile auto detailing near Deltona, Florida. Keeping your vehicle clean, refreshed, and looking its best.</p>
          <a className="social-link" href="https://share.google/tA1AmcUipGFqpjcUN" target="_blank" rel="noopener noreferrer"><Instagram size={16} /> Follow on Instagram</a>
        </div>
        <div className="footer-column"><h3>Explore</h3><button onClick={() => go('about')}>About us</button><button onClick={() => go('services')}>Services</button><button onClick={() => go('gallery')}>Our work</button><button onClick={() => go('contact')}>Contact</button></div>
        <div className="footer-column"><h3>Services</h3>{services.slice(0, 5).map((service) => <button key={service.title} onClick={() => go('services')}>{service.title}</button>)}</div>
        <div className="footer-column footer-contact"><h3>Get in touch</h3><a href="tel:+13865645501"><Phone size={15} /> (386) 564-5501</a><span><MapPin size={15} /> Stationed near Deltona, FL</span><button className="footer-book" onClick={() => go('contact')}>Start a booking <ArrowRight size={15} /></button></div>
      </div>
      <div className="footer-bottom container"><span>© 2026 Backwater Mobile Detailing. All rights reserved.</span><div><button onClick={() => go('privacy')}>Privacy policy</button><span className="credit-divider">·</span><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a></div></div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, description, image }: { eyebrow: string; title: string; description: string; image: string }) {
  return <section className="page-intro" style={{ backgroundImage: `linear-gradient(90deg, rgba(9,11,12,.96) 4%, rgba(9,11,12,.68) 46%, rgba(9,11,12,.18)), url(${image})` }}><div className="container page-intro-content"><p className="eyebrow light">{eyebrow}</p><h1>{title}</h1><p className="intro-description">{description}</p></div></section>;
}

export function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return <div className={light ? 'section-heading light' : 'section-heading'}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>;
}

export function ServiceCard({ title, description, image, index, navigate }: { title: string; description: string; image: string; index: string; navigate: (page: Page) => void }) {
  return <article className="service-card"><div className="card-image"><img src={image} alt={title} loading="lazy" /><span className="service-index">{index}</span><span className="image-sheen" /></div><div className="service-card-body"><div><p className="eyebrow">Detail {index}</p><h3>{title}</h3></div><button className="circle-arrow" onClick={() => navigate('services')} aria-label={`Learn more about ${title}`}><ArrowUp size={17} /></button><p>{description}</p></div></article>;
}

export function ServicesGrid({ navigate }: { navigate: (page: Page) => void }) {
  return <div className="services-grid">{services.map((service) => <ServiceCard key={service.title} title={service.title} description={service.description} image={service.image} index={service.icon} navigate={navigate} />)}</div>;
}

export function BookingCTA({ navigate }: { navigate: (page: Page) => void }) {
  return <section className="booking-cta"><div className="container booking-inner"><div><p className="eyebrow light">Your vehicle, refreshed</p><h2>Ready for a cleaner, better-looking ride?</h2><p>Tell us what your vehicle needs and we’ll help you choose the right detail.</p></div><button className="button button-lime" onClick={() => navigate('contact')}>Book your detail <ArrowUp size={17} /></button></div></section>;
}

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return <section className="faq-section section"><div className="container faq-layout"><SectionHeading eyebrow="Good to know" title="Questions, answered." description="A few helpful details before we bring the clean to you." /><div className="faq-list">{faqs.map((item, index) => <div className={open === index ? 'faq-item open' : 'faq-item'} key={item.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{item.question}</span>{open === index ? <X size={18} /> : <ChevronDown size={18} />}</button>{open === index && <p>{item.answer}</p>}</div>)}</div></div></section>;
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export function BeforeAfter() {
  const [position, setPosition] = useState(52);
  return <div className="comparison" style={{ '--comparison-position': `${position}%` } as CSSProperties}><img className="comparison-image after" src="https://images.pexels.com/photos/6873103/pexels-photo-6873103.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400" alt="Clean car interior after detailing" /><div className="comparison-before"><img className="comparison-image" src="https://images.pexels.com/photos/6873100/pexels-photo-6873100.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400" alt="Car interior before detailing" /></div><span className="compare-label before-label">BEFORE</span><span className="compare-label after-label">AFTER</span><div className="compare-handle" aria-hidden="true"><ChevronLeft size={15} /><ChevronRight size={15} /></div><input aria-label="Compare before and after detailing" type="range" min="5" max="95" value={position} onChange={(event) => setPosition(Number(event.target.value))} /></div>;
}

export function ProcessSteps() {
  const steps = [{ number: '01', title: 'Choose your service', text: 'Explore the available detailing options and decide what your vehicle needs.' }, { number: '02', title: 'Contact & schedule', text: 'Call Backwater to discuss your vehicle, location, and appointment timing.' }, { number: '03', title: 'Enjoy the refresh', text: 'Get your vehicle cleaned with care and ready for the road again.' }];
  return <div className="process-grid">{steps.map((step) => <div className="process-step" key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><ArrowUp size={18} /></div>)}</div>;
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSubmitted(true);
  };
  if (submitted) return <div className="form-success"><span className="success-icon"><Check size={22} /></span><h3>Your request is ready.</h3><p>Thanks for sharing the details. Please call (386) 564-5501 to confirm service availability and your appointment.</p><a className="button button-dark" href="tel:+13865645501">Call to confirm <Phone size={16} /></a><button className="text-button" onClick={() => setSubmitted(false)}>Submit another inquiry</button></div>;
  return <form className="booking-form" onSubmit={handleSubmit}><div className="form-heading"><p className="eyebrow">Tell us about your vehicle</p><h2>Request your detail</h2><p>Share a few details and we’ll help you take the next step by phone.</p></div><div className="form-grid"><label>Full name<input required name="name" placeholder="Your name" /></label><label>Phone number<input required type="tel" name="phone" placeholder="(000) 000-0000" /></label><label>Email address<input type="email" name="email" placeholder="you@example.com" /></label><label>Vehicle make & model<input required name="vehicle" placeholder="e.g. Toyota Camry" /></label><label>Vehicle year<input type="number" name="year" placeholder="2020" min="1900" max="2099" /></label><label>Vehicle type<select name="type" defaultValue=""><option value="" disabled>Select one</option><option>Sedan</option><option>SUV</option><option>Truck</option><option>Coupe</option><option>Van</option><option>Other</option></select></label><label>Service needed<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}<option>Multiple services</option><option>Not sure</option></select></label><label>Preferred date<input type="date" name="date" /></label><label className="span-2">Service location / ZIP code<input name="location" placeholder="Where should we meet?" /></label><label className="span-2">Additional details<textarea name="details" rows={4} placeholder="Tell us what you would like to improve..." /></label></div><button className="button button-lime form-submit" type="submit">Request my detailing appointment <ArrowUp size={17} /></button><p className="form-note"><CircleHelp size={14} /> No payment is required to send an inquiry.</p></form>;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const onScroll = (): void => setVisible(window.scrollY > 480); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  return visible ? <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button> : null;
}

export function Loader({ onDone }: { onDone: () => void }) {
  useEffect(() => { const timer = window.setTimeout(onDone, 1150); return () => window.clearTimeout(timer); }, [onDone]);
  return <div className="loader"><div className="loader-orbit orbit-one" /><div className="loader-orbit orbit-two" /><img src={logoPath} alt="" /><div className="loader-wordmark">BACKWATER <span>DETAILING</span></div></div>;
}
