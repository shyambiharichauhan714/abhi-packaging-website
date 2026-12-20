import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Menu, X, ArrowUpRight, ArrowUp, Phone, MessageCircle, MapPin,
  Factory, Send, ChevronRight, ChevronDown, ClipboardList, Headset
} from 'lucide-react';
import HeroBento from './HeroBento.jsx';
import BagShowcase from './BagShowcase.jsx';
import AboutVisual from './AboutVisual.jsx';
import ApplicationsVisual from './ApplicationsVisual.jsx';
import ManufacturingVisual from './ManufacturingVisual.jsx';
import EnquiriesVisual from './EnquiriesVisual.jsx';
import BulkVisual from './BulkVisual.jsx';
import GuideVisual from './GuideVisual.jsx';
import ChecklistVisual from './ChecklistVisual.jsx';
import FaqVisual from './FaqVisual.jsx';
import ResourcesVisual from './ResourcesVisual.jsx';

const WHATSAPP = '918983431492';
const PHONE_DISPLAY = '+91 89834 31492';
const PHONE_TEL = '+918983431492';
const address = 'Gala No. B/37, Tungareshwar Chawl No. 02, Vasai (East), Palghar – 401208, Maharashtra, India';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#/about' },
  {
    label: 'Products',
    section: '#products',
    children: [
      { label: 'BOPP Bags', href: '#/products/bopp-bags', desc: 'Product information' },
      { label: 'Packaging Applications', href: '#/products/applications', desc: 'Where BOPP bags are used' },
      { label: 'Product Gallery', href: '#/products/gallery', desc: 'Product images' }
    ]
  },
  {
    label: 'Services',
    section: '#services',
    children: [
      { label: 'BOPP Bag Manufacturing', href: '#/services/manufacturing', desc: 'What ABHI PACKAGING does' },
      { label: 'Business Enquiries', href: '#/services/business-enquiries', desc: 'How to share your requirement' },
      { label: 'Bulk Requirements', href: '#/services/bulk-requirements', desc: 'Bulk & business discussions' }
    ]
  },
  {
    label: 'Resources',
    children: [
      { label: 'BOPP Packaging Guide', href: '#/resources/bopp-packaging-guide', desc: 'Understanding BOPP bags' },
      { label: 'Enquiry Checklist', href: '#/resources/enquiry-checklist', desc: 'Prepare your enquiry' },
      { label: 'Packaging FAQs', href: '#/resources/faqs', desc: 'Common questions' },
      { label: 'All Resources', href: '#/resources', desc: 'Browse everything' }
    ]
  },
  { label: 'Contact', href: '#/contact' }
];

const HOME_TITLE = 'ABHI PACKAGING | BOPP Bags Manufacturer in Vasai';
const HOME_DESCRIPTION = 'ABHI PACKAGING is a BOPP bags manufacturer in Vasai (East), Palghar, Maharashtra. Contact us for product details and business enquiries.';

const BAG_VISUALS = [
  { src: '/images/bopp-selfseal-studio.jpg', alt: 'Clear BOPP bags with red adhesive strip on a white studio surface' },
  { src: '/images/bopp-selfseal-flatlay.jpg', alt: 'Clear BOPP bags arranged flat on a white surface with red and blue accents' },
  { src: '/images/bopp-selfseal-slate.jpg', alt: 'Clear BOPP bags fanned out on a dark slate background' },
  { src: '/images/bopp-selfseal-moody.jpg', alt: 'Clear BOPP bags fanned on a dark surface under a soft spotlight' },
  { src: '/images/bopp-selfseal-neon.jpg', alt: 'Clear BOPP bags with a red light trail on a navy background' }
];

const STATIC_ROUTES = ['/about', '/contact', '/resources'];

const getRoute = () => {
  const hash = window.location.hash;
  if (!hash.startsWith('#/')) return 'home';
  const path = hash.slice(1).replace(/\/+$/, '') || '/';
  return path === '/' ? 'home' : path;
};

