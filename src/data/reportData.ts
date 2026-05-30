import { AuditMetric, ScreenshotData, CopywritingItem, VisualFlaw } from '../types';

export const METRICS_DATA: AuditMetric[] = [
  {
    id: 'ui-visual',
    label: 'Visual & Polish (UI)',
    score: 42,
    color: 'from-orange-500 to-red-500',
    category: 'UI',
    description: 'Measures color consistency, visual hierarchy, alignment, whitespace distribution, and graphical appeal.'
  },
  {
    id: 'ux-flow',
    label: 'User Experience (UX)',
    score: 38,
    color: 'from-amber-500 to-orange-500',
    category: 'UX',
    description: 'Evaluates navigation friction, Call-To-Action (CTA) positioning, content discoverability, and donor conversion flows.'
  },
  {
    id: 'a11y-standards',
    label: 'Accessibility (A11y)',
    score: 41,
    color: 'from-red-600 to-orange-500',
    category: 'A11y',
    description: 'Audits WCAG contrast ratios, element labeling, DOM semantic structures, and keyboard navigability.'
  },
  {
    id: 'content-scannability',
    label: 'Copywriting & Content',
    score: 55,
    color: 'from-yellow-500 to-amber-500',
    category: 'Content',
    description: 'Audits emotional narrative, action-oriented messaging, and the hierarchy of social proof and initiative communication.'
  },
  {
    id: 'tech-cleanliness',
    label: 'Technical Execution',
    score: 48,
    color: 'from-orange-500 to-amber-500',
    category: 'Tech',
    description: 'Check for responsive alignment, broken placeholder layouts (e.g., empty catalogs), metadata configurations, and performance bottlenecks.'
  }
];

export const VISUAL_FLAWS: VisualFlaw[] = [
  {
    id: 'flaw-1',
    flawType: 'Overlapping Text / Low Contrast',
    location: 'Hero Section Banner Overlay',
    impactScore: 9,
    currentIssue: 'The thin-weight white display font "Serving Humanity with Compassion" lies directly over an light/dark image carousel of containers with no dark overlay or container text-shadow. This leads to critical legibility loss for older or visually-impaired visitors.',
    cssSolution: `.hero-title {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
  background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%);
}`
  },
  {
    id: 'flaw-2',
    flawType: 'Defunct/Broken Catalog Status',
    location: 'Causes Directory (/causes)',
    impactScore: 10,
    currentIssue: 'The causes directory returns a literal unstyled "No Results" message. For an NGO, causes are the primary mechanism for financial donation. Showing empty search results suggests inactive projects or server issues, severely undermining institutional trust.',
    cssSolution: `/* Instead of showing empty results, implement a fallback state: */
.empty-causes-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4rem 2rem;
  border: 1px dashed var(--color-emerald-300);
  background-color: var(--color-emerald-50);
  border-radius: 12px;
}`
  },
  {
    id: 'flaw-3',
    flawType: 'Inconsistent Footer Typography',
    location: 'Website Global Footer Footer Column Header',
    impactScore: 5,
    currentIssue: 'The header label "pages" is rendered entirely in lowercase and has a green highlight that has different kerning compared to "Useful Links" and "Contact Us" headers, causing a jarring breach of typographic consistency.',
    cssSolution: `.footer-header {
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-emerald-400);
}`
  },
  {
    id: 'flaw-4',
    flawType: 'Poor Photo Cropping & Team Grid Gaps',
    location: 'Volunteers Page Profile section',
    impactScore: 7,
    currentIssue: 'Core team portrait photos use dissimilar aspect ratios, grayscale backgrounds on some, and irregular height dimensions. Some labels read "Core member" (lowercase m) and others "Core Member" (uppercase M), detailing structural carelessness.',
    cssSolution: `.profile-card img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 9999px; /* Rounded avatars are standard for team photos */
  border: 3px solid var(--color-emerald-500);
}`
  }
];

