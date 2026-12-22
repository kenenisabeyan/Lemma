import lemmaImg from '../assets/lemma.JPG';
import lemmaTwoImg from '../assets/lemma-two.jpg';
import lemmaThreeImg from '../assets/lemma-three.jpg';
import lemmaFourImg from '../assets/lemma-four.jpg';
import { resolveMediaUrl } from '../services/api';
import { LABS_PAGE_SCHEMA } from './pageContentLabsSchema';

const ASSET_MAP = {
  'asset:lemma': lemmaImg,
  'asset:lemma-two': lemmaTwoImg,
  'asset:lemma-three': lemmaThreeImg,
  'asset:lemma-four': lemmaFourImg
};

/**
 * Resolves either a built-in bundled photo identifier (`asset:lemma*`),
 * a CMS upload path (`/uploads/...`), or an external URL.
 */
export const resolveSectionMedia = (value, fallback) => {
  if (!value) return fallback;
  if (ASSET_MAP[value]) return ASSET_MAP[value];
  return resolveMediaUrl(value);
};

export const PAGE_CMS_CONFIG = [
  {
    pageKey: 'global',
    num: '00',
    title: 'Header, Marquee & Footer',
    route: '/',
    summary: 'Site-wide navigation bar brand & menu links, scrolling CAD/FEA marquee ticker, footer profile & copyright signature.',
    sections: [
      {
        sectionKey: 'headerNav',
        title: 'Top Header, Avatar & Menu Links',
        description: 'Top-left brand name/subtitle, avatar photo, slide-over drawer status badge, CTA button, and drawer links.',
        fields: [
          { name: 'brandName', label: 'Navbar Brand Name', type: 'text' },
          { name: 'brandSubtitle', label: 'Navbar Gold Subtitle', type: 'text' },
          { name: 'avatarImage', label: 'Header Brand Photo (URL or asset:lemma)', type: 'image' },
          { name: 'faviconImage', label: 'Browser Tab Favicon Icon (Optional Override)', type: 'image' },
          { name: 'brandPath', label: 'Brand Logo Link (/...)', type: 'text' },
          { name: 'statusBadge', label: 'Drawer Availability Pill', type: 'text' },
          { name: 'drawerCtaLabel', label: 'Drawer Primary Button', type: 'text' },
          { name: 'drawerCtaPath', label: 'Drawer Button Link / URL', type: 'text' },
          { name: 'campusTag', label: 'Drawer Footer Left Tag', type: 'text' },
          { name: 'timezoneTag', label: 'Drawer Footer Right Tag', type: 'text' },
          {
            name: 'navLinks',
            label: 'Navigation Menu Links',
            type: 'array',
            itemLabel: 'Menu Link',
            newItem: { num: '07', name: 'New Page', path: '/' },
            subfields: [
              { name: 'num', label: 'Index Number (01, 02...)', type: 'text' },
              { name: 'name', label: 'Link Label', type: 'text' },
              { name: 'path', label: 'Route Path (/...)', type: 'text' }
            ]
          }
        ],
        defaults: {
          brandName: 'Lemma',
          brandSubtitle: 'CIVIL ENG | ASTU',
          avatarImage: '',
          faviconImage: '',
          brandPath: '/',
          statusBadge: 'Available for 2026 Graduate Roles, Research & Projects',
          drawerCtaLabel: 'Connect with Us',
          drawerCtaPath: '/contact#contact-form',
          campusTag: 'ASTU Campus, Adama',
          timezoneTag: 'EAT / UTC+3',
          navLinks: [
            { num: '01', name: 'Home', path: '/' },
            { num: '02', name: 'About & Brotherhood', path: '/about' },
            { num: '03', name: 'Projects', path: '/projects' },
            { num: '04', name: 'Services', path: '/services' },
            { num: '05', name: 'Experience', path: '/experience' },
            { num: '06', name: 'News & Insights', path: '/insights' },
            { num: '07', name: 'Resources & Labs', path: '/resources' },
            { num: '08', name: 'Contact', path: '/contact#contact-form' }
          ]
        }
      },
      {
        sectionKey: 'marquee',
        title: 'Scrolling Software & Standards Marquee',
        description: 'Live badge & looping engineering items shown across the scrolling ribbon on every page.',
        fields: [
          { name: 'stampLabel', label: 'Left Telemetry Stamp', type: 'text' },
          {
            name: 'items',
            label: 'Marquee Ribbon Items',
            type: 'array',
            itemLabel: 'Ticker Item',
            newItem: { category: 'STANDARD', title: 'New Engineering Software or Code' },
            subfields: [
              { name: 'category', label: 'Category Pill', type: 'text' },
              { name: 'title', label: 'Ticker Title', type: 'text' }
            ]
          }
        ],
        defaults: {
          stampLabel: 'ASTU CAD / FEA',
          items: [
            { category: 'ASTU CORE', title: 'ASTU SoCEA Brotherhood · Class of 2026' },
            { category: 'FEA / ETABS', title: 'ETABS 3D Seismic Dynamic Analysis' },
            { category: 'EBCS CODE', title: 'EBCS EN 1992 Reinforced Concrete Design' },
            { category: 'SEISMIC', title: 'EBCS EN 1998 Ductility Class High (DCH)' },
            { category: 'CIVIL 3D', title: 'AutoCAD Civil 3D Road Corridors & Profiles' },
            { category: 'ERA 2024', title: 'ERA Geometric & Pavement Design Manuals' },
            { category: 'SITE QC', title: 'OCC Practical Site Supervision & Inspection' },
            { category: 'SURVEYING', title: 'Digital Total Station Coordinate Topography' },
            { category: 'MATERIALS', title: 'Concrete Slump & 28-Day Cube Crushing QC' },
            { category: 'REBAR', title: 'Bar Bending Schedules (BBS) & Detailing' },
            { category: 'GEOTECH', title: 'Field Density Sand Cone Testing (FDT)' },
            { category: 'SOIL MECH', title: 'Expansive Black Cotton Soil Chemical Stabilization' },
            { category: 'BRIDGES', title: 'SAP2000 Prestressed Girder Modeling' },
            { category: 'DEFENSE', title: 'ASTU Capstone Defense · EBCS Verified' }
          ]
        }
      },
      {
        sectionKey: 'footer',
        title: 'Site Footer, Nav Links & Socials',
        description: 'Footer photo, introduction, quick action labels, navigation menu, socials & attribution.',
        fields: [
          { name: 'name', label: 'Footer Display Name', type: 'text' },
          { name: 'cohortTag', label: 'Gold Cohort Tag', type: 'text' },
          { name: 'avatarImage', label: 'Footer Avatar Photo', type: 'image' },
          { name: 'bio', label: 'Footer Bio Statement', type: 'textarea' },
          { name: 'ctaLabel', label: 'Primary Button Label', type: 'text' },
          { name: 'ctaPath', label: 'Primary Button Link / URL', type: 'text' },
          { name: 'copyButtonLabel', label: 'Copy Email Button Text', type: 'text' },
          { name: 'copyEmail', label: 'Email Address (Copy & Display)', type: 'text' },
          { name: 'emailHref', label: 'Email Social Link (mailto: address)', type: 'text' },
          { name: 'location', label: 'City / Country Label', type: 'text' },
          { name: 'linkedinUrl', label: 'LinkedIn URL', type: 'text' },
          { name: 'telegramUrl', label: 'Telegram URL', type: 'text' },
          { name: 'phoneHref', label: 'Telephone Number (+251...)', type: 'text' },
          { name: 'copyrightPrefix', label: 'Copyright Credit Prefix', type: 'text' },
          { name: 'bottomTag', label: 'Bottom Right Gold Stamp', type: 'text' },
          { name: 'backToTopLabel', label: 'Back to Top Text', type: 'text' },
          {
            name: 'navLinks',
            label: 'Footer Quick Links',
            type: 'array',
            itemLabel: 'Footer Link',
            newItem: { name: 'Link Label', path: '/' },
            subfields: [
              { name: 'name', label: 'Link Name', type: 'text' },
              { name: 'path', label: 'Route Path', type: 'text' }
            ]
          }
        ],
        defaults: {
          name: 'Lemma Amensisa',
          cohortTag: 'Class of 2026',
          avatarImage: 'asset:lemma',
          bio: 'Civil Engineering Student at ASTU SoCEA · Open for graduate engineering roles, B.Sc. capstone collaborations, and structural consultations.',
          ctaLabel: 'Say Hello',
          ctaPath: '/contact#contact-form',
          copyButtonLabel: 'Copy Email',
          copyEmail: 'lemmayezedlij21@gmail.com',
          emailHref: 'lemmayezedlij21@gmail.com',
          location: 'Adama, Ethiopia',
          linkedinUrl: 'https://linkedin.com',
          telegramUrl: 'https://t.me/lemmaamensisa',
          phoneHref: '+251934830919',
          copyrightPrefix: 'Designed & Engineered by',
          bottomTag: '✦ ASTU SoCEA Civil Engineering',
          backToTopLabel: 'Back to Top',
          navLinks: [
            { name: 'Home', path: '/' },
            { name: 'About & Brotherhood', path: '/about' },
            { name: 'Projects', path: '/projects' },
            { name: 'Services', path: '/services' },
            { name: 'Experience', path: '/experience' },
            { name: 'Insights', path: '/insights' },
            { name: 'Resources', path: '/resources' },
            { name: 'Testimonials', path: '/testimonials' },
            { name: 'FAQ', path: '/faq' },
            { name: 'Contact', path: '/contact#contact-form' }
          ]
        }
      }
    ]
  },
  {
    pageKey: 'home',
    num: '01',
    title: 'Home',
    route: '/',
    summary: 'Main landing page: 3D hero headline, hero showcase cards, 4 core disciplines, brotherhood bar, featured projects, news & closing CTA.',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Hero Banner & Credentials',
        description: 'Top hero eyebrow, headline, biography, rotating discipline focus, CTA labels & KPI captions.',
        fields: [
          { name: 'eyebrow', label: 'Top Eyebrow Badge', type: 'text' },
          { name: 'cohortBadge', label: 'Cohort Strip Tag', type: 'text' },
          { name: 'cohortSubBadge', label: 'Cohort Secondary Tag', type: 'text' },
          { name: 'headlineLine1', label: 'Headline Line 1', type: 'text' },
          { name: 'headlineLine2', label: 'Headline Line 2 (Gold)', type: 'text' },
          { name: 'bioText', label: 'Hero Introduction Paragraph', type: 'textarea' },
          { name: 'activeFocusLabel', label: 'Rotating Focus Prefix', type: 'text' },
          { name: 'rotatingList', label: 'Rotating Focus Topics (one per line)', type: 'textarea' },
          { name: 'primaryCta', label: 'Primary Button Label', type: 'text' },
          { name: 'primaryCtaPath', label: 'Primary Button Link / URL', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary Button Label', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Caption', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Caption', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Caption', type: 'text' },
          { name: 'showcaseAvatar', label: 'Right Card Avatar Photo', type: 'image' },
          { name: 'showcaseName', label: 'Right Card Name (optional)', type: 'text' },
          { name: 'showcaseSub', label: 'Right Card Header Subtitle', type: 'text' },
          { name: 'ebcsBadge', label: 'Right Card Verified Pill', type: 'text' },
          { name: 'viewStudyLabel', label: 'Right Card Hover Pill', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU SoCEA Civil Engineering · Class of 2026',
          cohortBadge: 'ASTU SoCEA · Class of 2026 Brotherhood',
          cohortSubBadge: '· 5th-Year Capstone',
          headlineLine1: 'Engineering Ethiopia.',
          headlineLine2: 'ASTU Civil 5th Year.',
          bioText: 'Final-year Civil Engineering team at Adama Science and Technology University (ASTU). Graduating together as brothers, we combine ETABS and Civil 3D design with practical site construction, concrete quality control, and field surveying across Ethiopia.',
          activeFocusLabel: 'Active Focus:',
          rotatingList: 'Reinforced Concrete & Multi-Story Frames (EBCS EN 1992)\nHighway Geometric Design & Drainage (AutoCAD Civil 3D)\nGeotechnical Soil & Expansive Clay Foundations\nPractical Site Supervision & Concrete QC (OCC)',
          primaryCta: 'EXPLORE PROJECTS',
          primaryCtaPath: '/projects',
          secondaryCta: 'WATCH SHOWREEL',
          kpi1Label: 'Academic Level',
          kpi2Label: 'Capstone Works',
          kpi3Value: '100%',
          kpi3Label: 'Defense Ready',
          showcaseAvatar: 'asset:lemma',
          showcaseName: '',
          showcaseSub: 'ASTU Civil Engineering · Class of 2026',
          ebcsBadge: 'EBCS VERIFIED',
          viewStudyLabel: 'View Case Study'
        }
      },
      {
        sectionKey: 'heroShowcase',
        title: 'Right-Column Hero Showcase Cards',
        description: 'The 3 interactive switchable capstone project previews shown in the Home Hero right column.',
        fields: [
          {
            name: 'items',
            label: 'Hero Showcase Projects',
            type: 'array',
            itemLabel: 'Showcase Card',
            newItem: {
              id: 'new',
              title: 'New Capstone Project',
              category: 'Structural & Buildings',
              metric: 'EBCS Verified',
              tag: 'ETABS FEA',
              location: 'Adama, Ethiopia',
              slug: 'astu-central-multipurpose-complex',
              imageUrl: 'https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&q=80'
            },
            subfields: [
              { name: 'title', label: 'Project Title', type: 'text' },
              { name: 'category', label: 'Category', type: 'text' },
              { name: 'metric', label: 'Key Metric', type: 'text' },
              { name: 'tag', label: 'Code / Software Tag', type: 'text' },
              { name: 'location', label: 'Location', type: 'text' },
              { name: 'slug', label: 'Linked Case Study Slug', type: 'text' },
              { name: 'imageUrl', label: 'Showcase Photo', type: 'image' }
            ]
          }
        ],
        defaults: {
          items: [
            {
              id: '1',
              title: 'ASTU Central Multipurpose Complex',
              category: 'Structural & Buildings',
              metric: '5-Story Dual RC Core',
              tag: 'EBCS EN 1992 · ETABS FEA',
              imageUrl: 'https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&q=80',
              slug: 'astu-central-multipurpose-complex',
              location: 'ASTU Campus, Adama'
            },
            {
              id: '2',
              title: 'Awash River Highway Link Bridge',
              category: 'Highway & Transportation',
              metric: '180m Prestressed Box Girder',
              tag: 'ERA Manuals · SAP2000',
              imageUrl: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80',
              slug: 'awash-river-highway-link-bridge',
              location: 'Awash Transit Corridor'
            },
            {
              id: '3',
              title: 'Adama Smart Commercial Plaza',
              category: 'Geotechnical & Foundation',
              metric: 'Mat Foundation on Expansive Clay',
              tag: 'EBCS 7 · Lime Stabilization',
              imageUrl: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&q=80',
              slug: 'adama-smart-commercial-plaza',
              location: 'Downtown Adama'
            }
          ]
        }
      },
      {
        sectionKey: 'disciplines',
        title: 'Core Disciplines & 4 Cards',
        description: 'Section heading plus all 4 engineering specialization cards displayed below the marquee.',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Highlight (Gold)', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          {
            name: 'items',
            label: 'Discipline Cards',
            type: 'array',
            itemLabel: 'Discipline',
            newItem: { tag: 'EBCS CODE', title: 'New Discipline', desc: 'Technical scope summary.', spec1: 'Key analysis tool', spec2: 'Verification check' },
            subfields: [
              { name: 'tag', label: 'Code Badge', type: 'text' },
              { name: 'title', label: 'Card Title', type: 'text' },
              { name: 'desc', label: 'Description', type: 'textarea' },
              { name: 'spec1', label: 'Specification 1', type: 'text' },
              { name: 'spec2', label: 'Specification 2', type: 'text' }
            ]
          }
        ],
        defaults: {
          eyebrow: 'Core Disciplines & Academic Synergy',
          titlePrefix: 'Design Rigor.',
          titleAccent: 'Site Execution.',
          subtitle: 'At ASTU, we bridge finite element theoretical modeling with real construction practice — turning complex codes into durable, buildable physical assets.',
          items: [
            {
              tag: 'EBCS EN 1992',
              title: 'Multi-Story RC Structural Design',
              desc: 'Dual-core shear walls, moment frames, and high-ductility seismic detailing compliant with EBCS EN 1992 and Eurocode 2.',
              spec1: '3D ETABS dynamic response spectrum',
              spec2: 'Ductility Class High (DCH) joint pass'
            },
            {
              tag: 'ERA 2024 Standards',
              title: 'Highway Alignment & Geometric Corridors',
              desc: 'Route layout, horizontal/vertical curvature design, and mass-haul cut-and-fill optimization adhering strictly to ERA manuals.',
              spec1: 'Civil 3D corridor & profile geometry',
              spec2: 'Hydraulic culvert sizing & earthwork balance'
            },
            {
              tag: 'EBCS 7 / ASTM',
              title: 'Geotechnical & Soil Stabilization',
              desc: 'Borehole log evaluation, direct shear parameters, and foundation mitigation on Rift Valley expansive black cotton soils.',
              spec1: 'Deep caisson socketing in volcanic bedrock',
              spec2: 'Chemical lime stabilization & swelling control'
            },
            {
              tag: 'OCC Site Practice',
              title: 'Field Supervision & Concrete Quality Control',
              desc: 'Practical site engineering during OCC internships: Total Station topography, slump tests, cube compressive testing, and BBS scheduling.',
              spec1: 'Rebar placement verification & BBS audits',
              spec2: 'Field Density Testing (FDT) compaction'
            }
          ]
        }
      },
      {
        sectionKey: 'brotherhoodBar',
        title: 'Brotherhood Spotlight Bar & 6 Profiles',
        description: 'Interactive cohort spotlight strip copy plus all 6 selectable cohort members on Home.',
        fields: [
          { name: 'barLabel', label: 'Cohort Strip Heading', type: 'text' },
          { name: 'linkLabel', label: 'Link Button Text', type: 'text' },
          { name: 'linkPath', label: 'Link Route / URL', type: 'text' },
          {
            name: 'members',
            label: 'Spotlight Members',
            type: 'array',
            itemLabel: 'Cohort Member',
            newItem: {
              name: 'ASTU Brother Engineer',
              role: 'Structural Specialist',
              sub: 'ASTU SoCEA · Class of 2026',
              badge: 'Cohort Specialist',
              img: 'asset:lemma-two'
            },
            subfields: [
              { name: 'name', label: 'Member / Track Name', type: 'text' },
              { name: 'role', label: 'Role / Focus', type: 'text' },
              { name: 'sub', label: 'Standards / Affiliation', type: 'text' },
              { name: 'badge', label: 'Top Badge', type: 'text' },
              { name: 'img', label: 'Avatar / Photo', type: 'image' }
            ]
          }
        ],
        defaults: {
          barLabel: 'ASTU SoCEA Civil Engineering Brotherhood · Class of 2026',
          linkLabel: 'Full Cohort',
          linkPath: '/about',
          members: [
            {
              name: 'Lemma Amensisa',
              role: 'Senior Capstone Lead & Structural Dynamics',
              sub: 'Adama Science & Technology University · SoCEA',
              img: 'asset:lemma',
              badge: 'Team Lead · Class of 2026'
            },
            {
              name: 'Structural Modeling Cohort',
              role: 'ETABS 3D Seismic & Beam-Column Joint Detailing',
              sub: 'EBCS EN 1998 Seismic Ductility · Eurocode 2',
              img: 'asset:lemma-two',
              badge: 'FEA Specialist'
            },
            {
              name: 'Highway Infrastructure Specialist',
              role: 'Civil 3D Geometric Corridor & Mass-Haul',
              sub: 'ERA 2024 Road Standards · Earthwork Balance',
              img: 'asset:lemma-three',
              badge: 'ERA Certified'
            },
            {
              name: 'Geotechnical & Foundation Engineer',
              role: 'Expansive Clay Soil Stabilization & Caisson Piles',
              sub: 'EBCS EN 1997 Geotechnical · Lime Mitigation',
              img: 'asset:lemma-four',
              badge: 'Soil & Bedrock Lead'
            },
            {
              name: 'Site QC & Field Supervision Officer',
              role: 'Total Station Surveying & Concrete Slump/Cube QC',
              sub: 'OCC Site Internship · Bar Bending Schedules (BBS)',
              img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80',
              badge: 'Site QC Trainee'
            },
            {
              name: 'Hydraulic & Water Resources Engineer',
              role: 'Corridor Drainage, Culverts & Watershed Runoff',
              sub: 'Hydraulic Modeling · Flood Risk Mitigation',
              img: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&q=80',
              badge: 'Drainage Lead'
            }
          ]
        }
      },
      {
        sectionKey: 'featuredProjects',
        title: 'Selected Milestone Projects Header',
        description: 'Heading, description, card link labels & View All button for featured works.',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Highlight (Gold)', type: 'text' },
          { name: 'subtitle', label: 'Subtitle Paragraph', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Button Label', type: 'text' },
          { name: 'viewAllPath', label: 'View All Link / Route', type: 'text' },
          { name: 'cardBadgeLabel', label: 'Card Image Pill Label', type: 'text' },
          { name: 'cardActionLabel', label: 'Card Bottom Action Text', type: 'text' }
        ],
        defaults: {
          eyebrow: 'Featured B.Sc. Capstone Works',
          titlePrefix: 'Selected Milestone',
          titleAccent: 'Projects.',
          subtitle: 'Engineering multi-story RC frames, prestressed bridges, and expansive clay mat footings designed to Ethiopian Building Code Standards (EBCS) & ERA Manuals.',
          viewAllLabel: 'View All 25+ Works',
          viewAllPath: '/projects',
          cardBadgeLabel: 'View Study',
          cardActionLabel: 'Case Study ↗'
        }
      },
      {
        sectionKey: 'latestNews',
        title: 'News, Blogs & Insights Feed Header',
        description: 'Heading and CTA above the latest News & Blogs cards on Home (fed live from News, Blogs & Insights CMS).',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Gold Word', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Link Label', type: 'text' },
          { name: 'viewAllPath', label: 'View All Route / URL', type: 'text' },
          { name: 'readPostLabel', label: 'Card Action Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU News, Blogs & Technical Dispatches',
          titlePrefix: 'Latest Field',
          titleAccent: 'News & Blogs.',
          subtitle: 'Recent ASTU capstone defense updates, OCC field supervision blogs, and EBCS technical notes authored by Lemma Amensisa & Brothers.',
          viewAllLabel: 'All News & Blogs',
          viewAllPath: '/insights',
          readPostLabel: 'Read Post ↗'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'Closing Collaboration Banner',
        description: 'Bottom consultation & graduate recruitment callout on Home.',
        fields: [
          { name: 'badge', label: 'Status Badge', type: 'text' },
          { name: 'headline', label: 'Banner Headline', type: 'text' },
          { name: 'description', label: 'Banner Description', type: 'textarea' },
          { name: 'phoneLabel', label: 'Phone Button Text', type: 'text' },
          { name: 'phoneHref', label: 'Phone Dial Number (+251...)', type: 'text' },
          { name: 'inquiryLabel', label: 'Inquiry Button Text', type: 'text' },
          { name: 'inquiryPath', label: 'Inquiry Link / URL', type: 'text' }
        ],
        defaults: {
          badge: 'Direct Consultation & Graduate Recruitment',
          headline: 'Have an Infrastructure Project or Graduate Role in Mind?',
          description: 'Connect directly with Lemma Amensisa & ASTU SoCEA Civil Engineering Team. Available for graduate structural roles, B.Sc. capstone collaborations, and site supervision across Ethiopia.',
          phoneLabel: 'Call +251 934 830 919',
          phoneHref: '+251934830919',
          inquiryLabel: 'Send Inquiry',
          inquiryPath: '/contact#contact-form'
        }
      }
    ]
  },
  {
    pageKey: 'about',
    num: '02',
    title: 'About & Brotherhood',
    route: '/about',
    summary: 'Profile bio, OCC field competencies, FEA software stack, all 6 ASTU brotherhood cohort cards & recruitment banner.',
    sections: [
      {
        sectionKey: 'hero',
        title: 'About Hero & Portrait Card',
        description: 'Top biography badge, headline, academic summary, buttons, KPIs & Lemma portrait caption.',
        fields: [
          { name: 'badge', label: 'Top Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent', label: 'Headline Accent (Gold)', type: 'text' },
          { name: 'headlineEnd', label: 'Headline Ending', type: 'text' },
          { name: 'cardTitle', label: 'Bio Card Label', type: 'text' },
          { name: 'cardTag', label: 'Bio Card Tag', type: 'text' },
          { name: 'bio', label: 'Biography Paragraph', type: 'textarea' },
          { name: 'bullet1Title', label: 'Highlight 1 Prefix', type: 'text' },
          { name: 'bullet1Text', label: 'Highlight 1 Details', type: 'text' },
          { name: 'bullet2Title', label: 'Highlight 2 Prefix', type: 'text' },
          { name: 'bullet2Text', label: 'Highlight 2 Details', type: 'text' },
          { name: 'primaryCta', label: 'Primary Button Label', type: 'text' },
          { name: 'primaryCtaPath', label: 'Primary Button Link / URL', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary Button Label', type: 'text' },
          { name: 'secondaryCtaPath', label: 'Secondary Button Link / URL', type: 'text' },
          { name: 'kpi1Value', label: 'KPI 1 Value', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Label', type: 'text' },
          { name: 'kpi2Value', label: 'KPI 2 Value', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Label', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Label', type: 'text' },
          { name: 'portraitName', label: 'Portrait Name', type: 'text' },
          { name: 'portraitRole', label: 'Portrait Subtitle', type: 'text' },
          { name: 'portraitBadge', label: 'Portrait Role Tag', type: 'text' },
          { name: 'portraitImage', label: 'Portrait Image URL or Asset', type: 'image' }
        ],
        defaults: {
          badge: 'ASTU SoCEA Civil Engineering · Class of 2026 Lead',
          headlineStart: 'Engineering Ethiopia with Rigor,',
          headlineAccent: 'ASTU Brotherhood,',
          headlineEnd: '& Practical Construction.',
          cardTitle: 'Candidate: B.Sc. Civil Engineering (2026)',
          cardTag: '5th-Year Senior',
          bio: 'Final-year student civil engineer at Adama Science and Technology University (ASTU). Specializing in ETABS 3D seismic modeling, highway corridor alignments, and site quality supervision during OCC internships across Ethiopia.',
          bullet1Title: 'Modeling:',
          bullet1Text: 'ETABS, Civil 3D, SAP',
          bullet2Title: 'Site QC:',
          bullet2Text: 'Slump, BBS & Compaction',
          primaryCta: 'Explore Capstone Projects',
          primaryCtaPath: '/projects',
          secondaryCta: 'Contact Our Team',
          secondaryCtaPath: '/contact#contact-form',
          kpi1Value: '5th',
          kpi1Label: 'Academic Year',
          kpi2Value: '25+',
          kpi2Label: 'Capstone Works',
          kpi3Value: 'ASTU',
          kpi3Label: 'SoCEA Campus',
          portraitName: 'Lemma Amensisa',
          portraitRole: '5th Year Civil Engineering Student · ASTU SoCEA',
          portraitBadge: 'Lead Student Structural Engineer',
          portraitImage: 'asset:lemma'
        }
      },
      {
        sectionKey: 'siteCapabilities',
        title: 'OCC Field Practice & 4 Modules',
        description: 'Field Execution section header and the 4 practical construction competencies.',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Title Start', type: 'text' },
          { name: 'titleAccent', label: 'Title Highlight', type: 'text' },
          { name: 'subtitle', label: 'Subtitle Text', type: 'textarea' },
          { name: 'listHeading', label: 'Modules Heading', type: 'text' },
          { name: 'verifiedTag', label: 'Bottom Card Check Tag', type: 'text' },
          {
            name: 'items',
            label: 'Site Capability Cards',
            type: 'array',
            itemLabel: 'Capability',
            newItem: { tag: 'Site QC', title: 'New Field Skill', desc: 'Field execution detail.' },
            subfields: [
              { name: 'tag', label: 'Tag', type: 'text' },
              { name: 'title', label: 'Title', type: 'text' },
              { name: 'desc', label: 'Description', type: 'textarea' }
            ]
          }
        ],
        defaults: {
          eyebrow: 'Theory Meets Practical Construction',
          titlePrefix: 'Field Execution',
          titleAccent: '& Computational Rigor.',
          subtitle: 'Bridging academic FEA calculations with real jobsite supervision during university-industry internships at Oromia Construction Corporation (OCC).',
          listHeading: 'On-Site Practical Construction Competencies (OCC Internship)',
          verifiedTag: '✓ Verified on OCC Sites',
          items: [
            { tag: 'Materials & Concrete QC', title: 'Slump Testing & 28-Day Cube Compaction', desc: 'Hands-on concrete batching inspection, slump cone workability testing, and compressive strength cube curing audits on active building jobsites.' },
            { tag: 'Reinforcement & Detailing', title: 'Bar Bending Schedules (BBS) & Site Inspections', desc: 'Rebar placement supervision, clear cover checks, anchorage lap splices, and shear stirrup spacing inspections adhering to EBCS EN 1992.' },
            { tag: 'Geotechnical Earthworks', title: 'Field Density & Compaction Control (FDT)', desc: 'Road embankment compaction testing, moisture-density verification, and expansive subgrade cut-and-replace auditing across highway lots.' },
            { tag: 'Geodetic Surveying', title: 'Total Station Topography & Building Grids', desc: 'High-precision Total Station layout traversing, structural column grid pegging, and finished level elevation verification.' }
          ]
        }
      },
      {
        sectionKey: 'feaStack',
        title: 'FEA Software Stack Grid',
        description: 'Editable CAD / FEA software competency cards displayed on the About page.',
        fields: [
          { name: 'heading', label: 'Column Heading', type: 'text' },
          {
            name: 'items',
            label: 'Software Tools',
            type: 'array',
            itemLabel: 'Software Tool',
            newItem: { name: 'ETABS', level: 'Expert', desc: '3D Structural Modeling & Seismic FEA' },
            subfields: [
              { name: 'name', label: 'Software Name', type: 'text' },
              { name: 'level', label: 'Proficiency Pill', type: 'text' },
              { name: 'desc', label: 'Description', type: 'textarea' }
            ]
          }
        ],
        defaults: {
          heading: 'FEA Numerical Modeling Stack',
          items: [
            { name: 'ETABS', level: 'Expert', desc: '3D multi-story building seismic & RC frame modeling (EBCS/Eurocode)' },
            { name: 'SAP2000', level: 'Expert', desc: 'Finite element structural calculation & bridge girder analysis' },
            { name: 'AutoCAD', level: 'Expert', desc: '2D architectural drafting & structural reinforcement detailing' },
            { name: 'AutoCAD Civil 3D', level: 'Advanced', desc: 'Highway alignment, profile grading & mass haul earthwork' },
            { name: 'SAFE', level: 'Expert', desc: 'Reinforced concrete flat slab & foundation mat analysis' },
            { name: 'REVIT Structure', level: 'Advanced', desc: 'BIM structural coordination & 3D rebar detailing' },
            { name: 'Prokon', level: 'Proficient', desc: 'Structural member sizing & automated rebar scheduling' },
            { name: 'MS Project / Excel', level: 'Expert', desc: 'Quantity surveying, BOQ estimation & project management' }
          ]
        }
      },
      {
        sectionKey: 'brotherhood',
        title: 'Brotherhood Cohort Profiles',
        description: 'Cohort heading and editable cards for Lemma & the ASTU 5th-year brotherhood engineers.',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Title Start', type: 'text' },
          { name: 'titleAccent', label: 'Title Accent', type: 'text' },
          { name: 'subtitle', label: 'Cohort Narrative', type: 'textarea' },
          {
            name: 'members',
            label: 'Brotherhood Cards',
            type: 'array',
            itemLabel: 'Member',
            newItem: {
              id: 'member-new',
              name: 'ASTU Brother Engineer',
              role: 'Structural & Civil Specialist',
              badge: 'ASTU SoCEA',
              stat: 'EBCS Verified',
              focus: 'Focus area and deliverables.',
              quote: 'Engineering excellence through collaboration.',
              standardsText: 'ETABS, AutoCAD, EBCS',
              image: 'asset:lemma-two'
            },
            subfields: [
              { name: 'name', label: 'Member Name / Team', type: 'text' },
              { name: 'role', label: 'Role / Specialty', type: 'text' },
              { name: 'badge', label: 'Top Badge', type: 'text' },
              { name: 'stat', label: 'Metric Tag', type: 'text' },
              { name: 'focus', label: 'Focus Description', type: 'textarea' },
              { name: 'quote', label: 'Short Quote', type: 'text' },
              { name: 'standardsText', label: 'Tools/Codes (comma separated)', type: 'text' },
              { name: 'image', label: 'Photo URL or Asset', type: 'image' }
            ]
          }
        ],
        defaults: {
          eyebrow: 'ASTU SoCEA Civil Engineering Brotherhood · Class of 2026',
          titlePrefix: 'United in Rigor.',
          titleAccent: 'Graduating as Brother Engineers.',
          subtitle: 'From 1st-year statics to 5th-year multi-story ETABS capstone defense, surveying camps in Adama, and field internships at OCC — meet the team that stands shoulder to shoulder with Lemma Amensisa.',
          members: [
            {
              id: 'lemma',
              name: 'Lemma Amensisa',
              role: 'Senior Capstone Lead & Structural Dynamics',
              badge: 'Lead Candidate',
              stat: 'B+G+10 Core FEA',
              focus: 'Specializes in high-ductility RC multi-story framing, non-linear response spectrum ETABS modeling, and Great Rift Valley Zone 4 seismic shear walls.',
              quote: 'Precision mechanics turn architectural ambition into enduring public resilience.',
              standardsText: 'ETABS, SAP2000, SAFE, EBCS EN 1998',
              image: 'asset:lemma'
            },
            {
              id: 'highway',
              name: 'Highway & Transport Cohort',
              role: 'Geometric Corridors & Pavement Engineering',
              badge: 'Civil 3D Division',
              stat: '45 km Route Alignment',
              focus: 'Adama-Awash corridor geometry, horizontal transition spirals, earthwork mass-haul balance, and flexible asphalt thickness design per ERA Manuals.',
              quote: 'Optimizing Ethiopian highway infrastructure through terrain intelligence.',
              standardsText: 'Civil 3D, ERA Manual 2024, AutoCAD',
              image: 'asset:lemma-two'
            },
            {
              id: 'geotech',
              name: 'Geotechnical & Materials Lab Team',
              role: 'Expansive Soil Stabilization & Foundations',
              badge: 'ASTU Lab Focus',
              stat: 'Black Cotton Soils',
              focus: 'Direct shear parameters, Atterberg limits consolidation, and 4% chemical lime stabilization for high-swelling Adama volcanic clay soils.',
              quote: 'Resilient buildings start with mastering the volcanic soils beneath Ethiopia.',
              standardsText: 'GeoStudio, ASTM D2487, EBCS 7',
              image: 'asset:lemma-three'
            },
            {
              id: 'siteqc',
              name: 'Site QC & Field Supervision Officer',
              role: 'Field Execution, Concrete Quality & Slump Control',
              badge: 'OCC Site Internship',
              stat: '100% Pour Sign-off',
              focus: 'Concrete slump testing, 28-day cylinder/cube crushing verification, BBS bar-bending rebar audits, and FDT compaction control during OCC internships.',
              quote: 'Strict site quality assurance builds lasting structural confidence.',
              standardsText: 'ACI 301, Slump QC, BBS Audit',
              image: 'asset:lemma-four'
            },
            {
              id: 'hydro',
              name: 'Hydraulic & Water Resources',
              role: 'Storm Drainage Networks & River Crossings',
              badge: 'Water Works Division',
              stat: '50-Yr Storm Return',
              focus: 'SCS runoff modeling, storm drainage culvert sizing, embankment riprap erosion protection, and hydraulic grade continuity for highway bridges.',
              quote: 'Water resilience protects critical national bridges from seasonal flash flooding.',
              standardsText: 'HEC-RAS, EPA SWMM, ERA Drainage',
              image: 'asset:lemma-two'
            },
            {
              id: 'survey',
              name: 'Field Surveying & Geodesy Team',
              role: 'Total Station Topography & Setting Out',
              badge: 'ASTU Surveying Camp',
              stat: 'mm-Level Tolerance',
              focus: 'High-precision Total Station layout traversing, structural column grid pegging, elevation contours, and as-built topographic mapping.',
              quote: 'True alignment begins before the first excavation shovel breaks ground.',
              standardsText: 'Total Station, GPS GNSS, Survey 2D/3D',
              image: 'asset:lemma-three'
            }
          ]
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'About Recruitment CTA Banner',
        description: 'Closing banner at the bottom of About & Brotherhood.',
        fields: [
          { name: 'badge', label: 'Availability Tag', type: 'text' },
          { name: 'headline', label: 'Banner Headline', type: 'text' },
          { name: 'description', label: 'Banner Copy', type: 'textarea' },
          { name: 'dossierLabel', label: 'Dossier Button Text', type: 'text' },
          { name: 'ctaLabel', label: 'Primary CTA Text', type: 'text' },
          { name: 'ctaPath', label: 'Primary CTA Link / URL', type: 'text' }
        ],
        defaults: {
          badge: 'Available for Graduate Engagements & Capstone Defense',
          headline: 'Have an Infrastructure Project or Graduate Role in Mind?',
          description: "Connect directly with Lemma Amensisa & ASTU SoCEA Civil Engineering Team. Let's discuss structural RC frames, ERA highway corridors, or expansive soil foundations.",
          dossierLabel: 'Candidate Dossier',
          ctaLabel: 'Connect With Us',
          ctaPath: '/contact#contact-form'
        }
      }
    ]
  },
  {
    pageKey: 'projects',
    num: '03',
    title: 'Projects',
    route: '/projects',
    summary: 'Portfolio hero copy, KPI pills, spotlight labels, CAD Inspector header & recruitment CTA.',
    relatedAdminPath: '/admin/projects',
    relatedAdminLabel: 'Open Full Projects Database (Add / Edit Projects)',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Projects Archive Hero & KPIs',
        description: 'Portfolio hero badge, headline, micro-bullets, KPIs, spotlight labels & search placeholder.',
        fields: [
          { name: 'badge', label: 'Top Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent', label: 'Headline Gold Word', type: 'text' },
          { name: 'headlineEnd', label: 'Headline Line 2', type: 'text' },
          { name: 'archiveBadge', label: 'Archive Card Header', type: 'text' },
          { name: 'archiveCount', label: 'Archive Pill Tag', type: 'text' },
          { name: 'description', label: 'Hero Paragraph', type: 'textarea' },
          { name: 'bullet1Title', label: 'Highlight 1 Bold Prefix', type: 'text' },
          { name: 'bullet1Text', label: 'Highlight 1 Text', type: 'text' },
          { name: 'bullet2Title', label: 'Highlight 2 Bold Prefix', type: 'text' },
          { name: 'bullet2Text', label: 'Highlight 2 Text', type: 'text' },
          { name: 'kpi1Value', label: 'KPI 1 Value', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Label', type: 'text' },
          { name: 'kpi2Value', label: 'KPI 2 Value', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Label', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Label', type: 'text' },
          { name: 'kpi4Value', label: 'KPI 4 Value', type: 'text' },
          { name: 'kpi4Label', label: 'KPI 4 Label', type: 'text' },
          { name: 'primaryCta', label: 'Primary Button Label', type: 'text' },
          { name: 'primaryCtaPath', label: 'Primary Button Link', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary Button Label', type: 'text' },
          { name: 'secondaryCtaPath', label: 'Secondary Button Link', type: 'text' },
          { name: 'spotlightTitle', label: 'Right Card Header', type: 'text' },
          { name: 'inspectBtnLabel', label: 'Inspect Study Button', type: 'text' },
          { name: 'searchPlaceholder', label: 'Search Input Placeholder', type: 'text' }
        ],
        defaults: {
          badge: 'ASTU 5th Year · Capstone & Civil Engineering Works',
          headlineStart: 'Engineering Reality.',
          headlineAccent: 'Built by',
          headlineEnd: 'ASTU Civil 5th Year.',
          archiveBadge: 'ASTU SoCEA Verified Capstone Archive',
          archiveCount: '25+ Projects',
          description: 'Curated portfolio of 25+ capstone designs, field surveys, and infrastructure projects by Lemma Amensisa & ASTU Civil Engineering Brothers. Precision mechanics compliant with EBCS EN and ERA manuals.',
          bullet1Title: 'RC Towers:',
          bullet1Text: 'B+G+10 ETABS',
          bullet2Title: 'Highways:',
          bullet2Text: 'Civil 3D & ERA',
          kpi1Value: '5th',
          kpi1Label: 'Academic Year',
          kpi2Value: '25+',
          kpi2Label: 'Capstones',
          kpi3Value: '100%',
          kpi3Label: 'Defense Ready',
          kpi4Value: 'ASTU',
          kpi4Label: 'SoCEA Brotherhood',
          primaryCta: 'FILTER 25+ CAPSTONES',
          primaryCtaPath: '#project-grid',
          secondaryCta: 'LAUNCH CAD INSPECTOR',
          secondaryCtaPath: '#cad-inspector',
          spotlightTitle: 'Landmark Spotlight',
          inspectBtnLabel: 'Inspect Case Study',
          searchPlaceholder: 'Search capstone, RC frame, highway, soil...'
        }
      },
      {
        sectionKey: 'cadInspector',
        title: 'Interactive Drawing Dossier Header',
        description: 'Heading & subtitle above the Interactive CAD Inspector section.',
        fields: [
          { name: 'badge', label: 'Section Pill Badge', type: 'text' },
          { name: 'titlePrefix', label: 'Title Prefix', type: 'text' },
          { name: 'titleAccent', label: 'Title Gold Accent', type: 'text' },
          { name: 'subtitle', label: 'Subtitle Text', type: 'textarea' }
        ],
        defaults: {
          badge: 'Multi-Layer CAD Telemetry Board',
          titlePrefix: 'Interactive Drawing',
          titleAccent: 'Dossier & FEA Inspector.',
          subtitle: 'Examine capstone project documentation layers: toggle between 3D non-linear stress wireframes, physical architectural finishes, and high-strength rebar / post-tensioning profiles.'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'Portfolio Closing CTA Banner',
        description: 'Recruitment & partnership CTA banner at bottom of Projects and Case Study pages.',
        fields: [
          { name: 'badge', label: 'Status Badge', type: 'text' },
          { name: 'headline', label: 'Banner Headline', type: 'text' },
          { name: 'description', label: 'Banner Copy', type: 'textarea' },
          { name: 'ctaLabel', label: 'Button Text', type: 'text' },
          { name: 'ctaPath', label: 'Button Link / URL', type: 'text' }
        ],
        defaults: {
          badge: 'Available for Graduate Recruitment & Capstone Collaborations',
          headline: 'Interested in Capstone Research or Engineering Recruitment?',
          description: 'Open for graduate engineering roles, infrastructure project partnerships, and technical discussions on Ethiopian Building Code Standards (EBCS) and ERA implementations with our ASTU 5th-year student cohort.',
          ctaLabel: 'Connect With Us',
          ctaPath: '/contact#contact-form'
        }
      }
    ]
  },
  {
    pageKey: 'services',
    num: '04',
    title: 'Services',
    route: '/services',
    summary: 'Services hero, KPIs, 4 practice pillars, capabilities header & closing consultation CTA.',
    relatedAdminPath: '/admin/services',
    relatedAdminLabel: 'Open Services CRUD Editor',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Services Hero & Practice Pillars',
        description: 'Headline, specialization card, micro-bullets, KPIs, CTAs & 4 selectable right-column pillars.',
        fields: [
          { name: 'headlineStart', label: 'Headline Line 1', type: 'text' },
          { name: 'headlineAccent', label: 'Headline Line 2 (Gold)', type: 'text' },
          { name: 'heroBgImage', label: 'Hero Background Photo', type: 'image' },
          { name: 'cardTitle', label: 'Card Tag', type: 'text' },
          { name: 'cardBadge', label: 'Card Pill', type: 'text' },
          { name: 'summary', label: 'Hero Narrative', type: 'textarea' },
          { name: 'bullet1Title', label: 'Bullet 1 Bold Prefix', type: 'text' },
          { name: 'bullet1Text', label: 'Bullet 1 Text', type: 'text' },
          { name: 'bullet2Title', label: 'Bullet 2 Bold Prefix', type: 'text' },
          { name: 'bullet2Text', label: 'Bullet 2 Text', type: 'text' },
          { name: 'primaryCta', label: 'Primary Button Label', type: 'text' },
          { name: 'primaryCtaPath', label: 'Primary Button Link / URL', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary Button Label', type: 'text' },
          { name: 'secondaryCtaPath', label: 'Secondary Button Link / URL', type: 'text' },
          { name: 'kpi1Value', label: 'KPI 1 Value', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Label', type: 'text' },
          { name: 'kpi2Value', label: 'KPI 2 Value', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Label', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Label', type: 'text' },
          { name: 'matrixTitle', label: 'Pillar Box Heading', type: 'text' },
          { name: 'matrixActionLabel', label: 'Pillar Box Action Hint', type: 'text' },
          { name: 'matrixCodesTag', label: 'Pillar Box Footer Standards', type: 'text' },
          { name: 'matrixLinkLabel', label: 'Pillar Box Footer Link', type: 'text' },
          { name: 'matrixLinkPath', label: 'Pillar Box Footer Target', type: 'text' },
          {
            name: 'pillars',
            label: 'Right Column Practice Pillars',
            type: 'array',
            itemLabel: 'Pillar',
            newItem: { title: 'New Pillar', short: 'Short technical summary.', metric: 'Standard Metric' },
            subfields: [
              { name: 'title', label: 'Title', type: 'text' },
              { name: 'short', label: 'Short Copy', type: 'text' },
              { name: 'metric', label: 'Metric Tag', type: 'text' }
            ]
          }
        ],
        defaults: {
          headlineStart: 'Comprehensive',
          headlineAccent: 'Civil & Structural Solutions.',
          heroBgImage: 'asset:lemma-four',
          cardTitle: 'ASTU SoCEA Specialization Suite',
          cardBadge: 'Class of 2026',
          summary: 'ASTU 5th-year civil engineering team delivering structural, highway, and geotechnical solutions compliant with EBCS and ERA standards.',
          bullet1Title: 'EBCS EN:',
          bullet1Text: 'RC & Seismic FEA',
          bullet2Title: 'ERA 2024:',
          bullet2Text: 'Geometry & Mass-Haul',
          primaryCta: 'CONNECT WITH US',
          primaryCtaPath: '/contact#contact-form',
          secondaryCta: 'EXPLORE 4 DISCIPLINES',
          secondaryCtaPath: '#service-modules',
          kpi1Value: '4',
          kpi1Label: 'Core Disciplines',
          kpi2Value: '5th',
          kpi2Label: 'Academic Year',
          kpi3Value: '100%',
          kpi3Label: 'Defense Readiness',
          matrixTitle: 'Practice Pillars Matrix',
          matrixActionLabel: 'Select Module',
          matrixCodesTag: 'EBCS EN 1992 · EBCS EN 1998 · ERA 2024',
          matrixLinkLabel: 'View Full Specifications',
          matrixLinkPath: '#service-modules',
          pillars: [
            { title: 'Structural RC & ETABS FEA', short: 'EBCS EN 1992/1998 3D dynamic simulations & framing', metric: 'B+G+10 Capstone' },
            { title: 'Highway Civil 3D & ERA', short: 'Route geometry, super-elevation & pavement layers', metric: '45 km Trunk Route' },
            { title: 'Geotechnical & Soils', short: 'Expansive clay stabilization & raft foundation design', metric: 'Rift Valley Soils' },
            { title: 'Surveying & Site Engineering', short: 'Total Station topography, GPS & field layout camps', metric: 'ASTU Field Camps' }
          ]
        }
      },
      {
        sectionKey: 'modulesHeader',
        title: 'Four Core Capabilities Header',
        description: 'Section heading above the 4 service cards & bottom card footer stamp.',
        fields: [
          { name: 'badge', label: 'Badge Text', type: 'text' },
          { name: 'titlePrefix', label: 'Title Prefix', type: 'text' },
          { name: 'titleAccent', label: 'Title Accent (Gold)', type: 'text' },
          { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
          { name: 'footerComplianceTag', label: 'Module Card Compliance Tag', type: 'text' },
          { name: 'footerVerifiedTag', label: 'Module Card Right Tag', type: 'text' }
        ],
        defaults: {
          badge: 'Technical Specifications & Scope',
          titlePrefix: 'Four Core',
          titleAccent: 'Engineering Capabilities.',
          subtitle: 'Every deliverable adheres to rigorous structural mechanics and finite element verification, delivering code-compliant design packages for Ethiopian infrastructure.',
          footerComplianceTag: '✦ EBCS & ERA Manuals Compliant',
          footerVerifiedTag: 'ASTU SoCEA Verified'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'Services Consultation CTA Banner',
        description: 'Bottom consultation callout on Services.',
        fields: [
          { name: 'badge', label: 'Availability Status', type: 'text' },
          { name: 'headline', label: 'Banner Headline', type: 'text' },
          { name: 'description', label: 'Banner Description', type: 'textarea' },
          { name: 'ctaLabel', label: 'Button Label', type: 'text' },
          { name: 'ctaPath', label: 'Button Link / URL', type: 'text' }
        ],
        defaults: {
          badge: 'Available for Technical Consultations & Capstone Defense',
          headline: 'Require Civil & Structural Engineering Collaboration?',
          description: "Let's discuss reinforced concrete analysis, ERA highway alignments, expansive soil foundation design, or capstone collaborations with our ASTU 5th-year student team.",
          ctaLabel: 'Connect With Our Team',
          ctaPath: '/contact#contact-form'
        }
      }
    ]
  },
  {
    pageKey: 'experience',
    num: '05',
    title: 'Experience',
    route: '/experience',
    summary: '5-year academic trajectory, editable Project Milestones, Career Timeline (shared with About), Competencies & Shake Table CTA.',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Experience Hero, KPIs & Tabs',
        description: 'Top trajectory badge, headline, micro-bullets, 4 KPI counters, tab labels & CTAs.',
        fields: [
          { name: 'badge', label: 'Top Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent1', label: 'Gold Word 1', type: 'text' },
          { name: 'headlineMid', label: 'Middle Words', type: 'text' },
          { name: 'headlineAccent2', label: 'Gold Word 2', type: 'text' },
          { name: 'description', label: 'Summary Text', type: 'textarea' },
          { name: 'bullet1Title', label: 'Bullet 1 Prefix', type: 'text' },
          { name: 'bullet1Text', label: 'Bullet 1 Details', type: 'text' },
          { name: 'bullet2Title', label: 'Bullet 2 Prefix', type: 'text' },
          { name: 'bullet2Text', label: 'Bullet 2 Details', type: 'text' },
          { name: 'kpi1Value', label: 'KPI 1 Value', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Label', type: 'text' },
          { name: 'kpi2Value', label: 'KPI 2 Value', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Label', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Label', type: 'text' },
          { name: 'kpi4Value', label: 'KPI 4 Value', type: 'text' },
          { name: 'kpi4Label', label: 'KPI 4 Label', type: 'text' },
          { name: 'spotlightTitle', label: 'Right Card Label', type: 'text' },
          { name: 'primaryCta', label: 'Primary CTA', type: 'text' },
          { name: 'primaryCtaPath', label: 'Primary CTA Link / #Anchor', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary CTA', type: 'text' },
          { name: 'secondaryCtaPath', label: 'Secondary CTA Link / #Anchor', type: 'text' },
          { name: 'tab1Label', label: 'Tab 1 Label', type: 'text' },
          { name: 'tab2Label', label: 'Tab 2 Label', type: 'text' },
          { name: 'tab3Label', label: 'Tab 3 Label', type: 'text' }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · 5-Year Academic Trajectory (2021 – 2026)',
          headlineStart: 'A Dedicated Journey of',
          headlineAccent1: 'Academic',
          headlineMid: 'Excellence &',
          headlineAccent2: 'Field Engineering.',
          description: 'Five-year academic & field trajectory of Lemma Amensisa & ASTU SoCEA Civil Engineering Cohort. Fusing numerical structural mechanics with certified construction site practice.',
          bullet1Title: 'ETABS / SAP:',
          bullet1Text: '3D Seismic Dynamic',
          bullet2Title: 'OCC Site:',
          bullet2Text: 'Slump QC & Surveying',
          kpi1Value: '5th',
          kpi1Label: 'Academic Year',
          kpi2Value: '25+',
          kpi2Label: 'Capstones',
          kpi3Value: '5 Yrs',
          kpi3Label: 'ASTU SoCEA',
          kpi4Value: '100%',
          kpi4Label: 'Defense Ready',
          spotlightTitle: 'Milestone Spotlight',
          primaryCta: 'INSPECT MILESTONES',
          primaryCtaPath: '#experience-tabs',
          secondaryCta: 'SEISMIC SHAKE TABLE',
          secondaryCtaPath: '#shake-table',
          tab1Label: 'Major Project Milestones',
          tab2Label: 'Career Timeline & Roles',
          tab3Label: 'Core Competencies'
        }
      },
      {
        sectionKey: 'milestones',
        title: 'Major Project Milestones List',
        description: 'Editable list of academic capstone and site supervision milestones.',
        fields: [
          {
            name: 'items',
            label: 'Engineering Milestones',
            type: 'array',
            itemLabel: 'Milestone',
            newItem: {
              year: '2026',
              title: 'New Engineering Milestone',
              category: 'Structural Engineering',
              location: 'Adama, Ethiopia',
              role: 'Civil Engineer',
              value: 'Code Verified',
              achievement: 'Key structural design milestone.',
              highlightsText: 'ETABS Analysis|EBCS Compliance|CAD Detailing'
            },
            subfields: [
              { name: 'year', label: 'Year', type: 'text' },
              { name: 'title', label: 'Title', type: 'text' },
              { name: 'category', label: 'Category', type: 'text' },
              { name: 'location', label: 'Location', type: 'text' },
              { name: 'role', label: 'Role', type: 'text' },
              { name: 'value', label: 'Key Metric Badge', type: 'text' },
              { name: 'achievement', label: 'Achievement Narrative', type: 'textarea' },
              { name: 'highlightsText', label: '3 Highlights (separated by |)', type: 'text' }
            ]
          }
        ],
        defaults: {
          items: [
            {
              year: '2025 - 2026',
              title: 'B+G+10 Mixed-Use RC Capstone Tower (Adama CBD)',
              category: 'Structural RC & Tall Buildings',
              location: 'Adama CBD, Oromia, Ethiopia',
              role: 'ASTU Capstone Group Lead',
              value: 'EBCS Zone 4',
              achievement: 'Completed full 3D dynamic response spectrum analysis in ETABS, shear wall coupling detailing, and compensated mat foundation verification against Great Rift Valley seismicity.',
              highlightsText: '3D Dynamic Response Spectrum in ETABS v21|Dual RC Shear Wall Core & Moment Frame Detailing|B.Sc. Graduation Defense Highest Honors Candidate'
            },
            {
              year: '2024 - 2025',
              title: 'Oromia Construction Corporation (OCC) Field Internship',
              category: 'Practical Site Supervision & QC',
              location: 'Active Infrastructure Jobsites, Oromia',
              role: 'Civil Engineering Site Intern',
              value: '100% QC Pour Compliance',
              achievement: 'Executed on-site concrete slump testing, rebar bar bending schedule (BBS) inspections, 28-day cube crushing logs, and digital Total Station column layout verification.',
              highlightsText: 'Verified RC slab formwork & rebar splice compliance|Monitored batch plant slump tests & compressive strength|Participated in Field Density Testing (FDT) highway embankment QC'
            },
            {
              year: '2024',
              title: 'Awash River 180m Highway Link Bridge (ERA Study)',
              category: 'Highway & Prestressed Bridges',
              location: 'Awash Basin Corridor, Ethiopia',
              role: 'Student Bridge Modeler',
              value: '180m Box Girder',
              achievement: 'Simulated heavy HL-93 freight moving live-loads across a continuous prestressed concrete girder deck in SAP2000, anchored with bedrock-socketed bored piles.',
              highlightsText: 'SAP2000 moving vehicle dynamic live-load envelopes|Prestressing tendon profile design & loss calculations|Riverbank seasonal flood scour depth protection'
            },
            {
              year: '2023 - 2024',
              title: 'ASTU Geodetic Layout & Highway Alignment Field Camp',
              category: 'Surveying & AutoCAD Civil 3D',
              location: 'Adama Surrounding Corridors, Ethiopia',
              role: 'Surveying Field Coordinator',
              value: 'mm Tolerance',
              achievement: 'Conducted multi-kilometer Total Station boundary traversing, cross-section leveling, and AutoCAD Civil 3D geometric earthwork mass-haul cut-fill corridor balance.',
              highlightsText: 'Digital terrain DTM generation from raw coordinate points|Horizontal spiral transition curves & super-elevation design|Stormwater box & pipe culvert hydrology runoff sizing'
            }
          ]
        }
      },
      {
        sectionKey: 'timeline',
        title: 'Career & Academic Timeline (Shared with About)',
        description: 'Chronological timeline cards shown in Tab 2 of Experience and in the right column of About.',
        fields: [
          { name: 'aboutHeading', label: 'About Page Timeline Heading', type: 'text' },
          { name: 'badgesText', label: 'Bottom Highlight Chips (separated by |)', type: 'text' },
          {
            name: 'items',
            label: 'Timeline Entries',
            type: 'array',
            itemLabel: 'Timeline Entry',
            newItem: {
              year: '2026',
              role: 'Graduate Civil Engineer',
              company: 'Engineering Firm / Consultancy',
              description: 'Structural modeling, design documentation & field inspection.'
            },
            subfields: [
              { name: 'year', label: 'Year Span', type: 'text' },
              { name: 'role', label: 'Role / Academic Standing', type: 'text' },
              { name: 'company', label: 'Institution / Organization', type: 'text' },
              { name: 'description', label: 'Scope & Deliverables', type: 'textarea' }
            ]
          }
        ],
        defaults: {
          aboutHeading: 'Academic & Field Milestones',
          badgesText: '✦ Direct Client Coordination|✦ Code Authority Submissions|✦ Multi-Disciplinary BIM',
          items: [
            {
              year: '2025 - 2026',
              role: '5th Year Final Year Candidate & Capstone Lead',
              company: 'ASTU School of Civil Engineering & Architecture (SoCEA)',
              description: 'Leading multidisciplinary senior design capstone project on a 5-story multipurpose complex in Adama. Performing ETABS 3D seismic analysis, EBCS EN compliance, and foundation detailing with fellow engineering brothers.'
            },
            {
              year: '2024 - 2025',
              role: 'Industrial Field Intern & Site Trainee',
              company: 'Oromia Construction Corporation (OCC) / MIDROC Ethiopia',
              description: 'Completed 4-month practical field internship. Supervised concrete quality batching, structural rebar placement inspections, total station surveying, and weekly site progress documentation.'
            },
            {
              year: '2022 - 2024',
              role: '3rd & 4th Year Civil Engineering Scholar',
              company: 'ASTU Civil Engineering Department',
              description: 'Conducted advanced coursework and laboratory experiments in Soil Mechanics, Reinforced Concrete Design, Theory of Structures, Fluid Mechanics, and Highway Geometric Engineering.'
            },
            {
              year: '2021 - 2022',
              role: 'Pre-Engineering & Applied Sciences Trainee',
              company: 'Adama Science and Technology University (ASTU)',
              description: 'Mastered foundational engineering mechanics, calculus, engineering physics, computer programming, and technical drawing at the premier science and technology university in Ethiopia.'
            }
          ]
        }
      },
      {
        sectionKey: 'competencies',
        title: 'Core Engineering Competencies',
        description: '6 core engineering competencies displayed under Tab 3.',
        fields: [
          { name: 'verifiedTag', label: 'Card Bottom Stamp', type: 'text' },
          {
            name: 'items',
            label: 'Competency Cards',
            type: 'array',
            itemLabel: 'Competency',
            newItem: { title: 'New Competency', desc: 'Technical specification.' },
            subfields: [
              { name: 'title', label: 'Title', type: 'text' },
              { name: 'desc', label: 'Description', type: 'textarea' }
            ]
          }
        ],
        defaults: {
          verifiedTag: 'Rigorous Engineering Verified',
          items: [
            { title: 'Reinforced Concrete Structural Analysis (ETABS & SAP2000)', desc: 'Expertise in 3D finite element frame modeling, shear wall core design, and response spectrum analysis compliant with EBCS EN 1992 and EBCS EN 1998.' },
            { title: 'Highway Alignment & Route Geometry (Civil 3D)', desc: 'Digital terrain modeling, horizontal/vertical curve design, super-elevation calculations, and earthwork cut/fill balancing per ERA Geometric Design Manual.' },
            { title: 'Geotechnical Soil Mechanics & Foundation Engineering', desc: 'Laboratory classification, Atterberg limits, CBR testing, bearing capacity evaluation, and lime stabilization for expansive black cotton soils per EBCS EN 1997.' },
            { title: 'Hydraulic Structures & Drainage Networks', desc: 'Hydrological runoff calculations using Rational and SCS methods, storm drainage sewer sizing, and reinforced concrete box/pipe culvert structural engineering.' },
            { title: 'Field Surveying & Geodetic Layout Camps', desc: 'Topographical surveying with Total Station, GPS/GNSS boundary traversing, leveling networks, and structural grid pegging conducted during ASTU surveying camps.' },
            { title: 'Ethiopian Standards & Engineering Specifications', desc: 'Systematic application of Ethiopian Building Code Standards (EBCS EN), ERA manuals, and Ministry of Urban Development & Infrastructure guidelines.' }
          ]
        }
      },
      {
        sectionKey: 'shakeTable',
        title: 'Seismic Shake Table & Dossier CTA',
        description: 'Shake table header and closing student dossier download CTA.',
        fields: [
          { name: 'badge', label: 'Section Pill Badge', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Accent', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          { name: 'ctaEyebrow', label: 'CTA Eyebrow', type: 'text' },
          { name: 'ctaHeadline', label: 'CTA Headline', type: 'text' },
          { name: 'ctaDescription', label: 'CTA Copy', type: 'textarea' },
          { name: 'dossierLabel', label: 'Dossier Button Text', type: 'text' },
          { name: 'connectLabel', label: 'Connect Button Text', type: 'text' },
          { name: 'connectPath', label: 'Connect Button Link / URL', type: 'text' }
        ],
        defaults: {
          badge: 'Live Physics & Non-Linear Dynamics',
          titlePrefix: 'Dynamic Seismic',
          titleAccent: 'Shake Table Laboratory.',
          subtitle: 'Experience how high-performance structural systems withstand historical earthquake accelerograms through advanced base isolation, viscous fluid dampers, and tuned mass dampers.',
          ctaEyebrow: 'Ready to Collaborate & Recruit',
          ctaHeadline: 'Need Civil Engineering Talent or Capstone Collaborations?',
          ctaDescription: 'Available for graduate civil engineering positions, structural modeling projects, ERA highway alignment tasks, and technical consultations with our ASTU 5th-year student cohort.',
          dossierLabel: 'Download Student Dossier (.txt)',
          connectLabel: 'Connect With Us',
          connectPath: '/contact#contact-form'
        }
      }
    ]
  },
  {
    pageKey: 'contact',
    num: '06',
    title: 'Contact',
    route: '/contact',
    summary: 'Contact hero banner, KPI pills, direct channels, campus map URLs, inquiry form labels & specialization options.',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Contact Page Hero & KPIs',
        description: 'Top badge, headline, intro text & 3 availability KPI pills.',
        fields: [
          { name: 'badge', label: 'Top Pill Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent1', label: 'Accent Word', type: 'text' },
          { name: 'headlineEnd', label: 'Headline End', type: 'text' },
          { name: 'heroBgImage', label: 'Hero Background Photo', type: 'image' },
          { name: 'subtitle', label: 'Intro Description', type: 'textarea' },
          { name: 'kpi1Value', label: 'KPI 1 Value', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Label', type: 'text' },
          { name: 'kpi2Value', label: 'KPI 2 Value', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Label', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Label', type: 'text' }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · Direct Consultation & Inquiries',
          headlineStart: 'Contact Lemma.',
          headlineAccent1: 'ASTU',
          headlineEnd: 'Civil Engineering',
          heroBgImage: 'asset:lemma-four',
          subtitle: 'Connect directly with Lemma Amensisa & ASTU SoCEA Civil Engineering Team. Available for graduate roles, B.Sc. capstone collaborations, and structural site consultations across Ethiopia.',
          kpi1Value: '5th Year',
          kpi1Label: 'ASTU SoCEA',
          kpi2Value: '24h Direct',
          kpi2Label: 'Response',
          kpi3Value: 'EBCS EN',
          kpi3Label: 'Codes'
        }
      },
      {
        sectionKey: 'channels',
        title: 'Direct Communication Hub & Campus Map',
        description: 'Contact details, card sub-labels, social links & Google Maps embed URL shown on Contact page.',
        fields: [
          { name: 'hubLabel', label: 'Hub Header Label', type: 'text' },
          { name: 'engineerName', label: 'Contact Name', type: 'text' },
          { name: 'statusLabel', label: 'Availability Status', type: 'text' },
          { name: 'phoneLabel', label: 'Phone Card Heading', type: 'text' },
          { name: 'phoneSub', label: 'Phone Card Top-Right Tag', type: 'text' },
          { name: 'phoneDisplay', label: 'Displayed Phone Numbers', type: 'text' },
          { name: 'phoneHref', label: 'Phone Dial Link (+251...)', type: 'text' },
          { name: 'emailLabel', label: 'Email Card Heading', type: 'text' },
          { name: 'emailSub', label: 'Email Card Top-Right Tag', type: 'text' },
          { name: 'emailDisplay', label: 'Direct Email Address', type: 'text' },
          { name: 'campusLabel', label: 'Campus Card Heading', type: 'text' },
          { name: 'campusTitle', label: 'Academic Department Title', type: 'text' },
          { name: 'campusSubtitle', label: 'Campus Address', type: 'text' },
          { name: 'hoursLabel', label: 'Hours Card Heading', type: 'text' },
          { name: 'hours', label: 'Consultation Hours', type: 'text' },
          { name: 'hoursNote', label: 'Hours Subnote', type: 'text' },
          { name: 'connectLabel', label: 'Social Bar Prefix', type: 'text' },
          { name: 'linkedinUrl', label: 'LinkedIn URL', type: 'text' },
          { name: 'telegramUrl', label: 'Telegram URL', type: 'text' },
          { name: 'mapButtonLabel', label: 'Map Open Button Label', type: 'text' },
          { name: 'mapExternalUrl', label: 'Google Maps External Link', type: 'text' },
          { name: 'mapEmbedUrl', label: 'Google Maps Embed Iframe URL', type: 'text' }
        ],
        defaults: {
          hubLabel: 'Direct Communication Hub',
          engineerName: 'Lemma Amensisa',
          statusLabel: 'Available 2026',
          phoneLabel: 'Direct Phone & Telegram',
          phoneSub: 'Direct Voice',
          phoneDisplay: '+251 934 830 919 · 0934 830 919',
          phoneHref: '+251934830919',
          emailLabel: 'Email Inquiries',
          emailSub: '24h Response',
          emailDisplay: 'lemmayezedlij21@gmail.com',
          campusLabel: 'Academic Department',
          campusTitle: 'ASTU SoCEA Main Campus',
          campusSubtitle: 'School of Civil Engineering & Architecture · Adama, Ethiopia',
          hoursLabel: 'Consultation Hours',
          hours: 'Mon – Sat: 8:30 AM – 6:00 PM (EAT)',
          hoursNote: 'B.Sc. Thesis Defense & Project Collaborations',
          connectLabel: 'Connect Online:',
          linkedinUrl: 'https://linkedin.com',
          telegramUrl: 'https://t.me/lemmaamensisa',
          mapButtonLabel: 'Open in Maps',
          mapExternalUrl: 'https://maps.google.com/?q=Adama+Science+and+Technology+University',
          mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15777.632483839818!2d39.2783852!3d8.5568582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b1fe3c9e67cf5%3A0xe9f7cf918342b47f!2sAdama%20Science%20and%20Technology%20University!5e0!3m2!1sen!2set!4v1716382000000!5m2!1sen!2set'
        }
      },
      {
        sectionKey: 'formHeader',
        title: 'Inquiry Form Fields, Labels & Estimator',
        description: 'Form heading, subtitle, field labels, placeholders, dropdown options & estimator toggle labels.',
        fields: [
          { name: 'heading', label: 'Form Title', type: 'text' },
          { name: 'subtitle', label: 'Form Subtitle', type: 'text' },
          { name: 'nameLabel', label: 'Full Name Field Label', type: 'text' },
          { name: 'namePlaceholder', label: 'Full Name Placeholder', type: 'text' },
          { name: 'emailLabel', label: 'Email Field Label', type: 'text' },
          { name: 'emailPlaceholder', label: 'Email Placeholder', type: 'text' },
          { name: 'phoneLabel', label: 'Phone Field Label', type: 'text' },
          { name: 'phonePlaceholder', label: 'Phone Placeholder', type: 'text' },
          { name: 'specializationLabel', label: 'Specialization Dropdown Label', type: 'text' },
          { name: 'specializationOptions', label: 'Dropdown Options (one per line: Value | Label)', type: 'textarea' },
          { name: 'messageLabel', label: 'Message Field Label', type: 'text' },
          { name: 'messagePlaceholder', label: 'Message Placeholder', type: 'textarea' },
          { name: 'submitLabel', label: 'Submit Button Label', type: 'text' },
          { name: 'estimatorClosedLabel', label: 'Open Estimator Button', type: 'text' },
          { name: 'estimatorOpenLabel', label: 'Close Estimator Button', type: 'text' }
        ],
        defaults: {
          heading: "We'd Love to Hear From You",
          subtitle: 'Fill in the form below and our team will respond within 24 hours.',
          nameLabel: 'FULL NAME *',
          namePlaceholder: 'e.g. Abebe Kebede',
          emailLabel: 'EMAIL *',
          emailPlaceholder: 'abebe@example.com',
          phoneLabel: 'PHONE *',
          phonePlaceholder: '09XXXXXXXX',
          specializationLabel: 'ENGINEERING SPECIALIZATION *',
          specializationOptions: 'Reinforced Concrete Structure | Reinforced Concrete Structure (EBCS EN 1992)\nInfrastructure & Bridges | Bridge & River Crossing Infrastructure (ERA)\nHighway & Transportation | Highway & Transportation Corridor (ERA 2024)\nGeotechnical & Soil Mechanics | Geotechnical & Expansive Soil Mechanics\nHydraulic & Water Resources | Hydraulic & Water Resources Modeling\nGraduate Recruitment | ASTU Graduate Recruitment & Interview\nGeneral Consultation | General Engineering Consultation',
          messageLabel: 'MESSAGE *',
          messagePlaceholder: 'Tell us how we can help you with structural calculations, site supervision, or capstone collaboration...',
          submitLabel: 'Send Message',
          estimatorClosedLabel: 'Need Instant Calculations? Open Interactive Scope Estimator',
          estimatorOpenLabel: 'Hide Interactive Scope Estimator'
        }
      }
    ]
  },
  {
    pageKey: 'insights',
    num: '07',
    title: 'News, Blogs & Insights',
    route: '/insights',
    summary: 'News, engineering blogs & research archive headings, badges, KPIs, spotlight labels & CTA.',
    relatedAdminPath: '/admin/insights',
    relatedAdminLabel: 'Manage News, Blogs & Research Articles',
    sections: [
      {
        sectionKey: 'hero',
        title: 'News & Blogs Archive Hero & KPIs',
        description: 'Hero badge, headline, summary, micro-bullets, KPIs & featured card labels.',
        fields: [
          { name: 'badge', label: 'Top Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent', label: 'Gold Word', type: 'text' },
          { name: 'headlineEnd', label: 'Headline Line 2', type: 'text' },
          { name: 'cardTitle', label: 'Archive Card Tag', type: 'text' },
          { name: 'cardBadge', label: 'Archive Card Badge', type: 'text' },
          { name: 'description', label: 'Intro Description', type: 'textarea' },
          { name: 'bullet1Title', label: 'Highlight 1 Bold', type: 'text' },
          { name: 'bullet1Text', label: 'Highlight 1 Text', type: 'text' },
          { name: 'bullet2Title', label: 'Highlight 2 Bold', type: 'text' },
          { name: 'bullet2Text', label: 'Highlight 2 Text', type: 'text' },
          { name: 'auth1', label: 'Authority Item 1', type: 'text' },
          { name: 'auth2', label: 'Authority Item 2', type: 'text' },
          { name: 'auth3', label: 'Authority Item 3', type: 'text' },
          { name: 'kpi1Value', label: 'KPI 1 Value', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Label', type: 'text' },
          { name: 'kpi2Value', label: 'KPI 2 Value', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Label', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Label', type: 'text' },
          { name: 'primaryCta', label: 'Primary CTA Text', type: 'text' },
          { name: 'primaryCtaPath', label: 'Primary CTA Link / URL', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary CTA Text', type: 'text' },
          { name: 'secondaryCtaPath', label: 'Secondary CTA Link / URL', type: 'text' },
          { name: 'spotlightHeader', label: 'Right Card Header', type: 'text' },
          { name: 'spotlightBtnLabel', label: 'Right Card Button', type: 'text' },
          { name: 'searchPlaceholder', label: 'Search Box Placeholder', type: 'text' }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · 5th Year News, Blogs & Research Archive',
          headlineStart: 'Applied Research.',
          headlineAccent: 'News, Blogs',
          headlineEnd: '& Civil Engineering Analysis.',
          cardTitle: 'ASTU SoCEA News, Blogs & Research Archive',
          cardBadge: 'Open Access',
          description: 'Engineering news, field blog updates, laboratory soil testing notes, and code evaluations authored by ASTU 5th-Year Civil Engineering Brothers.',
          bullet1Title: 'Seismic:',
          bullet1Text: 'EBCS EN 1998 Zone 4',
          bullet2Title: 'Soils:',
          bullet2Text: 'Lime Stabilization (CBR)',
          auth1: 'ASTU SoCEA Capstones',
          auth2: 'EBCS & ERA Commentary',
          auth3: 'Free Open Access',
          kpi1Value: '12+',
          kpi1Label: 'Research Papers',
          kpi2Value: '3',
          kpi2Label: 'Focus Disciplines',
          kpi3Value: 'Free',
          kpi3Label: 'Open Access',
          primaryCta: 'Explore News & Blogs',
          primaryCtaPath: '#articles-feed',
          secondaryCta: 'Engineering Tools',
          secondaryCtaPath: '/resources',
          spotlightHeader: 'Featured Whitepaper',
          spotlightBtnLabel: 'Read Complete Paper',
          searchPlaceholder: 'Search research papers, EBCS codes, ERA manuals...'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'Advisory & Research CTA Banner',
        description: 'Closing banner below the News & Blogs grid and article detail pages.',
        fields: [
          { name: 'badge', label: 'Status Badge', type: 'text' },
          { name: 'headline', label: 'Banner Headline', type: 'text' },
          { name: 'description', label: 'Banner Copy', type: 'textarea' },
          { name: 'ctaLabel', label: 'Button Text', type: 'text' },
          { name: 'ctaPath', label: 'Button Link / URL', type: 'text' },
          { name: 'authorName', label: 'Article Author Name', type: 'text' },
          { name: 'authorInitials', label: 'Author Monogram (LA)', type: 'text' },
          { name: 'authorRoleBadge', label: 'Author Role Badge', type: 'text' },
          { name: 'authorSub', label: 'Author Subline', type: 'text' },
          { name: 'citationAuthorPrefix', label: 'Academic Citation Prefix', type: 'text' },
          { name: 'detailQuestionTitle', label: 'Article Detail Question Prefix', type: 'text' },
          { name: 'detailQuestionAccent', label: 'Article Detail Question Accent', type: 'text' },
          { name: 'detailQuestionSub', label: 'Article Detail Question Copy', type: 'textarea' }
        ],
        defaults: {
          badge: 'Available for Technical Research & Advisory',
          headline: 'Applying Advanced Engineering Research to Real Infrastructure',
          description: 'Need finite element analysis, EBCS seismic checks, ERA road alignments, or soil stabilization advice from our ASTU 5th-year student cohort?',
          ctaLabel: 'Connect With Our Team',
          ctaPath: '/contact#contact-form',
          authorName: 'Lemma Amensisa & Brothers',
          authorInitials: 'LA',
          authorRoleBadge: '· ASTU SoCEA 5th Year',
          authorSub: '5th Year Civil Engineering Candidates · Class of 2026 · ASTU',
          citationAuthorPrefix: 'Amensisa, L. & Brothers (2026)',
          detailQuestionTitle: 'Have questions about this',
          detailQuestionAccent: 'engineering methodology?',
          detailQuestionSub: 'Directly discuss EBCS compliance, structural modeling, or capstone collaboration with our ASTU student team.'
        }
      }
    ]
  },
  {
    pageKey: 'resources',
    num: '08',
    title: 'Resources & Labs',
    route: '/resources',
    summary: 'Engineering toolkit hero, 3 right launchpad cards, 6-module studio header & specifications banner.',
    relatedAdminPath: '/admin/resources',
    relatedAdminLabel: 'Manage Downloadable Resource Documents',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Toolkit & Resources Hero + Launchpad',
        description: 'Hero copy, CTAs, KPIs, search placeholder & right-hand 3 Launchpad shortcut cards.',
        fields: [
          { name: 'badge', label: 'Top Pill Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent', label: 'Headline Highlight (Gold)', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'bullet1Title', label: 'Highlight 1 Bold', type: 'text' },
          { name: 'bullet1Text', label: 'Highlight 1 Text', type: 'text' },
          { name: 'bullet2Title', label: 'Highlight 2 Bold', type: 'text' },
          { name: 'bullet2Text', label: 'Highlight 2 Text', type: 'text' },
          { name: 'primaryCta', label: 'Primary CTA Text', type: 'text' },
          { name: 'primaryCtaPath', label: 'Primary CTA Link / #Anchor', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary CTA Text', type: 'text' },
          { name: 'secondaryCtaPath', label: 'Secondary CTA Link / #Anchor', type: 'text' },
          { name: 'kpi1Value', label: 'KPI 1 Value', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Label', type: 'text' },
          { name: 'kpi2Value', label: 'KPI 2 Value', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Label', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Label', type: 'text' },
          { name: 'launchpadTitle', label: 'Launchpad Box Title', type: 'text' },
          { name: 'launchpadSub', label: 'Launchpad Box Right Tag', type: 'text' },
          { name: 'searchPlaceholder', label: 'Search Box Placeholder', type: 'text' },
          { name: 'downloadBtnLabel', label: 'Card Download Button Label', type: 'text' },
          {
            name: 'launchpadItems',
            label: '3 Interactive Launchpad Cards',
            type: 'array',
            itemLabel: 'Launchpad Tool',
            newItem: { title: 'New Studio Tool', badge: 'Live', desc: 'Tool summary.' },
            subfields: [
              { name: 'title', label: 'Card Title', type: 'text' },
              { name: 'badge', label: 'Status Pill', type: 'text' },
              { name: 'desc', label: 'Short Description', type: 'text' }
            ]
          }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · 5th Year Capstone Toolkit & Calculation Sheets',
          headlineStart: 'ASTU',
          headlineAccent: 'Engineering Toolkit.',
          description: 'Verified open engineering repository by Lemma Amensisa & ASTU SoCEA Civil Engineering Cohort. Capstone audit checklists, EBCS code calculation templates, and real-time interactive structural mechanics solvers.',
          bullet1Title: 'EBCS EN & ERA:',
          bullet1Text: 'Full Code Compliance',
          bullet2Title: 'Live Solvers:',
          bullet2Text: 'Shear, Moment & BBS',
          primaryCta: 'Download Resources',
          primaryCtaPath: '#resources-feed',
          secondaryCta: 'Launch Beam Solver',
          secondaryCtaPath: '#beam-solver',
          kpi1Value: '5th',
          kpi1Label: 'Academic Year',
          kpi2Value: '6',
          kpi2Label: 'Studio Modules',
          kpi3Value: 'EBCS',
          kpi3Label: 'EN Code Verified',
          launchpadTitle: 'Interactive Tools Launchpad',
          launchpadSub: 'Live Solvers',
          searchPlaceholder: 'Search guides, specs, calculations...',
          downloadBtnLabel: 'Download Document',
          launchpadItems: [
            { title: 'Beam Shear & Moment Solver', badge: 'FEA Live', desc: 'Calculate shear force envelopes, moment diagrams & elastic deflections.' },
            { title: 'RC Bar Bending Schedule (BBS)', badge: 'XLSX / BBS', desc: 'Practical on-site bar cutting lengths, lap lengths & steel tonnage sheet.' },
            { title: 'EBCS EN Capstone Audit Checklist', badge: 'PDF / 2.4 MB', desc: 'One-click direct download of the official ASTU 5th-year structural design checklist.' }
          ]
        }
      },
      {
        sectionKey: 'studioHeader',
        title: 'Computational Studio Header, Tabs & Banner',
        description: 'Heading, 6 module tab labels & bottom collaboration banner CTA.',
        fields: [
          { name: 'badge', label: 'Studio Pill Badge', type: 'text' },
          { name: 'titleAccent', label: 'Heading Highlight (Gold)', type: 'text' },
          { name: 'titleEnd', label: 'Heading Ending', type: 'text' },
          { name: 'subtitle', label: 'Studio Subtitle', type: 'textarea' },
          { name: 'tabBeam', label: 'Tab 1 Label', type: 'text' },
          { name: 'tabCompliance', label: 'Tab 2 Label', type: 'text' },
          { name: 'tabPrinciples', label: 'Tab 3 Label', type: 'text' },
          { name: 'tabValue', label: 'Tab 4 Label', type: 'text' },
          { name: 'tabWind', label: 'Tab 5 Label', type: 'text' },
          { name: 'tabVerify', label: 'Tab 6 Label', type: 'text' },
          { name: 'ctaEyebrow', label: 'Banner Eyebrow', type: 'text' },
          { name: 'ctaHeadline', label: 'Banner Headline', type: 'text' },
          { name: 'ctaDescription', label: 'Banner Copy', type: 'textarea' },
          { name: 'ctaButton', label: 'Banner Button Text', type: 'text' },
          { name: 'ctaPath', label: 'Banner Button Link / URL', type: 'text' }
        ],
        defaults: {
          badge: 'Computational Engineering Studio · 6 Live Modules',
          titleAccent: 'Interactive Structural',
          titleEnd: '& Code Compliance Studio.',
          subtitle: 'Explore beam mechanics, EBCS EN & ERA compliance audits, first-principles dynamic formulas, boundary-layer wind tunnel telemetry, and value engineering optimization in one unified workspace.',
          tabBeam: 'Beam V / M / Δ Solver',
          tabCompliance: 'EBCS & Code Matrix',
          tabPrinciples: 'First-Principles Lab',
          tabValue: 'Value Engineering & CO2',
          tabWind: 'BLWT Wind Tunnel',
          tabVerify: 'Capstone QA Seal',
          ctaEyebrow: 'Academic Collaboration & Capstones',
          ctaHeadline: 'Need Capstone Calculations, Soil Test Reviews, or Civil 3D Corridors?',
          ctaDescription: 'Our ASTU 5th-year graduating civil engineering team provides finite element analysis models, EBCS compliant calculation sheets, and AutoCAD Civil 3D highway drawings.',
          ctaButton: 'Connect With Brothers',
          ctaPath: '/contact#contact-form'
        }
      }
    ]
  },
  {
    pageKey: 'testimonials',
    num: '09',
    title: 'Testimonials',
    route: '/testimonials',
    summary: 'Endorsements hero copy, KPI stats, spotlight card & recruitment CTA banner.',
    relatedAdminPath: '/admin/testimonials',
    relatedAdminLabel: 'Manage Faculty & Industry Endorsements',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Testimonials Hero, KPIs & Spotlight Label',
        description: 'Top badge, headline, micro-bullets, CTAs, KPIs & right spotlight label.',
        fields: [
          { name: 'badge', label: 'Top Rating Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent1', label: 'Gold Word 1', type: 'text' },
          { name: 'headlineEnd', label: 'Headline End', type: 'text' },
          { name: 'description', label: 'Intro Description', type: 'textarea' },
          { name: 'bullet1Title', label: 'Highlight 1 Prefix', type: 'text' },
          { name: 'bullet1Text', label: 'Highlight 1 Text', type: 'text' },
          { name: 'bullet2Title', label: 'Highlight 2 Prefix', type: 'text' },
          { name: 'bullet2Text', label: 'Highlight 2 Text', type: 'text' },
          { name: 'primaryCta', label: 'Primary CTA Text', type: 'text' },
          { name: 'primaryCtaPath', label: 'Primary CTA Link / #Anchor', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary CTA Text', type: 'text' },
          { name: 'secondaryCtaPath', label: 'Secondary CTA Link / URL', type: 'text' },
          { name: 'kpi1Value', label: 'KPI 1 Value', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Label', type: 'text' },
          { name: 'kpi2Value', label: 'KPI 2 Value', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Label', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Label', type: 'text' },
          { name: 'spotlightTitle', label: 'Right Card Header', type: 'text' },
          { name: 'searchPlaceholder', label: 'Search Box Placeholder', type: 'text' }
        ],
        defaults: {
          badge: '5.0 ★ Rating · ASTU Faculty & Industry Endorsements',
          headlineStart: 'Validated by',
          headlineAccent1: 'ASTU Faculty',
          headlineEnd: '& Infrastructure Leaders.',
          description: 'Verified industry & academic endorsements for Lemma Amensisa & ASTU SoCEA Civil Engineering Cohort. Evaluations by university professors, structural consultants, and highway contractors.',
          bullet1Title: 'Faculty:',
          bullet1Text: '5.0★ Capstone Rigor',
          bullet2Title: 'OCC Site:',
          bullet2Text: 'Field Verified Honors',
          primaryCta: 'Read Endorsements',
          primaryCtaPath: '#testimonials-grid',
          secondaryCta: 'Connect With Us',
          secondaryCtaPath: '/contact#contact-form',
          kpi1Value: '5th',
          kpi1Label: 'Academic Year',
          kpi2Value: '5.0★',
          kpi2Label: 'Faculty Score',
          kpi3Value: 'ASTU',
          kpi3Label: 'SoCEA Brotherhood',
          spotlightTitle: 'Spotlight Endorsement',
          searchPlaceholder: 'Search by client, firm, or quote...'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'Collaboration Banner',
        description: 'Bottom banner on Testimonials page.',
        fields: [
          { name: 'eyebrow', label: 'Eyebrow', type: 'text' },
          { name: 'headline', label: 'Headline', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'ctaLabel', label: 'Button Label', type: 'text' },
          { name: 'ctaPath', label: 'Button Link / URL', type: 'text' }
        ],
        defaults: {
          eyebrow: 'Academic Collaboration & Careers',
          headline: 'Collaborate with Our ASTU Civil Engineering Cohort',
          description: 'Whether you represent an engineering consultancy seeking top graduating talent or a project team needing capstone modeling, Lemma and the brothers are ready to contribute.',
          ctaLabel: 'Connect With Brothers',
          ctaPath: '/contact#contact-form'
        }
      }
    ]
  },
  {
    pageKey: 'faq',
    num: '10',
    title: 'Technical FAQs',
    route: '/faq',
    summary: 'FAQ advisory hero copy, KPI cards, quick inquiry box labels & glossary bottom CTA.',
    relatedAdminPath: '/admin/faqs',
    relatedAdminLabel: 'Manage Questions & Answers',
    sections: [
      {
        sectionKey: 'hero',
        title: 'FAQ Advisory Hero & KPIs',
        description: 'Top badge, headline, micro-bullets, KPIs & right quick-answer box headers.',
        fields: [
          { name: 'badge', label: 'Top Pill Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent', label: 'Gold Word', type: 'text' },
          { name: 'headlineEnd', label: 'Headline Line 2', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'bullet1Title', label: 'Highlight 1 Prefix', type: 'text' },
          { name: 'bullet1Text', label: 'Highlight 1 Text', type: 'text' },
          { name: 'bullet2Title', label: 'Highlight 2 Prefix', type: 'text' },
          { name: 'bullet2Text', label: 'Highlight 2 Text', type: 'text' },
          { name: 'primaryCta', label: 'Primary CTA Text', type: 'text' },
          { name: 'primaryCtaPath', label: 'Primary CTA Link / #Anchor', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary CTA Text', type: 'text' },
          { name: 'secondaryCtaPath', label: 'Secondary CTA Link / #Anchor', type: 'text' },
          { name: 'kpi1Value', label: 'KPI 1 Value', type: 'text' },
          { name: 'kpi1Label', label: 'KPI 1 Label', type: 'text' },
          { name: 'kpi2Value', label: 'KPI 2 Value', type: 'text' },
          { name: 'kpi2Label', label: 'KPI 2 Label', type: 'text' },
          { name: 'kpi3Value', label: 'KPI 3 Value', type: 'text' },
          { name: 'kpi3Label', label: 'KPI 3 Label', type: 'text' },
          { name: 'quickCardTitle', label: 'Right Card Header', type: 'text' },
          { name: 'quickCardBadge', label: 'Right Card Badge', type: 'text' },
          { name: 'searchPlaceholder', label: 'Search Box Placeholder', type: 'text' }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · 5th Year Capstone & Academic Inquiry FAQ',
          headlineStart: 'Demystifying Physics.',
          headlineAccent: 'Clarity',
          headlineEnd: 'on Codes & ASTU Civil.',
          description: 'Comprehensive technical advisory and academic inquiry guide by Lemma Amensisa & ASTU SoCEA Civil Engineering Cohort. Unpacking Ethiopian building code standards, finite element methodologies, and post-graduation recruitment.',
          bullet1Title: 'ASTU Cohort:',
          bullet1Text: 'Class of 2026 Candidates',
          bullet2Title: 'EBCS & ERA:',
          bullet2Text: 'Full Code Verification',
          primaryCta: 'Explore Questions',
          primaryCtaPath: '#faq-accordion',
          secondaryCta: 'Engineering Glossary',
          secondaryCtaPath: '#glossary',
          kpi1Value: '5th',
          kpi1Label: 'Academic Year',
          kpi2Value: '5',
          kpi2Label: 'Focus Areas',
          kpi3Value: 'ASTU',
          kpi3Label: 'SoCEA Brotherhood',
          quickCardTitle: 'Top Consultation Inquiries',
          quickCardBadge: 'Quick Answer',
          searchPlaceholder: 'Search questions, codes, fees...'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'FAQ Closing CTA Banner',
        description: 'Bottom consultation callout on FAQ page.',
        fields: [
          { name: 'eyebrow', label: 'Eyebrow Label', type: 'text' },
          { name: 'headline', label: 'Banner Headline', type: 'text' },
          { name: 'description', label: 'Banner Description', type: 'textarea' },
          { name: 'ctaLabel', label: 'Button Label', type: 'text' },
          { name: 'ctaPath', label: 'Button Link / URL', type: 'text' }
        ],
        defaults: {
          eyebrow: 'Academic Collaboration & Careers',
          headline: 'Have a Question for Our ASTU Civil Engineering Cohort?',
          description: 'Whether inquiring about our capstone structural calculation models, highway route designs, or career recruitment opportunities, reach out directly to Lemma and the brothers.',
          ctaLabel: 'Connect With Brothers',
          ctaPath: '/contact#contact-form'
        }
      }
    ]
  },
  LABS_PAGE_SCHEMA
];

export const getDefaultSectionData = (pageKey, sectionKey) => {
  const page = PAGE_CMS_CONFIG.find((p) => p.pageKey === pageKey);
  const section = page?.sections.find((s) => s.sectionKey === sectionKey);
  return section?.defaults || {};
};