const PAGE_ROUTES = {
  '/products/bopp-bags': {
    name: 'BOPP Bags',
    crumb: 'Products / BOPP Bags',
    eyebrow: 'PRODUCTS · BOPP BAGS',
    title: 'BOPP bags for',
    accent: 'business packaging.',
    intro: 'ABHI PACKAGING manufactures BOPP bags in Vasai (East), Palghar, Maharashtra. Contact the team for product information and available packaging details.',
    heading: 'Product',
    headingAccent: 'information.',
    headingText: 'Everything on this page is about the BOPP bag product. For exact details, speak with the ABHI PACKAGING team.',
    sections: [
      { tag: 'PRODUCT', title: 'What are BOPP bags?', text: 'BOPP bags are packaging bags made using biaxially oriented polypropylene film. The film is known for its clear, glossy appearance and is commonly used for packaging and presentation.' },
      { tag: 'MANUFACTURER', title: 'Made by ABHI PACKAGING', text: 'ABHI PACKAGING is a BOPP bags manufacturer based in Vasai (East), Palghar, Maharashtra, and welcomes business enquiries for BOPP bag products.' },
      { tag: 'NEXT STEP', title: 'Ask for product details', text: 'Share the BOPP bag requirement you would like to discuss, and contact the team by phone or WhatsApp for product information.' }
    ],
    ctaTitle: 'Have a BOPP bag requirement?',
    ctaText: 'Contact ABHI PACKAGING for product information and business enquiries.'
  },
  '/products/applications': {
    name: 'Packaging Applications',
    crumb: 'Products / Packaging Applications',
    eyebrow: 'PRODUCTS · APPLICATIONS',
    title: 'Packaging applications',
    accent: 'for BOPP bags.',
    intro: 'BOPP bags are used in many packaging situations. Contact ABHI PACKAGING to discuss the requirement you have in mind.',
    heading: 'Where BOPP bags',
    headingAccent: 'are used.',
    headingText: 'A few common packaging applications. Share your own requirement with the team to discuss it further.',
    sections: [
      { tag: 'RETAIL', title: 'Retail & product packaging', text: 'BOPP bags are commonly used to pack and present retail products, where a clear and glossy finish is useful.' },
      { tag: 'STORAGE', title: 'Storage & handling', text: 'Packaging bags help organise and protect products during storage and handling in day-to-day business use.' },
      { tag: 'BUSINESS', title: 'Business packaging', text: 'Businesses use BOPP bags as part of their packaging. Tell ABHI PACKAGING what you are looking for so the team can respond.' }
    ],
    ctaTitle: 'Discuss your packaging application',
    ctaText: 'Share your requirement with ABHI PACKAGING and ask for product information.'
  },
  '/products/gallery': {
    name: 'Product Gallery',
    crumb: 'Products / Product Gallery',
    eyebrow: 'PRODUCTS · GALLERY',
    title: 'BOPP bag',
    accent: 'product images.',
    intro: 'BOPP bag product visuals from ABHI PACKAGING, a BOPP bags manufacturer in Vasai (East), Palghar. Contact the team for current product information.',
    heading: 'BOPP bag',
    headingAccent: 'gallery.',
    headingText: 'A look at BOPP bag product visuals from ABHI PACKAGING. Ask the team for more product information.',
    sections: [
      { tag: 'PRODUCT PHOTO', title: 'BOPP bag sample', text: 'A BOPP bag product sample for business packaging requirements.' },
      { tag: 'PRODUCT PHOTO', title: 'BOPP product sample', text: 'A closer look at the BOPP product used for bag manufacturing.' },
      { tag: 'BRAND VISUAL', title: 'ABHI PACKAGING', text: 'BOPP bags manufactured by ABHI PACKAGING in Vasai (East), Palghar, Maharashtra.' }
    ],
    images: [
      { src: '/images/bopp-brand-3.jpg', alt: 'BOPP bags manufacturer ABHI PACKAGING product visual' },
      { src: '/images/bopp-brand-2.jpg', alt: 'BOPP bags and packaging solutions from ABHI PACKAGING' },
      { src: '/images/bopp-brand-1.jpg', alt: 'BOPP bags with ABHI PACKAGING WhatsApp enquiry visual' },
      { src: '/images/bopp-selfseal-studio.jpg', alt: 'Clear BOPP bags with red adhesive strip on a white studio surface' },
      { src: '/images/bopp-selfseal-flatlay.jpg', alt: 'Clear BOPP bags arranged flat on a white surface with red and blue accents' },
      { src: '/images/bopp-selfseal-slate.jpg', alt: 'Clear BOPP bags fanned out on a dark slate background' },
      { src: '/images/bopp-selfseal-moody.jpg', alt: 'Clear BOPP bags fanned on a dark surface under a soft spotlight' },
      { src: '/images/bopp-selfseal-neon.jpg', alt: 'Clear BOPP bags with a red light trail on a navy background' },
      { src: '/images/bopp-bags-sample.jpg', alt: 'BOPP bag sample from the ABHI PACKAGING business card', caption: 'BOPP BAG SAMPLE' },
      { src: '/images/bopp-material-sample.jpg', alt: 'BOPP product sample from the ABHI PACKAGING business card', caption: 'BOPP PRODUCT SAMPLE' }
    ],
    ctaTitle: 'Need more product images?',
    ctaText: 'Contact ABHI PACKAGING to ask about current BOPP bag product information.'
  },
  '/services/manufacturing': {
    name: 'BOPP Bag Manufacturing',
    crumb: 'Services / BOPP Bag Manufacturing',
    eyebrow: 'SERVICES · MANUFACTURING',
    title: 'BOPP bag',
    accent: 'manufacturing.',
    intro: 'ABHI PACKAGING manufactures BOPP bags at its base in Vasai (East), Palghar, Maharashtra.',
    heading: 'What ABHI PACKAGING',
    headingAccent: 'manufactures.',
    headingText: 'The business focus is BOPP bag products. Contact the team for product information and business enquiries.',
    sections: [
      { tag: 'MANUFACTURER', title: 'Based in Vasai (East)', text: 'ABHI PACKAGING is based in Vasai (East), Palghar, Maharashtra, and manufactures BOPP bags.' },
      { tag: 'PRODUCT FOCUS', title: 'BOPP bag products', text: 'The product focus is BOPP bags. Speak with the team for details about the available BOPP bag product.' },
      { tag: 'ENQUIRIES', title: 'Business enquiries welcome', text: 'Businesses can contact ABHI PACKAGING by phone or WhatsApp to discuss their BOPP bag requirement.' }
    ],
    ctaTitle: 'Ask about BOPP bag manufacturing',
    ctaText: 'Contact ABHI PACKAGING for product information and business enquiries.'
  },
  '/services/business-enquiries': {
    name: 'Business Enquiries',
    crumb: 'Services / Business Enquiries',
    eyebrow: 'SERVICES · BUSINESS ENQUIRIES',
    title: 'Business enquiries,',
    accent: 'made simple.',
    intro: 'Share what you are looking for and ABHI PACKAGING will guide you on the next step.',
    heading: 'How to share',
    headingAccent: 'your requirement.',
    headingText: 'A simple enquiry helps the team understand what you need and respond with the right product information.',
    sections: [
      { tag: 'STEP 01', title: 'Share your details', text: 'Tell ABHI PACKAGING your name, contact details and the BOPP bag requirement you would like to discuss.' },
      { tag: 'STEP 02', title: 'Choose a contact channel', text: 'Reach the business by phone or WhatsApp. Both channels can be used for product-related enquiries.' },
      { tag: 'STEP 03', title: 'Discuss product details', text: 'The team can share product information and available packaging details for your enquiry.' }
    ],
    ctaTitle: 'Ready to send your enquiry?',
    ctaText: 'Contact ABHI PACKAGING by phone, WhatsApp or the enquiry form.'
  },
  '/services/bulk-requirements': {
    name: 'Bulk Requirements',
    crumb: 'Services / Bulk Requirements',
    eyebrow: 'SERVICES · BULK REQUIREMENTS',
    title: 'BOPP bags for',
    accent: 'bulk requirements.',
    intro: 'ABHI PACKAGING welcomes business and bulk enquiries for BOPP bags from its base in Vasai (East), Palghar, Maharashtra.',
    heading: 'Bulk & business',
    headingAccent: 'enquiries.',
    headingText: 'For bulk or business requirements, talk to the team directly about the BOPP bag product.',
    sections: [
      { tag: 'STEP 01', title: 'Share your requirement', text: 'Tell ABHI PACKAGING about the BOPP bag requirement you would like to discuss.' },
      { tag: 'STEP 02', title: 'Discuss product details', text: 'Contact the team for product information and available packaging details.' },
      { tag: 'STEP 03', title: 'Connect directly', text: 'Reach the business by phone or WhatsApp to take your enquiry forward.' }
    ],
    ctaTitle: 'Have a bulk BOPP bag requirement?',
    ctaText: 'Contact ABHI PACKAGING to discuss your requirement with the team.'
  },
  '/resources/bopp-packaging-guide': {
    name: 'BOPP Packaging Guide',
    crumb: 'Resources / BOPP Packaging Guide',
    eyebrow: 'RESOURCES · PACKAGING GUIDE',
    title: 'Understanding',
    accent: 'BOPP packaging.',
    intro: 'A short guide to BOPP bags and what to keep in mind when making a packaging enquiry with ABHI PACKAGING.',
    heading: 'BOPP packaging',
    headingAccent: 'basics.',
    headingText: 'Useful background before you contact ABHI PACKAGING about a BOPP bag requirement.',
    sections: [
      { tag: 'BASICS', title: 'What does BOPP mean?', text: 'BOPP stands for biaxially oriented polypropylene. It is a packaging film known for being clear and glossy, and it is commonly used for bags and product packaging.' },
      { tag: 'USE', title: 'Why BOPP is used', text: 'BOPP film is chosen for packaging where a clear finish and presentation matter. It is used across many retail and business packaging applications.' },
      { tag: 'ENQUIRY', title: 'Enquire with ABHI PACKAGING', text: 'If you are considering BOPP bags, contact ABHI PACKAGING for product information and available packaging details.' }
    ],
    ctaTitle: 'Questions about BOPP packaging?',
    ctaText: 'Contact ABHI PACKAGING for product information and business enquiries.'
  },
  '/resources/enquiry-checklist': {
    name: 'Enquiry Checklist',
    crumb: 'Resources / Enquiry Checklist',
    eyebrow: 'RESOURCES · ENQUIRY CHECKLIST',
    title: 'Prepare your',
    accent: 'packaging enquiry.',
    intro: 'A few simple details can help ABHI PACKAGING understand your BOPP bag requirement and respond faster.',
    heading: 'Before you',
    headingAccent: 'get in touch.',
    headingText: 'Keep these points ready when you call, message or fill in the enquiry form.',
    sections: [
      { tag: 'CHECK 01', title: 'Your contact details', text: 'Keep your name and a phone number ready so the team can respond to your enquiry.' },
      { tag: 'CHECK 02', title: 'Your requirement', text: 'Note down the BOPP bag requirement you would like to discuss and any product details you already know.' },
      { tag: 'CHECK 03', title: 'Your preferred channel', text: 'Decide whether you would like to be contacted by phone or WhatsApp.' }
    ],
    ctaTitle: 'Have your details ready?',
    ctaText: 'Send your BOPP bag enquiry to ABHI PACKAGING.'
  },
  '/resources/faqs': {
    name: 'Packaging FAQs',
    crumb: 'Resources / Packaging FAQs',
    eyebrow: 'RESOURCES · FAQS',
    title: 'Packaging',
    accent: 'FAQs.',
    intro: 'Common questions about ABHI PACKAGING and BOPP bag business enquiries.',
    hideFaq: true,
    heading: 'Common',
    headingAccent: 'questions.',
    headingText: 'If your question is not answered here, contact the team directly.',
    sections: [
      { tag: 'FAQ', title: 'What does ABHI PACKAGING manufacture?', text: 'ABHI PACKAGING manufactures BOPP bags. Contact the team for product information and available packaging details.' },
      { tag: 'FAQ', title: 'How do I contact ABHI PACKAGING?', text: 'You can reach the business by phone or WhatsApp. The enquiry form on the contact section also starts a WhatsApp message.' },
      { tag: 'FAQ', title: 'Where is ABHI PACKAGING based?', text: 'ABHI PACKAGING is based in Vasai (East), Palghar, Maharashtra, India.' },
      { tag: 'FAQ', title: 'Can I ask for product details?', text: 'Yes. Share the BOPP bag requirement you would like to discuss and the team can provide product information.' }
    ],
    ctaTitle: 'Still have a question?',
    ctaText: 'Contact ABHI PACKAGING for product information and business enquiries.'
  }
};