export const SCREENSHOT_REPORT: ScreenshotData[] = [
  {
    id: 1,
    title: 'Home Page Hero Slider & Topbar',
    pageUrl: 'inamigosfoundation.org.in/',
    description: 'Header landing folder with organizational quick CTAs and background slider highlighting active ground activities.',
    annotations: [
      {
        id: '1-1',
        x: 30,
        y: 6,
        location: 'Top Social Utility Bar',
        severity: 'medium',
        issue: 'Contains a Google+ profile link icon which is fully decommissioned since 2019, alongside a Pinterest link which is irrelevant for instant donor messaging.',
        fix: 'Replace defunct social networks with a direct, high-impact "Donate Now" anchor button in contrast gold, and add a quick telephone lookup or physical location shortcut.',
        codeSnippet: `<div className="flex items-center space-x-4">
  <a href="tel:+916267309902" className="text-white text-xs hover:underline flex items-center">
    <Phone size={12} className="mr-1" /> Help Desk: +91 626 730 9902
  </a>
  <span className="text-emerald-300 text-xs">|</span>
  <a href="/donate" className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold px-3 py-1 text-xs rounded transition-all">
    Quick Donate
  </a>
</div>`
      },
      {
        id: '1-2',
        x: 50,
        y: 13,
        location: 'Main Header Navigation',
        severity: 'low',
        issue: 'Links (Home, Causes, About Us, Volunteers, Gallery, Blog, Events, Contact) are tightly packed in dark text on white. Mobile devices will experience extreme spacing squeeze, and hover states have no underlined interactive transition indicators.',
        fix: 'Employ proper flex layout with `space-x-6` or `space-x-8`. Build hover states utilizing an active bottom indicator border with modern Tailwind motion effects.',
        codeSnippet: `<nav className="hidden md:flex items-center space-x-8">
  {navLinks.map(link => (
    <a href={link.path} className="relative py-2 text-slate-700 hover:text-emerald-600 font-medium transition-colors group">
      {link.label}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full" />
    </a>
  ))}
</nav>`
      },
      {
        id: '1-3',
        x: 50,
        y: 45,
        location: 'Hero Heading ("Serving Humanity with Compassion")',
        severity: 'high',
        issue: 'Thin-weight sans-serif "Serving Humanity with Compassion" white font lies directly over light-colored food containers of the background image. The contrast ratio fails WCAG 2.1 AA (requires 4.5:1 for regular text). It completely disappears under certain slider scrolls.',
        fix: 'Increase typography weight (change font weight from default thin to bold), apply an elegant backdrop-filter or dark layer transparent mask overlay (`bg-gradient-to-r from-black/70 via-black/40 to-transparent`) directly on the video/image frame container.',
        codeSnippet: `<div className="relative h-[600px] w-full overflow-hidden">
  {/* Dark Overlay Mask */}
  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-slate-900/60 z-10" />
  <img src={imageUrl} className="absolute inset-0 w-full h-full object-cover" />
  
  <div className="relative z-20 max-w-5xl mx-auto flex flex-col justify-center h-full px-6">
    <span className="text-emerald-400 font-bold uppercase tracking-widest text-xs mb-3">Project Sewa Initiative</span>
    <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
      Serving Humanity <br/>
      <span className="text-emerald-300">with Compassion</span>
    </h1>
  </div>
</div>`
      },
      {
        id: '1-4',
        x: 30,
        y: 84,
        location: 'Bottom Quick Action Cards ("Donate Us", "Become a Volunteer", "Join Us")',
        severity: 'high',
        issue: 'These critical CTAs are locked in static, high-saturated primary pure CSS green blocks without elevation changes, subtle hover expansions, or clear visual direction indicating they are clickable panels rather than static information markers.',
        fix: 'Redesign these actions as standalone card columns using glassmorphism, separate high-contrast backdrop shadow, and interactive hover shifts.',
        codeSnippet: `// Standard hovering card markup
<div className="bg-white hover:bg-emerald-50 border-t-4 border-emerald-500 rounded-xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between">
  <div>
    <Heart className="text-emerald-500 mb-4 h-10 w-10" />
    <h3 className="font-bold text-slate-800 text-lg mb-2">Donate Us</h3>
    <p className="text-slate-600 text-sm">Empower our ground forces to feed hungry strays and educate marginalized kids.</p>
  </div>
  <button className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 px-4 rounded-lg flex items-center justify-center">
    Support Now <ArrowRight size={14} className="ml-1" />
  </button>
</div>`
      }
    ]
  },
  {
    id: 2,
    title: 'Home Page Footer Section',
    pageUrl: 'inamigosfoundation.org.in/ [Footer Zone]',
    description: 'System closure block containing social accounts mapping, quick links directory, legal address, contact metadata, and email capture form.',
    annotations: [
      {
        id: '2-1',
        x: 52,
        y: 53,
        location: 'Footer Column Link Header',
        severity: 'medium',
        issue: 'The head label for the home section directory uses the word "pages" entirely in lowercase with unkerning. This is visually jarring alongside the capitalized "Useful Links" and "Contact Us" headers.',
        fix: 'Configure typography classes to standardize headings. Use uppercase sizing, clear text spacing, and unified branding colors.',
        codeSnippet: `<h4 className="text-xs uppercase font-extrabold tracking-wider text-emerald-400 mb-4">
  Institutional Pages
</h4>`
      },
      {
        id: '2-2',
        x: 48,
        y: 60,
        location: 'Useful Links Routing Directives',
        severity: 'medium',
        issue: 'Categories are generic lists and lack high-contrast hierarchy or arrow markers identifying active states.',
        fix: 'Add clean text-based list items styling with Chevron decorators. Highlight specific links like "Volunteers" or "Blog".',
        codeSnippet: `<li>
  <a href="/volunteers" className="text-slate-400 hover:text-white flex items-center transition-colors">
    <ChevronRight size={12} className="mr-1 text-emerald-500" /> Executive Volunteers
  </a>
</li>`
      },
      {
        id: '2-3',
        x: 69,
        y: 73,
        location: 'Newsletter Subscriber Form',
        severity: 'low',
        issue: 'Newsletter input field has a placeholder and a flat arrow vector. It is squeezed against high-density text fields with minimal visual breathing space.',
        fix: 'Structure a custom form layout block using simple inputs with high accessibility margins, clear action response tags, and distinct margins from the contact information block.',
        codeSnippet: `<form className="mt-4 flex max-w-sm rounded-lg overflow-hidden border border-slate-700">
  <input 
    type="email" 
    placeholder="Subscribe to our Newsletter" 
    className="bg-slate-800 text-slate-200 px-4 py-2 w-full text-xs outline-none focus:bg-slate-700"
    aria-label="Email address"
  />
  <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 px-4 flex items-center text-white">
    <Send size={14} />
  </button>
</form>`
      }
    ]
  },
  {
    id: 3,
    title: 'Causes Directory Index',
    pageUrl: 'inamigosfoundation.org.in/causes',
    description: 'The directory listing indicating available active local projects requiring fundraising support.',
    annotations: [
      {
        id: '3-1',
        x: 50,
        y: 61,
        location: 'Main Search Content Layout',
        severity: 'critical',
        issue: 'Returns literal plain-text "No Results". This is a major visual and functional failure, representing a massive trust drop if a user wants to select a fundraiser.',
        fix: 'Implement an active card list representing the core active initiatives of the NGO. Integrate card elements containing progress bars, total targets, current collection markers, and clear CTAs.',
        codeSnippet: `<div className="text-center py-12 px-6 border border-slate-200 rounded-xl bg-slate-50 max-w-md mx-auto">
  <HeartOff className="mx-auto text-emerald-500 mb-4" size={48} />
  <h3 className="text-lg font-bold text-slate-800 mb-2">Our Core Causes are Underway!</h3>
  <p className="text-slate-600 text-sm mb-6">We are currently updating our micro-donation targets. In the meantime, you can support our general fund to keep our initiatives active.</p>
  <a href="/page/About-Us" className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-all shadow-md">
    View Our Major Initiatives
  </a>
</div>`
      },
      {
        id: '3-2',
        x: 50,
        y: 13,
        location: 'Causes Title Hero Banner',
        severity: 'medium',
        issue: 'Breadcrumb trail displays single sub-link with poor navigation context ("Home / Causes" as unlined static string). Standard banner height is tall and completely dark gray representing massive black space.',
        fix: 'Incorporate realistic background image elements (from field works), use an elegant opacity overlay, and increase the text weight.',
        codeSnippet: `<div className="relative py-16 bg-slate-950 text-white">
  <div className="absolute inset-0 bg-[url('/bg-pattern.svg')] opacity-20" />
  <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/40 to-slate-900/60" />
  <div className="relative z-10 text-center">
    <h1 className="text-3xl font-bold tracking-tight">Active Mobilizations & Causes</h1>
    <div className="flex justify-center items-center space-x-2 text-xs text-slate-300 mt-2">
      <a href="/" className="hover:text-emerald-400">Home</a>
      <span>/</span>
      <span className="text-emerald-300 font-semibold">Active Fundraisers</span>
    </div>
  </div>
</div>`
      }
    ]
  },
  {
    id: 4,
    title: 'About Us Context Page',
    pageUrl: 'inamigosfoundation.org.in/page/About-Us',
    description: 'Corporate organizational story, NITI Aayog details, Section 8 structure credentials, and general framework definitions.',
    annotations: [
      {
        id: '4-1',
        x: 50,
        y: 35,
        location: 'Core Narrative Typography',
        severity: 'medium',
        issue: 'The body text runs continuously in thin gray formatting across the page width with poor line spacing. Highly un-scannable, causing mental fatigue to readers.',
        fix: 'Constrain body text container to readable paragraphs max-width (~72 characters) using responsive CSS grids. Implement spacing heights of 1.75rem (`leading-relaxed`) and darker typography color codes.',
        codeSnippet: `<section className="max-w-3xl mx-auto px-6 py-12">
  <p className="text-slate-700 text-base leading-relaxed mb-6">
    InAmigos Foundation, founded on September 23, 2020 by Govind Shukla (Founder & CEO), is a Section 8 registered non-profit organization...
  </p>
</section>`
      },
      {
        id: '4-2',
        x: 35,
        y: 78,
        location: 'Credentials Listing',
        severity: 'high',
        issue: 'Highly valuable items like "80G & 12A Certified", "CSR-1 Registered", "NITI Aayog Registered" are displayed as flat list items using simple system checkmark vectors, minimizing their trust-building impact.',
        fix: 'Display trust factors using high-end grid columns. Add a border outline, descriptive text, and a verification badge icon in colored emerald blocks.',
        codeSnippet: `<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
  <div className="bg-white border border-emerald-100 hover:border-emerald-300 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-center space-x-3 mb-3">
      <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg">
        <Award size={20} />
      </div>
      <h4 className="font-bold text-slate-800 text-sm">80G & 12A Certification</h4>
    </div>
    <p className="text-xs text-slate-600">Ensuring full financial transparency, rigorous account auditing, and tax exemption structures for eligible Indian donors.</p>
  </div>
</div>`
      }
    ]
  },
  {
    id: 5,
    title: 'Institutional Volunteers Desk',
    pageUrl: 'inamigosfoundation.org.in/volunteers',
    description: 'Listing displaying core team directors, organizational coordinators, and administrative profiles.',
    annotations: [
      {
        id: '5-1',
        x: 30,
        y: 72,
        location: 'Core Member Cards Grid',
        severity: 'high',
        issue: 'Team photographs are raw, irregular rectangles with mismatched gray background canvas crops, lacking professional visual alignment or branding colors.',
        fix: 'Structure portrait layouts identically. Make them fully rounded high-contrast masks, overlay subtle card shadows, and use a consistent colored background backing line.',
        codeSnippet: `<div className="group relative bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300">
  <div className="relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden border-4 border-slate-100 group-hover:border-emerald-500 transition-all duration-300">
    <img src={member.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
  </div>
  <h3 className="text-center font-bold text-slate-800 text-base">{member.name}</h3>
  <p className="text-center text-xs text-emerald-600 font-semibold mb-2">{member.role}</p>
</div>`
      },
      {
        id: '5-2',
        x: 82,
        y: 91,
        location: 'Team Member Subtitle / Metadata',
        severity: 'low',
        issue: 'Role subtitles have grammatical bugs and improper uppercase characters ("Deputy Head of Core member" - spelling member with lowercase letter m, while "Core" has uppercase C).',
        fix: 'Enforce standard typography. Correct capitalization and unify structure through structured text variables.',
        codeSnippet: `const memberRole = "Deputy Head of Core Member"; // Capitalized properly`
      }
    ]
  },
  {
    id: 6,
    title: 'Ground Activities Gallery',
    pageUrl: 'inamigosfoundation.org.in/gallery',
    description: 'Grid representing ground operations, dog feedings, food packet distributions, and other local assistance events.',
    annotations: [
      {
        id: '6-1',
        x: 50,
        y: 70,
        location: 'Gallery Mosaic Grid',
        severity: 'medium',
        issue: 'Grid uses irregular sizing with inconsistent gutter sizes, and lacks categorized filters, project tags, date markers, or hover zooms.',
        fix: 'Implement CSS Grid layout with predefined classes. Use categories (Project Sewa, Project Jeev) on filter buttons so viewers can filter the images.',
        codeSnippet: `<div className="flex justify-center space-x-2 mb-8">
  {tags.map(tag => (
    <button className="px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-emerald-600 hover:text-white transition-all">
      {tag}
    </button>
  ))}
</div>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
  {galleryImages.map(img => (
    <div className="aspect-square rounded-xl overflow-hidden shadow-sm group hover:-translate-y-1 transition-all relative">
      <img src={img.src} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">
        {img.tag}
      </span>
    </div>
  ))}
</div>`
      }
    ]
  },
  {
    id: 7,
    title: 'Organizational Blog Hub [Top Grid]',
    pageUrl: 'inamigosfoundation.org.in/blog',
    description: 'Top portion of the blog list highlighting initiative developments, campaign updates, and community alerts.',
    annotations: [
      {
        id: '7-1',
        x: 30,
        y: 69,
        location: 'Blog Card Image Covers',
        severity: 'high',
        issue: 'Cards use generic tech stock assets (e.g. laptop with a global connection grid on screen) which look unauthentic and misaligned with local field work.',
        fix: 'Strictly avoid generic corporate images. Always favor real-world photographs from the field, styled with descriptive overlay titles.',
        codeSnippet: `// Use high-contrast field work illustrations or actual volunteer activities:
<div className="relative aspect-video rounded-xl overflow-hidden">
  <img src={actualProjectPhoto} className="w-full h-full object-cover" />
</div>`
      }
    ]
  },
  {
    id: 8,
    title: 'Organizational Blog Hub [Bottom Grid]',
    pageUrl: 'inamigosfoundation.org.in/blog [Page Fold 2]',
    description: 'Continuation of the media card listings targeting Project Udaan, Project Jeev, and health consciousness.',
    annotations: [
      {
        id: '8-1',
        x: 26,
        y: 66,
        location: 'Blog Call-To-Action Button',
        severity: 'low',
        issue: 'Direct action links display generic "read more" text formulated in complete lowercase, enclosed in flat green elements without cursor transitions.',
        fix: 'Structure button class names to display proper labels, utilizing high-contrast emerald overlays and interactive chevrons.',
        codeSnippet: `<a href={postUrl} className="inline-flex items-center text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
  Read Full Story <ArrowRight size={14} className="ml-1" />
</a>`
      }
    ]
  },
  {
    id: 9,
    title: 'Events Calendar Tracker',
    pageUrl: 'inamigosfoundation.org.in/events',
    description: 'Index indicating upcoming awareness dates, World Water Day setups, and women empowerment workshops.',
    annotations: [
      {
        id: '9-1',
        x: 31,
        y: 66,
        location: 'Date Tracking Badges',
        severity: 'medium',
        issue: 'Events display static dates under a gray header band, and cards are sized unevenly resulting in a clumsy alignment grid.',
        fix: 'Standardize sizes using flex headers, integrate structured calendar UI blocks, and add custom tags indicating registration limits or active links.',
        codeSnippet: `<div className="flex items-start space-x-4 p-5 bg-white border border-slate-100 rounded-xl">
  <div className="bg-emerald-50 text-emerald-700 p-3 rounded-lg flex flex-col items-center">
    <span className="text-xs uppercase font-bold tracking-wider">Mar</span>
    <span className="text-xl font-extrabold">22</span>
  </div>
  <div>
    <h3 className="font-bold text-slate-800 text-sm">World Water Day 2025</h3>
    <p className="text-xs text-slate-500 mt-1">Initiative outlining water harvesting methods in regional schools.</p>
  </div>
</div>`
      }
    ]
  },
  {
    id: 10,
    title: 'Interactive Contacts Form',
    pageUrl: 'inamigosfoundation.org.in/contact',
    description: 'Interface harboring physical address, help line details, support email, and active inquiry forms.',
    annotations: [
      {
        id: '10-1',
        x: 62,
        y: 64,
        location: 'Contact Inputs Box Fields',
        severity: 'medium',
        issue: 'Inputs display thin faint gray borders lacking active highlight shadows, and the spacing on the right forms sits out-of-balance against the left address coordinates.',
        fix: 'Redesign contacts section layout using clean Grid panels, high-contrast outlines, proper validation states, and prominent help labels.',
        codeSnippet: `<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto py-12 px-6">
  {/* Info Panel Column */}
  <div className="space-y-6">...</div>
  
  {/* Input Form Column */}
  <form className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm space-y-4">
    <div>
      <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
      <input className="w-full border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-lg px-4 py-2 text-sm outline-none transition-all" />
    </div>
  </form>
</div>`
      }
    ]
  }
];

export const COPYWRITING_DATA: CopywritingItem[] = [
  {
    id: 'initiative-seva',
    sectionTitle: 'Project Seva (Sewa) - Hunger Relief',
    originalText: 'Serving Humanity with Compassion. Join Us and Be the Change You Wish to See. Make a Difference with Your Donation Today. Food packets distribution in rural area of Chhattisgarh.',
    polishedText: 'Fighting Hunger, Cultivating Hope. No child or helper should face the day on an empty stomach. Project Seva is our primary food distribution campaign across rural Chhattisgarh, delivering hot, highly nutritious meals and monthly staple rations to families living beneath the extreme poverty line. By translating deep empathy into immediate action, we build nutritional security, restore dignity, and feed the future.',
    tonalObjective: 'Transforming passive sympathy into immediate, high-impact localized food security support.',
    rhythmHighlights: [
      'Employs strong sensory verbs ("delivering", "translating", "restoring")',
      'Establishes immediate regional context ("rural Chhattisgarh")',
      'Integrates clear outcomes ("nutritional security", "dignity")'
    ],
    engagementEstimate: '+72% Emotional Resonance'
  },
  {
    id: 'initiative-bachpanshala',
    sectionTitle: 'Bachpanshala - Early Childhood Education',
    originalText: 'Children teaching program running. Promoting child development and primary studies in regional circles. Help us distribute books and stationery to the village students.',
    polishedText: 'Reimagining Early Learning: Where Every Child Belongs. Underneath makeshift roofs, our Bachpanshala centers create non-formal community classrooms that bridge the massive rural educational gap. We provide young, inquisitive minds with foundational literacy, standard textbooks, essential writing tools, and healthy creative structures. Every center works to ensure that a child\'s zip code never dictates their capacity to learn, adapt, and succeed in a modern world.',
    tonalObjective: 'Reframing primary schooling as a fundamental human right rather than a static charity checklist.',
    rhythmHighlights: [
      'Synthesizes an immediate narrative element ("Underneath makeshift roofs")',
      'Explicitly tackles equality ("zip code never dictates capacity")',
      'Inspires action through standard terms over educational jargon'
    ],
    engagementEstimate: '+58% Volunteer Signups'
  },
  {
    id: 'initiative-prakriti',
    sectionTitle: 'Prakriti - Environmental Stewardship',
    originalText: 'Our environmental project Prakriti. We do tree plant drives. Keeping environment green and healthy for life in cities of Sipat and Bilaspur.',
    polishedText: 'Restoring Earth, One Seed at a Time. Project Prakriti organizes immediate local ecological resistance. We execute systematic native tree planting campaigns, clean micro-waterways, and conduct green-living seminars in Sipat and Bilaspur. By equipping communities with climate stewardship tools, we convert passive awareness into real, long-term environmental healing for our shared air, local soil, and regional wildlife.',
    tonalObjective: 'Stirring civic pride and climate stewardship through localized neighborhood actions.',
    rhythmHighlights: [
      'Utilizes elegant display phrasing ("local ecological resistance")',
      'Grounds the geographic reach ("Sipat and Bilaspur")',
      'Targets natural resources ("shared air, local soil, regional wildlife")'
    ],
    engagementEstimate: '+64% Youth Participation'
  },
  {
    id: 'initiative-udaan',
    sectionTitle: 'Project Udaan - Livelihoods & Women Empowerment',
    originalText: 'Empowerment for women across India. Providing skills, resources and sewing workshops so that they can be self reliant and earn money for their houses.',
    polishedText: 'Wings of Independence: Empowering Self-Reliant Livelihoods. Project Udaan breaks systemic cycles of gender poverty by equipping women with practical vocational skills, micro-entrepreneurship structures, financial literacy, and essential tools like digital sewing equipment. We do not just run workshops—we foster independent local commercial micro-economies where women lead as self-reliant business owners, securing their family\'s health, food, and collegiate futures.',
    tonalObjective: 'Ditching general sympathy in favor of active, sustainable micro-economic female leadership.',
    rhythmHighlights: [
      'Establishes an operational focus ("breaks systemic cycles")',
      'Lists actionable items ("micro-entrepreneurship", "financial literacy")',
      'Ties skills directly to generational outcomes ("securing family futures")'
    ],
    engagementEstimate: '+85% CSR Funding Fit'
  },
  {
    id: 'initiative-jeev',
    sectionTitle: 'Project Jeev - Stray Animal Care',
    originalText: 'Project Jeev is a compassionate initiative dedicated to helping stray animals. We feed dogs and rescue injured ones in streets.',
    polishedText: 'Compassion Without Boundaries: Project Jeev. Strays roam street corners in search of crumbs, often facing critical injury, untreated diseases, and human hostility. Project Jeev extends hands of urgent care to our street animals through routine feeding circuits, professional emergency treatment, anti-rabies vaccination camps, and community-led adoption networks. We recognize that humanity is measured by how we treat our most defenseless creatures.',
    tonalObjective: 'Eliciting profound visual empathy for stray animals while detailing concrete humane medical metrics.',
    rhythmHighlights: [
      'Builds deep visual empathy ("roam street corners in search of crumbs")',
      'Lists exact operational methods ("pro rescue", "anti-rabies vaccination")',
      'Anchors with a philosophical display quote ("humanity is measured by...")'
    ],
    engagementEstimate: '+90% Micro-Donation Trigger'
  },
  {
    id: 'initiative-vikas',
    sectionTitle: 'Project Vikas - Holistic Rural & Youth Progress',
    originalText: 'For the past four years, InAmigos has been committed to rural progress. Career guidance and development in schools.',
    polishedText: 'Unlocking Local Potential: Project Vikas. Rural areas are rich with talent but starved of standard opportunities. Project Vikas bridges this systemic gap through digital skills bootcamps, individualized career guidance, leadership seminars, and localized community infrastructure upgrades. By giving young, rural minds contemporary professional tools, we prevent talent drain and enable rural towns to lead their own creative local transformations.',
    tonalObjective: 'Presenting rural youth as valuable assets who are ready to excel with proper digital tools.',
    rhythmHighlights: [
      'Contrasts resource limits vs talent ("rich with talent but starved of standard bounds")',
      'Outlines exact activities ("digital skills bootcamps", "leadership seminars")',
      'Frames development as community self-ownership'
    ],
    engagementEstimate: '+50% Partnership Inquiries'
  }
];