const isKnownRoute = (path) =>
  path === 'home' ||
  STATIC_ROUTES.includes(path) ||
  Object.prototype.hasOwnProperty.call(PAGE_ROUTES, path);

// Unknown hashes fall back to the home page instead of rendering an empty page.
const resolveRoute = (path) => (isKnownRoute(path) ? path : 'home');

const getInitialRoute = () => {
  const raw = getRoute();
  const resolved = resolveRoute(raw);
  if (raw !== resolved) window.history.replaceState(null, '', '#home');
  return resolved;
};

const PAGE_HIGHLIGHTS = [
  { icon: Factory, title: 'BOPP bag manufacturer', text: 'Focused on BOPP bag products for business requirements.' },
  { icon: MapPin, title: 'Vasai (East), Palghar', text: 'Based in Maharashtra, India, and open to business enquiries.' },
  { icon: Phone, title: 'Phone & WhatsApp', text: 'Direct communication with the team for product enquiries.' },
  { icon: ClipboardList, title: 'Business enquiries', text: 'Share your requirement and ask for available packaging details.' }
];

const PAGE_PROCESS = [
  { n: '01', title: 'Share your requirement', text: 'Tell ABHI PACKAGING about the BOPP bag requirement you would like to discuss.' },
  { n: '02', title: 'Discuss product details', text: 'Contact the team for product information and available packaging details.' },
  { n: '03', title: 'Connect directly', text: 'Take the conversation forward by phone or WhatsApp with the team.' }
];

const PAGE_FAQS = [
  {
    q: 'What does ABHI PACKAGING manufacture?',
    a: 'ABHI PACKAGING manufactures BOPP bags. Contact the team for product information and available packaging details.'
  },
  {
    q: 'How can I contact the team?',
    a: 'You can reach ABHI PACKAGING by phone or WhatsApp. The enquiry form in the contact section also opens a WhatsApp message.'
  },
  {
    q: 'Where is ABHI PACKAGING based?',
    a: 'The business is based in Vasai (East), Palghar, Maharashtra, India.'
  }
];

const VISUAL_BY_ROUTE = {
  '/about': 'about',
  '/products/bopp-bags': 'bag',
  '/products/gallery': 'gallery'
};

const VISUAL_CHIPS = {
  bag: ['BOPP BAGS', 'VASAI (EAST)', 'BUSINESS ENQUIRIES'],
  gallery: ['BOPP BAGS', 'PRODUCT PHOTOS', 'GALLERY']
};

function HeroVisual({ type = 'bag' }) {
  const chips = VISUAL_CHIPS[type] || VISUAL_CHIPS.bag;
  return (
    <div className={`bopp-scene scene-${type}`}>
      <div className="bopp-glow" />
      <div className="bopp-orbit" />
      <div className="bopp-orbit bopp-orbit-inner" />

      {type === 'bag' && (
        <div className="bopp-bag-wrap">
          <div className="bopp-bag-back" />
          <div className="bopp-bag">
            <span className="bopp-bag-brand">ABHI PACKAGING</span>
            <b className="bopp-bag-title">BOPP<br /><em>bags</em></b>
            <span className="bopp-bag-rule" />
            <small>Packaging for product &amp; business enquiries.</small>
            <span className="bopp-bag-shine" />
          </div>
        </div>
      )}

      {type === 'gallery' && (
        <div className="gallery-stack">
          <figure className="gallery-frame frame-1"><img src="/images/bopp-material-sample.jpg" alt="" /></figure>
          <figure className="gallery-frame frame-2"><img src="/images/bopp-bags-sample.jpg" alt="" /></figure>
        </div>
      )}

      <span className="bopp-chip bopp-chip-1">{chips[0]}</span>
      <span className="bopp-chip bopp-chip-2">{chips[1]}</span>
      <span className="bopp-chip bopp-chip-3">{chips[2]}</span>
      <span className="bopp-dot bopp-dot-1" />
      <span className="bopp-dot bopp-dot-2" />
    </div>
  );
}