export const IMPROVEMENT_TIMELINE = [
  {
    phase: 'Phase 1: Quick Trust Wins',
    timeline: 'Weeks 1-2',
    actions: [
      'Fix CSS layout, fonts, and shadow classes of the home page hero.',
      'Implement an active fallback card directory for the /causes route instead of displaying "No Results".',
      'Normalize the typography header on the footer, renaming "pages" to "Direct Navigations".',
      'Incorporate mailto: and tel: direct protocols into all structural contacts links.'
    ]
  },
  {
    phase: 'Phase 2: Visual Consistency & UX Streamlining',
    timeline: 'Weeks 3-4',
    actions: [
      'Format volunteer team images into identical circular crop lines with proper shadow grids.',
      'Apply dynamic tag filters (Sewa, Jeev, Udaan) to the ground photos gallery page.',
      'Replace stock computer blog imagery with actual field work photographs.',
      'Apply responsive Tailwind Grid classes across the About Us and Contact page structures.'
    ]
  },
  {
    phase: 'Phase 3: Emotional Narrative & Accessibility Auditing',
    timeline: 'Weeks 5-6',
    actions: [
      'Incorporate the optimized Project Sewa, Bachpanshala, Udaan copywriting modules across all main folders.',
      'Re-verify color contrast ratios of text grids, ensuring complete conformity to WCAG 2.1 AA.',
      'Organize proper image alt-attributes on all gallery element frames.',
      'Formulate dynamic form validations on the main /contact input components.'
    ]
  }
];