function ContentPage({ page, route, wa }) {
  const [openFaq, setOpenFaq] = useState(null);
  if (!page) return null;

  const relatedPages = Object.entries(PAGE_ROUTES)
    .filter(([key]) => key !== route)
    .slice(0, 4)
    .map(([key, value]) => ({ href: `#${key}`, name: value.name, intro: value.intro }));

  return (
    <div className="resources-page content-page">
      <section className="resources-hero page-hero">
        <div className="resources-hero-bg" />
        <div className="page-orb page-orb-a" />
        <div className="page-orb page-orb-b" />
        <div className="container page-hero-grid">
          <div className="page-hero-copy" data-reveal>
            <div className="page-crumb"><a href="#home">Home</a><span>/</span><span>{page.crumb}</span></div>
            <div className="eyebrow">{page.eyebrow}</div>
            <h1>{page.title} <span className="heading-accent">{page.accent}</span></h1>
            <p>{page.intro}</p>
            <div className="resources-actions">
              <a className="btn btn-orange" href="#/contact">Send an enquiry <ArrowUpRight size={17} /></a>
              <a className="btn btn-outline" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
            </div>
          </div>

          {route === '/products/bopp-bags' ? (
            <div className="page-hero-visual page-hero-showcase" data-reveal>
              <BagShowcase />
            </div>
          ) : route === '/products/applications' ? (
            <div className="page-hero-visual page-hero-showcase" data-reveal>
              <ApplicationsVisual />
            </div>
          ) : route === '/services/manufacturing' ? (
            <div className="page-hero-visual page-hero-showcase" data-reveal>
              <ManufacturingVisual />
            </div>
          ) : route === '/services/business-enquiries' ? (
            <div className="page-hero-visual page-hero-showcase" data-reveal>
              <EnquiriesVisual />
            </div>
          ) : route === '/services/bulk-requirements' ? (
            <div className="page-hero-visual page-hero-showcase" data-reveal>
              <BulkVisual />
            </div>
          ) : route === '/resources/bopp-packaging-guide' ? (
            <div className="page-hero-visual page-hero-showcase" data-reveal>
              <GuideVisual />
            </div>
          ) : route === '/resources/enquiry-checklist' ? (
            <div className="page-hero-visual page-hero-showcase" data-reveal>
              <ChecklistVisual />
            </div>
          ) : route === '/resources/faqs' ? (
            <div className="page-hero-visual page-hero-showcase" data-reveal>
              <FaqVisual />
            </div>
          ) : (
            <div className="page-hero-visual" data-reveal aria-hidden="true">
              <HeroVisual type={VISUAL_BY_ROUTE[route] || 'bag'} />
            </div>
          )}
        </div>
      </section>

      <section className="section resources-list page-info">
        <div className="container">
          <div className="resources-head" data-reveal>
            <div>
              <div className="eyebrow">{page.eyebrow}</div>
              <h2>{page.heading} <span className="heading-accent">{page.headingAccent}</span></h2>
            </div>
            <p>{page.headingText}</p>
          </div>
          {page.images && (
            <div className="page-gallery" data-reveal>
              {page.images.map((img) => (
                <figure className="gallery-tile gallery-photo" key={img.src}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                  {img.caption && <figcaption>{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
          <div className="resources-grid three">
            {page.sections.map((item, index) => {
              const CardIcon = [Factory, ClipboardList, MessageCircle][index % 3];
              return (
                <article className="resource-card" key={item.title} data-reveal>
                  <span className="resource-icon"><CardIcon size={20} /></span>
                  <span className="resource-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section page-highlights">
        <div className="container">
          <div className="resources-head" data-reveal>
            <div>
              <div className="eyebrow">WHY ABHI PACKAGING</div>
              <h2>A professional <span className="heading-accent">packaging partner.</span></h2>
            </div>
            <p>Straightforward communication, product information and business enquiry support from Vasai (East), Palghar.</p>
          </div>
          <div className="highlight-grid">
            {PAGE_HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <article className="highlight-card" key={title} data-reveal>
                <span className="highlight-icon"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-process">
        <div className="container page-process-grid">
          <div className="process-media" data-reveal>
            <div className="process-orbit" />
            <figure className="process-photo">
              <img src="/images/bopp-selfseal-moody.jpg" alt="Clear BOPP bags from ABHI PACKAGING in a dark studio setting" loading="lazy" />
              <figcaption>
                <span className="process-badge"><span /> Business enquiries open</span>
              </figcaption>
            </figure>
          </div>
          <div className="process-copy">
            <div className="eyebrow" data-reveal>HOW IT WORKS</div>
            <h2 data-reveal>From enquiry to <span className="heading-accent">conversation.</span></h2>
            <p data-reveal>A simple, direct process for product-related business enquiries. Share what you need and the team will guide you on the next step.</p>
            <div className="process-steps">
              {PAGE_PROCESS.map((step) => (
                <div className="process-step" key={step.n} data-reveal>
                  <span className="process-num">{step.n}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {!page.hideFaq && (
        <section className="section page-faq">
          <div className="container page-faq-grid">
            <div className="page-faq-intro" data-reveal>
              <div className="eyebrow">COMMON QUESTIONS</div>
              <h2>Good to <span className="heading-accent">know.</span></h2>
              <p>Quick answers before you contact the team. For anything specific to your requirement, reach out directly.</p>
              <a className="text-link" href={wa} target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowUpRight size={16} /></a>
            </div>
            <div className="faq-list" data-reveal>
              {PAGE_FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div className={`faq-item${isOpen ? ' open' : ''}`} key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown size={18} />
                    </button>
                    <div className="faq-answer">
                      <div><p>{faq.a}</p></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section page-related">
        <div className="container">
          <div className="resources-head" data-reveal>
            <div>
              <div className="eyebrow">EXPLORE MORE</div>
              <h2>More from <span className="heading-accent">ABHI PACKAGING.</span></h2>
            </div>
            <p>Browse related pages for product information, services and packaging resources.</p>
          </div>
          <div className="related-grid">
            {relatedPages.map((item, index) => (
              <a className="related-card" href={item.href} key={item.href} data-reveal>
                <span className="related-index">0{index + 1}</span>
                <h3>{item.name}</h3>
                <p>{item.intro}</p>
                <span className="related-link">Read more <ArrowUpRight size={15} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-cta-section">
        <div className="container">
          <div className="resources-cta" data-reveal>
            <div>
              <span className="eyebrow eyebrow-light">GET IN TOUCH</span>
              <h3>{page.ctaTitle}</h3>
              <p>{page.ctaText}</p>
            </div>
            <a className="btn btn-orange" href="#/contact">Contact us <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}

const RESOURCE_CARDS = [
  {
    tag: 'BOPP BAGS',
    title: 'BOPP bags: product information',
    text: 'ABHI PACKAGING manufactures BOPP bags in Vasai (East), Palghar, Maharashtra. Contact the team for product information and available packaging details.',
    link: 'View product details',
    href: '#/products/bopp-bags'
  },
  {
    tag: 'PACKAGING GUIDE',
    title: 'Understanding BOPP packaging',
    text: 'A short guide to BOPP film, BOPP bags and what to keep in mind when making a packaging enquiry.',
    link: 'Read the guide',
    href: '#/resources/bopp-packaging-guide'
  },
  {
    tag: 'BUSINESS ENQUIRIES',
    title: 'Preparing a packaging enquiry',
    text: 'Share the BOPP bag requirement you would like to discuss, along with your name and contact details, so ABHI PACKAGING can respond to your business enquiry.',
    link: 'Use the checklist',
    href: '#/resources/enquiry-checklist'
  },
  {
    tag: 'BULK REQUIREMENTS',
    title: 'Bulk & business requirements',
    text: 'For bulk or business enquiries, contact ABHI PACKAGING directly by phone or WhatsApp to discuss your BOPP bag requirement.',
    link: 'Bulk requirements',
    href: '#/services/bulk-requirements'
  },
  {
    tag: 'FAQS',
    title: 'Packaging questions answered',
    text: 'Common questions about ABHI PACKAGING, BOPP bags and how to send a business enquiry.',
    link: 'Read the FAQs',
    href: '#/resources/faqs'
  },
  {
    tag: 'CONTACT',
    title: 'Contact ABHI PACKAGING',
    text: 'Find the business address in Vasai (East), Palghar, and call or message the team for product-related enquiries.',
    link: 'Get in touch',
    href: '#contact'
  }
];

function ResourcesPage({ wa }) {
  return (
    <div className="resources-page">
      <section className="resources-hero page-hero">
        <div className="resources-hero-bg" />
        <div className="page-orb page-orb-a" />
        <div className="page-orb page-orb-b" />
        <div className="container page-hero-grid">
          <div className="page-hero-copy" data-reveal>
            <div className="eyebrow">ABHI PACKAGING RESOURCES</div>
            <h1>BOPP packaging <span className="heading-accent">guides &amp; information.</span></h1>
            <p>Practical information on BOPP bags, packaging requirements and business enquiries from ABHI PACKAGING.</p>
            <div className="resources-actions">
              <a className="btn btn-orange" href="#/contact">Send an enquiry <ArrowUpRight size={17} /></a>
              <a className="btn btn-outline" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
            </div>
          </div>
          <div className="page-hero-visual page-hero-showcase" data-reveal>
            <ResourcesVisual />
          </div>
        </div>
      </section>

      <section className="section resources-list">
        <div className="container">
          <div className="resources-head" data-reveal>
            <div>
              <div className="eyebrow">PACKAGING RESOURCES</div>
              <h2>Information for <span className="heading-accent">your packaging enquiry.</span></h2>
            </div>
            <p>Browse ABHI PACKAGING information before contacting the team about your BOPP bag requirement.</p>
          </div>
          <div className="resources-grid">
            {RESOURCE_CARDS.map((item, index) => {
              const CardIcon = [Factory, ClipboardList, MessageCircle][index % 3];
              return (
                <article className="resource-card" key={item.title} data-reveal>
                  <span className="resource-icon"><CardIcon size={20} /></span>
                  <span className="resource-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <a href={item.href}>{item.link} <ArrowUpRight size={15} /></a>
                </article>
              );
            })}
          </div>
          <div className="resources-cta" data-reveal>
            <div>
              <span className="eyebrow eyebrow-light">GET IN TOUCH</span>
              <h3>Have a BOPP packaging question?</h3>
              <p>Contact ABHI PACKAGING for product information and business enquiries.</p>
            </div>
            <a className="btn btn-orange" href="#/contact">Contact us <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactBlock({ form, setForm, submit, submitting, sent }) {
  return (
    <section className="contact section" id="contact" data-reveal>
      <div className="container contact-grid">
        <div className="contact-copy" data-reveal>
          <div className="eyebrow">GET IN TOUCH</div>
          <h2>Have a product<br /><span className="heading-accent">enquiry?</span></h2>
          <p>Tell us what you need. Contact ABHI PACKAGING by phone, WhatsApp or the enquiry form.</p>
          <div className="contact-list">
            <a href="tel:8983431492"><span><Phone /></span><div><small>PHONE / WHATSAPP</small><b>+91 89834 31492</b></div></a>
            <a href="tel:9356212797"><span><Phone /></span><div><small>PHONE</small><b>+91 93562 12797</b></div></a>
            <div><span><MapPin /></span><div><small>BUSINESS ADDRESS</small><b>{address}</b></div></div>
          </div>
        </div>

        <form className="enquiry-form" onSubmit={submit} data-reveal>
          <div className="form-heading"><span>BUSINESS ENQUIRY</span><h3>Send us a message</h3><p>Fill in your details. Your enquiry will open in WhatsApp.</p></div>
          <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" /></label>
          <label>Phone number<input required type="tel" pattern={"[0-9+\\(\\)\\-\\s]{8,18}"} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Enter your phone number" /></label>
          <label>Product<select value={form.product} onChange={e => setForm({ ...form, product: e.target.value })}><option>BOPP Bags</option><option>Other product enquiry</option></select></label>
          <label>Message<textarea rows="3" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your requirement" /></label>
          <button className="btn btn-orange form-submit" type="submit" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send Enquiry'} <Send size={16} />
          </button>
          {sent && (
            <p className="form-success" role="status" aria-live="polite">
              ✓ Enquiry opened on WhatsApp. Please send the message there to complete your enquiry.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

const CONTACT_PREP = [
  {
    icon: Factory,
    tag: 'PRODUCT DETAILS',
    title: 'The BOPP bag you need',
    text: 'Mention the product or packaging use you have in mind, so the conversation can start from your requirement.'
  },
  {
    icon: ClipboardList,
    tag: 'REQUIREMENT',
    title: 'What you would like to discuss',
    text: 'Share any details about the BOPP bag size, style or packaging need. The team will guide you on the next step.'
  },
  {
    icon: MessageCircle,
    tag: 'CONTACT DETAILS',
    title: 'How to reach you',
    text: 'Add your name and phone number so ABHI PACKAGING can respond to your business enquiry on WhatsApp.'
  }
];

const CONTACT_FAQS = [
  {
    q: 'How can I contact ABHI PACKAGING?',
    a: 'You can call +91 89834 31492, call +91 93562 12797 or start a WhatsApp chat. The enquiry form on this page also opens a WhatsApp message with your details.'
  },
  {
    q: 'What should I include in my enquiry?',
    a: 'Share the product or packaging use you have in mind, along with your name and phone number. Clear requirement details help the team respond properly.'
  },
  {
    q: 'Where is ABHI PACKAGING located?',
    a: 'ABHI PACKAGING is based in Vasai (East), Palghar, Maharashtra, India. The full business address is listed in the contact details above.'
  },
  {
    q: 'How quickly will I get a reply?',
    a: 'Replies are handled directly by the team on phone or WhatsApp. Send your enquiry with complete details so it can be answered without delay.'
  }
];

const ABOUT_FAQS = [
  {
    q: 'What does ABHI PACKAGING manufacture?',
    a: 'ABHI PACKAGING manufactures BOPP bags. Contact the team for current product information and available packaging details.'
  },
  {
    q: 'Where is the business based?',
    a: 'ABHI PACKAGING is based in Vasai (East), Palghar, Maharashtra, India. The full address is listed in the location section on this page.'
  },
  {
    q: 'How do I get in touch?',
    a: 'Reach ABHI PACKAGING by phone or WhatsApp, or use the enquiry form on the contact page. Business enquiries are welcome.'
  },
  {
    q: 'Can I discuss a business requirement?',
    a: 'Yes. Share the BOPP bag requirement you would like to discuss and the team will guide you on the next step.'
  }
];

function AboutPage({ wa }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="resources-page content-page about-page">
      <section className="resources-hero page-hero">
        <div className="resources-hero-bg" />
        <div className="page-orb page-orb-a" />
        <div className="page-orb page-orb-b" />
        <div className="container page-hero-grid">
          <div className="page-hero-copy" data-reveal>
            <div className="page-crumb"><a href="#home">Home</a><span>/</span><span>About Us</span></div>
            <div className="eyebrow">ABOUT ABHI PACKAGING</div>
            <h1>The team behind <span className="heading-accent">your BOPP bags.</span></h1>
            <p>ABHI PACKAGING is a BOPP bags manufacturer based in Vasai (East), Palghar, Maharashtra. The business focuses on BOPP bag products and welcomes business enquiries.</p>
            <div className="resources-actions">
              <a className="btn btn-orange" href="#/contact">Send an enquiry <ArrowUpRight size={17} /></a>
              <a className="btn btn-outline" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
            </div>
          </div>
          <div className="page-hero-visual page-hero-showcase" data-reveal>
            <AboutVisual />
          </div>
        </div>
      </section>

      <section className="section about" id="about-story" data-reveal>
        <div className="container about-grid">
          <div className="about-art about-photo-art" data-reveal>
            <div className="about-photo-main"><img src="/images/bopp-selfseal-studio.jpg" alt="Clear BOPP bags from ABHI PACKAGING on a studio surface" loading="lazy" /></div>
            <div className="about-photo-inset"><img src="/images/bopp-selfseal-flatlay.jpg" alt="BOPP bags arranged on a flat-lay surface" loading="lazy" /></div>
            <div className="art-stamp"><b>BOPP<br />BAGS</b></div>
          </div>
          <div className="section-copy" data-reveal>
            <div className="eyebrow">WHO WE ARE</div>
            <h2>A BOPP bags manufacturer,<br /><span className="heading-accent">based in Vasai.</span></h2>
            <p>ABHI PACKAGING manufactures BOPP bags from its base in Vasai (East), Palghar, Maharashtra. The product focus is BOPP bags, and the business works with customers on packaging requirements.</p>
            <p>Every enquiry is handled directly by the team — share what you need and you will get product information and guidance on the next step.</p>
            <a className="text-link" href="#/products/bopp-bags">See the BOPP bag product <ChevronRight size={17} /></a>
          </div>
        </div>
      </section>

      <section className="section page-info about-focus">
        <div className="container">
          <div className="resources-head" data-reveal>
            <div>
              <div className="eyebrow">WHAT WE FOCUS ON</div>
              <h2>Simple things, <span className="heading-accent">done properly.</span></h2>
            </div>
            <p>The business stays focused on BOPP bags, clear communication and straightforward business enquiries.</p>
          </div>
          <div className="resources-grid three">
            {[
              { icon: Factory, tag: 'PRODUCT FOCUS', title: 'BOPP bag products', text: 'The product focus is BOPP bags. Ask the team for current product information and available packaging details.' },
              { icon: MapPin, tag: 'LOCATION', title: 'Vasai (East), Palghar', text: 'ABHI PACKAGING is based in Vasai (East), Palghar, Maharashtra, India.' },
              { icon: Headset, tag: 'ENQUIRIES', title: 'Business enquiries', text: 'Share your requirement by phone or WhatsApp and the team will guide you on the next step.' }
            ].map(({ icon: Icon, tag, title, text }) => (
              <article className="resource-card" key={title} data-reveal>
                <span className="resource-icon"><Icon size={20} /></span>
                <span className="resource-tag">{tag}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-location">
        <div className="container">
          <div className="about-location-card" data-reveal>
            <div className="about-location-copy">
              <div className="eyebrow eyebrow-light">FIND US</div>
              <h2>Based in <span className="heading-accent">Vasai (East), Palghar.</span></h2>
              <p>Reach the team directly for BOPP bag product information and business enquiries. Phone and WhatsApp are both open for product-related questions.</p>
            </div>
            <div className="about-location-panel">
              <div className="about-location-item">
                <span className="about-location-icon"><MapPin size={19} /></span>
                <div>
                  <span className="about-location-label">ADDRESS</span>
                  <p>{address}</p>
                </div>
              </div>
              <div className="about-location-item">
                <span className="about-location-icon"><Phone size={19} /></span>
                <div>
                  <span className="about-location-label">CALL US</span>
                  <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
                </div>
              </div>
              <div className="about-location-item">
                <span className="about-location-icon"><MessageCircle size={19} /></span>
                <div>
                  <span className="about-location-label">WHATSAPP</span>
                  <a href={wa} target="_blank" rel="noreferrer">Chat with the team</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section page-faq">
        <div className="container page-faq-grid">
          <div className="page-faq-intro" data-reveal>
            <div className="eyebrow">ABOUT US · FAQS</div>
            <h2>Good to <span className="heading-accent">know.</span></h2>
            <p>Quick answers about ABHI PACKAGING and how business enquiries are handled.</p>
            <a className="text-link" href={wa} target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowUpRight size={16} /></a>
          </div>
          <div className="faq-list" data-reveal>
            {ABOUT_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div className={`faq-item${isOpen ? ' open' : ''}`} key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} />
                  </button>
                  <div className="faq-answer">
                    <div><p>{faq.a}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section page-related">
        <div className="container">
          <div className="resources-head" data-reveal>
            <div>
              <div className="eyebrow">EXPLORE MORE</div>
              <h2>More from <span className="heading-accent">ABHI PACKAGING.</span></h2>
            </div>
            <p>Browse product information, services and packaging resources from the team.</p>
          </div>
          <div className="related-grid">
            {[
              { href: '#/products/bopp-bags', name: 'BOPP Bags', intro: 'BOPP bag product information for business packaging requirements.' },
              { href: '#/services/manufacturing', name: 'BOPP Bag Manufacturing', intro: 'What ABHI PACKAGING manufactures and how enquiries are handled.' },
              { href: '#/products/gallery', name: 'Product Gallery', intro: 'BOPP bag product visuals from ABHI PACKAGING.' },
              { href: '#/contact', name: 'Contact', intro: 'Reach the team by phone, WhatsApp or the enquiry form.' }
            ].map((item, index) => (
              <a className="related-card" href={item.href} key={item.href} data-reveal>
                <span className="related-index">0{index + 1}</span>
                <h3>{item.name}</h3>
                <p>{item.intro}</p>
                <span className="related-link">Read more <ArrowUpRight size={15} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-cta-section">
        <div className="container">
          <div className="resources-cta" data-reveal>
            <div>
              <span className="eyebrow eyebrow-light">GET IN TOUCH</span>
              <h3>Have a BOPP bag requirement?</h3>
              <p>Contact ABHI PACKAGING for product information and business enquiries.</p>
            </div>
            <a className="btn btn-orange" href="#/contact">Contact us <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactPage({ wa, form, setForm, submit, submitting, sent }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="resources-page content-page contact-page">
      <section className="resources-hero page-hero">
        <div className="resources-hero-bg" />
        <div className="page-orb page-orb-a" />
        <div className="page-orb page-orb-b" />
        <div className="container page-hero-grid">
          <div className="page-hero-copy" data-reveal>
            <div className="page-crumb"><a href="#home">Home</a><span>/</span><span>Contact</span></div>
            <div className="eyebrow">CONTACT ABHI PACKAGING</div>
            <h1>Let's talk about <span className="heading-accent">your BOPP requirement.</span></h1>
            <p>Talk to the team about BOPP bags, product details and business enquiries. Reach ABHI PACKAGING by phone, WhatsApp or the enquiry form.</p>
            <div className="resources-actions">
              <a className="btn btn-orange" href={`tel:${PHONE_TEL}`}><Phone size={17} /> Call the team</a>
              <a className="btn btn-outline" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
            </div>
          </div>
          <div className="page-hero-visual page-hero-showcase" data-reveal>
            <EnquiriesVisual />
          </div>
        </div>
      </section>

      <ContactBlock form={form} setForm={setForm} submit={submit} submitting={submitting} sent={sent} />

      <section className="section page-info">
        <div className="container">
          <div className="resources-head" data-reveal>
            <div>
              <div className="eyebrow">BEFORE YOU SEND</div>
              <h2>Helpful details for <span className="heading-accent">your enquiry.</span></h2>
            </div>
            <p>A few simple details help ABHI PACKAGING understand your BOPP packaging requirement and respond properly.</p>
          </div>
          <div className="resources-grid three">
            {CONTACT_PREP.map(({ icon: Icon, tag, title, text }) => (
              <article className="resource-card" key={title} data-reveal>
                <span className="resource-icon"><Icon size={20} /></span>
                <span className="resource-tag">{tag}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-faq">
        <div className="container page-faq-grid">
          <div className="page-faq-intro" data-reveal>
            <div className="eyebrow">CONTACT QUESTIONS</div>
            <h2>Before you <span className="heading-accent">reach out.</span></h2>
            <p>Quick answers about contacting ABHI PACKAGING. For anything specific to your requirement, reach out directly.</p>
            <a className="text-link" href={wa} target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowUpRight size={16} /></a>
          </div>
          <div className="faq-list" data-reveal>
            {CONTACT_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div className={`faq-item${isOpen ? ' open' : ''}`} key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} />
                  </button>
                  <div className="faq-answer">
                    <div><p>{faq.a}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section page-related">
        <div className="container">
          <div className="resources-head" data-reveal>
            <div>
              <div className="eyebrow">EXPLORE MORE</div>
              <h2>More from <span className="heading-accent">ABHI PACKAGING.</span></h2>
            </div>
            <p>Browse product information, services and packaging resources before sending your enquiry.</p>
          </div>
          <div className="related-grid">
            {[
              { href: '#/products/bopp-bags', name: 'BOPP Bags', intro: 'BOPP bag product information for business packaging requirements.' },
              { href: '#/services/manufacturing', name: 'BOPP Bag Manufacturing', intro: 'How BOPP bag manufacturing enquiries are handled by the team.' },
              { href: '#/services/bulk-requirements', name: 'Bulk Requirements', intro: 'Discuss bulk or business BOPP bag requirements directly.' },
              { href: '#/resources/faqs', name: 'Packaging FAQs', intro: 'Common questions about BOPP packaging and business enquiries.' }
            ].map((item, index) => (
              <a className="related-card" href={item.href} key={item.href} data-reveal>
                <span className="related-index">0{index + 1}</span>
                <h3>{item.name}</h3>
                <p>{item.intro}</p>
                <span className="related-link">Read more <ArrowUpRight size={15} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [route, setRoute] = useState(getInitialRoute);
  const [form, setForm] = useState({ name: '', phone: '', product: 'BOPP Bags', message: '' });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  const headerRef = useRef(null);

  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello ABHI PACKAGING, I would like to enquire about your BOPP bags.')}`;

  const closeMenu = () => setMenuOpen(false);

  const submit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    const message = `Hello ABHI PACKAGING, I would like to make an enquiry.\nName: ${form.name}\nPhone: ${form.phone}\nProduct: ${form.product}\nMessage: ${form.message}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 900);
  };

  // Hash routing: home sections + separate content pages
  useEffect(() => {
    const onHashChange = () => {
      const rawRoute = getRoute();
      const nextRoute = resolveRoute(rawRoute);
      if (rawRoute !== nextRoute) window.history.replaceState(null, '', '#home');
      const hash = window.location.hash;
      setRoute(nextRoute);
      setMenuOpen(false);
      setOpenDropdown(null);
      setActiveSection(hash.startsWith('#/') ? '' : hash);

      // Scroll to home page sections explicitly (native anchor scroll can be
      // interrupted by the re-render that follows a hashchange).
      if (nextRoute === 'home' && hash.startsWith('#') && !hash.startsWith('#/') && hash.length > 1) {
        setTimeout(() => {
          const target = document.querySelector(hash);
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }, 80);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpenDropdown(null);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const page = PAGE_ROUTES[route];
    const isResources = route === '/resources';
    const isContact = route === '/contact';
    const isAbout = route === '/about';
    document.title = page
      ? `${page.name} | ABHI PACKAGING`
      : isResources
        ? 'Resources | ABHI PACKAGING'
        : isContact
          ? 'Contact | ABHI PACKAGING'
          : isAbout
            ? 'About Us | ABHI PACKAGING'
            : HOME_TITLE;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', page
        ? page.intro
        : isResources
          ? 'BOPP packaging resources and business information from ABHI PACKAGING, a BOPP bags manufacturer in Vasai (East), Palghar, Maharashtra.'
          : isContact
            ? 'Contact ABHI PACKAGING in Vasai (East), Palghar, Maharashtra for BOPP bags, product information and business enquiries by phone, WhatsApp or the enquiry form.'
            : isAbout
              ? 'About ABHI PACKAGING, a BOPP bags manufacturer based in Vasai (East), Palghar, Maharashtra. Business enquiries are welcome by phone or WhatsApp.'
              : HOME_DESCRIPTION
      );
    }

    if (route !== 'home') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const hash = window.location.hash;
    if (hash && hash.startsWith('#') && !hash.startsWith('#/')) {
      const target = document.querySelector(hash);
      if (target) {
        const timer = setTimeout(() => {
          setActiveSection(hash);
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
        }, 60);
        return () => clearTimeout(timer);
      }
    }
  }, [route]);

  // Sticky glass navbar: scrolled state + active section tracking
  useEffect(() => {
    const sectionLinks = NAV_ITEMS
      .filter((item) => !item.children && item.href.startsWith('#') && !item.href.startsWith('#/'))
      .map((item) => item.href);
    const onScroll = () => {
      const scrolled = window.scrollY > 10;
      if (headerRef.current) {
        headerRef.current.classList.toggle('scrolled', scrolled);
      }

      if (route !== 'home') return;

      // Active nav indicator based on scroll position
      const sections = sectionLinks.map((id) => document.querySelector(id));
      const scrollY = window.scrollY + 120;
      let active = '#home';
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && el.offsetTop <= scrollY) {
          active = sectionLinks[i];
          break;
        }
      }
      setActiveSection(active);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  // Scroll-triggered reveal animations (fade-up, staggered)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add('in-view');
          if (prefersReduced) {
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -60px 0px' });

    const revealEls = document.querySelectorAll('[data-reveal]');
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = prefersReduced ? '0s' : `${Math.min(i * 0.03, 0.15)}s`;
      observer.observe(el);
    });

    // Immediately reveal elements already in viewport (anchor jumps / fast scroll)
    const checkAlreadyVisible = () => {
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
          el.classList.add('in-view');
          if (prefersReduced) {
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
          observer.unobserve(el);
        }
      });
    };
    checkAlreadyVisible();
    window.addEventListener('scroll', checkAlreadyVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkAlreadyVisible);
    };
  }, [route]);

  return <>
    <header className="header" ref={headerRef}>
      <div className="container nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="ABHI PACKAGING home">
          <img className="brand-logo" src="/images/logo-cropped.png" alt="ABHI PACKAGING logo" />
          <span className="brand-text">
            <strong>ABHI PACKAGING</strong>
            <small>BOPP BAGS MANUFACTURER</small>
          </span>
        </a>
        <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {NAV_ITEMS.map((item) => {
            if (item.children) {
              const isOpen = openDropdown === item.label;
              const isActive = route !== 'home'
                ? item.children.some((child) => child.href === `#${route}`)
                : item.section === activeSection;
              return (
                <div className={`nav-item has-children${isOpen ? ' open' : ''}`} key={item.label}>
                  <button
                    type="button"
                    className={`nav-link nav-drop-toggle${isActive ? ' active' : ''}`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown size={15} className="chev" />
                  </button>
                  <div className="nav-dropdown" role="menu">
                    {item.children.map((child) => (
                      <a
                        key={child.href}
                        href={child.href}
                        role="menuitem"
                        className={route !== 'home' && child.href === `#${route}` ? 'active' : ''}
                        onClick={() => {
                          closeMenu();
                          setOpenDropdown(null);
                        }}
                      >
                        <span className="drop-title">{child.label}</span>
                        <span className="drop-desc">{child.desc}</span>
                      </a>
                    ))}
                  </div>
                </div>
              );
            }
            const isActive = item.href.startsWith('#/')
              ? route === item.href.slice(1)
              : activeSection === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link${isActive ? ' active' : ''}`}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            );
          })}
          <a className="nav-cta" href="#/contact" onClick={closeMenu}>Get a Quote <ArrowUpRight size={16} /></a>
        </nav>
      </div>
    </header>

    <main>
      {route === 'home' ? (
        <>
      <section className="hero hero-21" id="home" data-reveal>
        <div className="hero-mesh" />
        <div className="hero-spotlight" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow" data-reveal><span /> PACKAGING MANUFACTURER</div>
            <h1 data-reveal>Packaging that<br /><em>makes an impact.</em></h1>
            <p className="hero-lead" data-reveal>Your source for BOPP bags and packaging solutions. Connect with ABHI PACKAGING for product information and business enquiries.</p>
            <div className="hero-actions" data-reveal>
              <a className="btn hero-btn-primary" href="#products">Explore Products <ArrowUpRight size={17} /></a>
              <a className="btn hero-btn-ghost" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Enquire on WhatsApp</a>
            </div>
            <div className="hero-note" data-reveal>
              <span className="note-icon"><Factory size={17} /></span>
              <span><b>BOPP bags manufacturer</b><small>Contact us to discuss your requirements</small></span>
            </div>
          </div>

          <div className="hero-bento">
            <HeroBento />
          </div>
        </div>
      </section>

      <section className="section about" id="about" data-reveal>
        <div className="container about-grid">
          <div className="about-art about-photo-art" data-reveal>
            <div className="about-photo-main"><img src="/images/bopp-bags-sample.jpg" alt="BOPP bag product sample" /></div>
            <div className="about-photo-inset"><img src="/images/bopp-material-sample.jpg" alt="Additional BOPP product sample" /></div>
            <div className="art-stamp"><b>BOPP<br />BAGS</b></div>
          </div>
          <div className="section-copy" data-reveal>
            <div className="eyebrow">ABOUT OUR COMPANY</div>
            <h2>A packaging partner<br /><span className="heading-accent">for your business.</span></h2>
            <p>ABHI PACKAGING is a manufacturer of BOPP bags, based in Vasai (East), Palghar, Maharashtra. We welcome business enquiries from customers looking for BOPP bag products.</p>
            <p>Contact us to discuss your product requirements and get more information about our available packaging options.</p>
            <a className="text-link" href="#/about">More about ABHI PACKAGING <ChevronRight size={17} /></a>
          </div>
        </div>
      </section>

      <section className="section products" id="products" data-reveal>
        <div className="container">
          <div className="section-heading" data-reveal>
            <div><div className="eyebrow">WHAT WE MANUFACTURE</div><h2>Our <span className="heading-accent">product</span></h2></div>
            <p>ABHI PACKAGING manufactures BOPP bags. Contact us for product details, specifications and enquiries.</p>
          </div>
          <div className="product-grid">
            <article className="product-card" data-reveal>
              <div className="product-image product-photo-pair">
                <figure><img src="/images/bopp-material-sample.jpg" alt="BOPP product sample" /></figure>
                <figure><img src="/images/bopp-bags-sample.jpg" alt="BOPP bag sample" /></figure>
                <span className="image-index">PRODUCT PHOTOS</span>
              </div>
              <div className="product-info">
                <div><span className="product-kicker">PACKAGING PRODUCT</span><h3>BOPP Bags</h3></div>
                <a href="#contact" aria-label="Enquire about BOPP bags"><ArrowUpRight /></a>
                <p>Contact ABHI PACKAGING for product information and business enquiries.</p>
              </div>
            </article>

            <article className="product-card product-card-note" data-reveal>
              <div className="note-visual">
                <div className="note-visual-icon"><ClipboardList size={46} /></div>
                <span>SHARE YOUR REQUIREMENT</span>
              </div>
              <div className="product-info">
                <div><span className="product-kicker">PRODUCT ENQUIRY</span><h3>Need more details?</h3></div>
                <a href="#contact" aria-label="Send a product enquiry"><ArrowUpRight /></a>
                <p>Tell us what you are looking for and contact our team to discuss your BOPP bag requirements.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section services" id="services" data-reveal>
        <div className="container">
          <div className="section-heading" data-reveal>
            <div><div className="eyebrow">HOW WE CAN HELP</div><h2>Our <span className="heading-accent">services</span></h2></div>
            <p>Contact ABHI PACKAGING for BOPP bag manufacturing and product-related business enquiries.</p>
          </div>
          <div className="service-grid">
            <article className="service-card" data-reveal><span><Factory size={23} /></span><h3>BOPP Bag Manufacturing</h3><p>Manufacturing of BOPP bags for business requirements.</p></article>
            <article className="service-card" data-reveal><span><ClipboardList size={23} /></span><h3>Product Enquiries</h3><p>Get in touch to discuss product information and specifications.</p></article>
            <article className="service-card" data-reveal><span><Headset size={23} /></span><h3>Direct Communication</h3><p>Contact the business by phone or WhatsApp for enquiries.</p></article>
          </div>
        </div>
      </section>

      <section className="why" id="why" data-reveal>
        <div className="container why-inner">
          <div data-reveal>
            <div className="eyebrow eyebrow-light">WHY CONTACT ABHI PACKAGING</div>
            <h2>Let's discuss your<br /><span className="heading-accent">packaging needs.</span></h2>
            <p>For BOPP bag product details and business enquiries, get in touch directly.</p>
            <a className="btn btn-orange" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp Us</a>
          </div>
          <div className="why-points" data-reveal>
            <div><span>01</span><b>BOPP bag manufacturer</b><small>Focused on BOPP bag products</small></div>
            <div><span>02</span><b>Direct communication</b><small>Contact us by phone or WhatsApp</small></div>
            <div><span>03</span><b>Business enquiries welcome</b><small>Tell us what you are looking for</small></div>
          </div>
        </div>
      </section>

      <section className="section gallery" id="gallery" data-reveal>
        <div className="container">
          <div className="section-heading" data-reveal>
            <div><div className="eyebrow">PRODUCT & PACKAGING</div><h2>Product <span className="heading-accent">gallery</span></h2></div>
            <p>BOPP bag product visuals from ABHI PACKAGING. Contact the team for current product information and business enquiries.</p>
          </div>
          <div className="gallery-grid gallery-showcase">
            <figure className="gallery-tile gallery-photo" data-reveal>
              <img src="/images/bopp-brand-3.jpg" alt="BOPP bags manufacturer ABHI PACKAGING product visual" loading="lazy" />
            </figure>
            <figure className="gallery-tile gallery-photo" data-reveal>
              <img src="/images/bopp-brand-2.jpg" alt="BOPP bags and packaging solutions from ABHI PACKAGING" loading="lazy" />
            </figure>
            <figure className="gallery-tile gallery-photo" data-reveal>
              <img src="/images/bopp-brand-1.jpg" alt="BOPP bags with ABHI PACKAGING WhatsApp enquiry visual" loading="lazy" />
            </figure>
            <a className="gallery-tile gallery-three gallery-cta" href={wa} target="_blank" rel="noreferrer" data-reveal>
              <MessageCircle size={30} />
              <b>Enquire on WhatsApp</b>
              <small>Connect with ABHI PACKAGING for BOPP bag product information.</small>
              <span className="gallery-cta-link">Chat with the team <ArrowUpRight size={15} /></span>
            </a>
          </div>
          <div className="gallery-foot" data-reveal>
            <p>Looking for product details or a specific BOPP bag requirement?</p>
            <a className="text-link" href="#/products/gallery">View full gallery <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section bag-styles" id="bag-styles" data-reveal>
        <div className="container">
          <div className="section-heading" data-reveal>
            <div><div className="eyebrow">PRODUCT RANGE</div><h2>BOPP bags, <span className="heading-accent">up close</span></h2></div>
            <p>Additional BOPP bag product visuals from ABHI PACKAGING in studio, flat-lay and dark-background settings. Contact the team for current product information.</p>
          </div>
          <div className="bag-marquee" data-reveal>
            <div className="bag-track">
              {[...BAG_VISUALS, ...BAG_VISUALS].map((bag, index) => {
                const isClone = index >= BAG_VISUALS.length;
                return (
                  <figure className="bag-tile" key={`${bag.src}-${index}`} aria-hidden={isClone ? 'true' : undefined}>
                    <img src={bag.src} alt={isClone ? '' : bag.alt} />
                  </figure>
                );
              })}
            </div>
          </div>
          <div className="gallery-foot" data-reveal>
            <p>Ask ABHI PACKAGING about your BOPP bag requirement.</p>
            <a className="text-link" href="#/products/gallery">See all product visuals <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <ContactBlock form={form} setForm={setForm} submit={submit} submitting={submitting} sent={sent} />
        </>
      ) : route === '/resources' ? (
        <ResourcesPage wa={wa} />
      ) : route === '/about' ? (
        <AboutPage wa={wa} />
      ) : route === '/contact' ? (
        <ContactPage wa={wa} form={form} setForm={setForm} submit={submit} submitting={submitting} sent={sent} />
      ) : (
        <ContentPage key={route} route={route} page={PAGE_ROUTES[route]} wa={wa} />
      )}
    </main>

    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="footer-logo" href="#home" aria-label="ABHI PACKAGING home">
              <img src="/images/logo-cropped.png" alt="ABHI PACKAGING logo" />
            </a>
            <p>BOPP bags for business packaging, manufactured in Vasai (East), Palghar, Maharashtra. Contact the team for product information and business enquiries.</p>
            <a className="footer-cta" href="#/contact">Send an enquiry <ArrowUpRight size={16} /></a>
          </div>

          <nav className="footer-col" aria-label="Product">
            <h4>Product</h4>
            <ul>
              <li><a href="#/products/bopp-bags">BOPP Bags</a></li>
              <li><a href="#/products/applications">Packaging Applications</a></li>
              <li><a href="#/products/gallery">Product Gallery</a></li>
              <li><a href="#/services/manufacturing">BOPP Bag Manufacturing</a></li>
              <li><a href="#/services/bulk-requirements">Bulk Requirements</a></li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Guides">
            <h4>Guides</h4>
            <ul>
              <li><a href="#/resources/bopp-packaging-guide">BOPP Packaging Guide</a></li>
              <li><a href="#/resources/enquiry-checklist">Enquiry Checklist</a></li>
              <li><a href="#/resources/faqs">Packaging FAQs</a></li>
              <li><a href="#/resources">All Resources</a></li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Company">
            <h4>Company</h4>
            <ul>
              <li><a href="#/about">About Us</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#/contact">Contact</a></li>
            </ul>
          </nav>

          <div className="footer-touch">
            <h4>Get in touch</h4>
            <p>Questions about BOPP bags or your packaging requirement? Contact the team directly.</p>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <span className="footer-contact-icon"><Phone size={19} /></span>
                <div>
                  <span className="footer-contact-label">CALL US</span>
                  <a className="footer-contact-value" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
                </div>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon"><MessageCircle size={19} /></span>
                <div>
                  <span className="footer-contact-label">WHATSAPP</span>
                  <a className="footer-contact-value" href={wa} target="_blank" rel="noreferrer">Chat with the team</a>
                </div>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon"><MapPin size={19} /></span>
                <div>
                  <span className="footer-contact-label">OFFICE</span>
                  <span className="footer-contact-value footer-address">{address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ABHI PACKAGING. All rights reserved.</span>
          <button type="button" className="footer-top-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <ArrowUp size={15} /> Back to top
          </button>
        </div>
      </div>
    </footer>

    <a className="floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23} /></a>
  </>;
}

export default App;
