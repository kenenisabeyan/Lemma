import lemmaImg from '../assets/lemma.JPG';
import lemmaTwoImg from '../assets/lemma-two.jpg';
import lemmaThreeImg from '../assets/lemma-three.jpg';
import lemmaFourImg from '../assets/lemma-four.jpg';
import { resolveMediaUrl } from '../services/api';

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
    summary: 'Site-wide navigation bar brand, availability drawer status, scrolling CAD/FEA marquee ticker & dark footer signature.',
    sections: [
      {
        sectionKey: 'headerNav',
        title: 'Top Header & Drawer Navigation',
        description: 'Top-left brand name/subtitle, slide-over drawer status badge, and drawer CTA button.',
        fields: [
          { name: 'brandName', label: 'Navbar Brand Name', type: 'text' },
          { name: 'brandSubtitle', label: 'Navbar Gold Subtitle', type: 'text' },
          { name: 'statusBadge', label: 'Drawer Availability Pill', type: 'text' },
          { name: 'drawerCtaLabel', label: 'Drawer Primary Button', type: 'text' },
          { name: 'campusTag', label: 'Drawer Footer Left Tag', type: 'text' },
          { name: 'timezoneTag', label: 'Drawer Footer Right Tag', type: 'text' }
        ],
        defaults: {
          brandName: 'Lemma',
          brandSubtitle: 'CIVIL ENG | ASTU',
          statusBadge: 'Available for 2026 Graduate Roles, Research & Projects',
          drawerCtaLabel: 'Connect with Us',
          campusTag: 'ASTU Campus, Adama',
          timezoneTag: 'EAT / UTC+3'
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
        title: 'Site Footer, Contact & Socials',
        description: 'Footer introduction, quick contact buttons, location label & copyright attribution.',
        fields: [
          { name: 'name', label: 'Footer Display Name', type: 'text' },
          { name: 'cohortTag', label: 'Gold Cohort Tag', type: 'text' },
          { name: 'bio', label: 'Footer Bio Statement', type: 'textarea' },
          { name: 'ctaLabel', label: 'Primary Button Label', type: 'text' },
          { name: 'copyEmail', label: 'Email Copied by Button', type: 'text' },
          { name: 'location', label: 'City / Country Label', type: 'text' },
          { name: 'linkedinUrl', label: 'LinkedIn URL', type: 'text' },
          { name: 'telegramUrl', label: 'Telegram URL', type: 'text' },
          { name: 'phoneHref', label: 'Telephone Number (+251...)', type: 'text' },
          { name: 'bottomTag', label: 'Bottom Right Gold Stamp', type: 'text' }
        ],
        defaults: {
          name: 'Lemma Amensisa',
          cohortTag: 'Class of 2026',
          bio: 'Civil Engineering Student at ASTU SoCEA · Open for graduate engineering roles, B.Sc. capstone collaborations, and structural consultations.',
          ctaLabel: 'Say Hello',
          copyEmail: 'lemmayezedlij21@gmail.com',
          location: 'Adama, Ethiopia',
          linkedinUrl: 'https://linkedin.com',
          telegramUrl: 'https://t.me/lemmaamensisa',
          phoneHref: '+251934830919',
          bottomTag: '✦ ASTU SoCEA Civil Engineering'
        }
      }
    ]
  },
  {
    pageKey: 'home',
    num: '01',
    title: 'Home',
    route: '/',
    summary: 'Main landing page: 3D hero headline, rotating focus, 4 core disciplines, brotherhood spotlight, featured projects & closing CTA.',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Hero Banner & Credentials',
        description: 'Top hero eyebrow badge, main display headline, biography, rotating discipline ticker, CTA labels & 3 KPI metrics.',
        fields: [
          { name: 'eyebrow', label: 'Top Eyebrow Badge', type: 'text' },
          { name: 'cohortBadge', label: 'Cohort Strip Tag', type: 'text' },
          { name: 'cohortSubBadge', label: 'Cohort Secondary Tag', type: 'text' },
          { name: 'headlineLine1', label: 'Headline Line 1', type: 'text' },
          { name: 'headlineLine2', label: 'Headline Line 2 (Gold)', type: 'text' },
          { name: 'bioText', label: 'Hero Introduction Paragraph', type: 'textarea' },
          { name: 'rotatingList', label: 'Rotating Focus Topics (one per line)', type: 'textarea' },
          { name: 'primaryCta', label: 'Primary Button Label', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary Button Label', type: 'text' },
          { name: 'kpi3Value', label: 'Third KPI Value', type: 'text' },
          { name: 'kpi3Label', label: 'Third KPI Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU SoCEA Civil Engineering · Class of 2026',
          cohortBadge: 'ASTU SoCEA · Class of 2026 Brotherhood',
          cohortSubBadge: '· 5th-Year Capstone',
          headlineLine1: 'Engineering Ethiopia.',
          headlineLine2: 'ASTU Civil 5th Year.',
          bioText: 'Final-year Civil Engineering team at Adama Science and Technology University (ASTU). Graduating together as brothers, we combine ETABS and Civil 3D design with practical site construction, concrete quality control, and field surveying across Ethiopia.',
          rotatingList: 'Reinforced Concrete & Multi-Story Frames (EBCS EN 1992)\nHighway Geometric Design & Drainage (AutoCAD Civil 3D)\nGeotechnical Soil & Expansive Clay Foundations\nPractical Site Supervision & Concrete QC (OCC)',
          primaryCta: 'EXPLORE PROJECTS',
          secondaryCta: 'WATCH SHOWREEL',
          kpi3Value: '100%',
          kpi3Label: 'Defense Ready'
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
        title: 'Brotherhood Spotlight Bar',
        description: 'Interactive cohort preview bar & link copy on Home.',
        fields: [
          { name: 'barLabel', label: 'Cohort Strip Heading', type: 'text' },
          { name: 'linkLabel', label: 'Link Button Text', type: 'text' }
        ],
        defaults: {
          barLabel: 'ASTU SoCEA Civil Engineering Brotherhood · Class of 2026',
          linkLabel: 'Full Cohort'
        }
      },
      {
        sectionKey: 'featuredProjects',
        title: 'Selected Milestone Projects Header',
        description: 'Heading, description, and View All button for featured works.',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Highlight (Gold)', type: 'text' },
          { name: 'subtitle', label: 'Subtitle Paragraph', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Button Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'Featured B.Sc. Capstone Works',
          titlePrefix: 'Selected Milestone',
          titleAccent: 'Projects.',
          subtitle: 'Engineering multi-story RC frames, prestressed bridges, and expansive clay mat footings designed to Ethiopian Building Code Standards (EBCS) & ERA Manuals.',
          viewAllLabel: 'View All 25+ Works'
        }
      },
      {
        sectionKey: 'latestNews',
        title: 'News, Blogs & Insights Feed Header',
        description: 'Heading and CTA above the latest News & Blogs cards on the Home page (fed automatically from News, Blogs & Insights CMS).',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Gold Word', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Link Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU News, Blogs & Technical Dispatches',
          titlePrefix: 'Latest Field',
          titleAccent: 'News & Blogs.',
          subtitle: 'Recent ASTU capstone defense updates, OCC field supervision blogs, and EBCS technical notes authored by Lemma Amensisa & Brothers.',
          viewAllLabel: 'All News & Blogs'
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
          { name: 'inquiryLabel', label: 'Inquiry Button Text', type: 'text' }
        ],
        defaults: {
          badge: 'Direct Consultation & Graduate Recruitment',
          headline: 'Have an Infrastructure Project or Graduate Role in Mind?',
          description: 'Connect directly with Lemma Amensisa & ASTU SoCEA Civil Engineering Team. Available for graduate structural roles, B.Sc. capstone collaborations, and site supervision across Ethiopia.',
          phoneLabel: 'Call +251 934 830 919',
          inquiryLabel: 'Send Inquiry'
        }
      }
    ]
  },
  {
    pageKey: 'about',
    num: '02',
    title: 'About & Brotherhood',
    route: '/about',
    summary: 'Profile bio, OCC field competencies, software mastery stack, all 6 ASTU brotherhood cohort cards & recruitment banner.',
    sections: [
      {
        sectionKey: 'hero',
        title: 'About Hero & Portrait Card',
        description: 'Top biography badge, headline, academic summary, highlight bullets & Lemma portrait caption.',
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
          items: [
            { tag: 'Materials & Concrete QC', title: 'Slump Testing & 28-Day Cube Compaction', desc: 'Hands-on concrete batching inspection, slump cone workability testing, and compressive strength cube curing audits on active building jobsites.' },
            { tag: 'Reinforcement & Detailing', title: 'Bar Bending Schedules (BBS) & Site Inspections', desc: 'Rebar placement supervision, clear cover checks, anchorage lap splices, and shear stirrup spacing inspections adhering to EBCS EN 1992.' },
            { tag: 'Geotechnical Earthworks', title: 'Field Density & Compaction Control (FDT)', desc: 'Road embankment compaction testing, moisture-density verification, and expansive subgrade cut-and-replace auditing across highway lots.' },
            { tag: 'Geodetic Surveying', title: 'Total Station Topography & Building Grids', desc: 'High-precision Total Station layout traversing, structural column grid pegging, and finished level elevation verification.' }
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
        sectionKey: 'latestNews',
        title: 'News, Blogs & Insights Feed Header',
        description: 'Heading and CTA above the latest News & Blogs cards on the Home page (fed automatically from News, Blogs & Insights CMS).',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Gold Word', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Link Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU News, Blogs & Technical Dispatches',
          titlePrefix: 'Latest Field',
          titleAccent: 'News & Blogs.',
          subtitle: 'Recent ASTU capstone defense updates, OCC field supervision blogs, and EBCS technical notes authored by Lemma Amensisa & Brothers.',
          viewAllLabel: 'All News & Blogs'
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
          { name: 'ctaLabel', label: 'Primary CTA Text', type: 'text' }
        ],
        defaults: {
          badge: 'Available for Graduate Engagements & Capstone Defense',
          headline: 'Have an Infrastructure Project or Graduate Role in Mind?',
          description: "Connect directly with Lemma Amensisa & ASTU SoCEA Civil Engineering Team. Let's discuss structural RC frames, ERA highway corridors, or expansive soil foundations.",
          dossierLabel: 'Candidate Dossier',
          ctaLabel: 'Connect With Us'
        }
      }
    ]
  },
  {
    pageKey: 'projects',
    num: '03',
    title: 'Projects',
    route: '/projects',
    summary: 'Portfolio hero copy, spotlight labels, CAD Inspector header & recruitment CTA. Manage individual projects inside Projects CMS.',
    relatedAdminPath: '/admin/projects',
    relatedAdminLabel: 'Open Full Projects Database (Add / Edit Projects)',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Projects Archive Hero',
        description: 'Portfolio hero badge, display headline, summary narrative, and action CTA labels.',
        fields: [
          { name: 'badge', label: 'Top Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent', label: 'Headline Gold Word', type: 'text' },
          { name: 'headlineEnd', label: 'Headline Line 2', type: 'text' },
          { name: 'archiveBadge', label: 'Archive Card Header', type: 'text' },
          { name: 'archiveCount', label: 'Archive Pill Tag', type: 'text' },
          { name: 'description', label: 'Hero Paragraph', type: 'textarea' },
          { name: 'primaryCta', label: 'Primary Button Label', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary Button Label', type: 'text' }
        ],
        defaults: {
          badge: 'ASTU 5th Year · Capstone & Civil Engineering Works',
          headlineStart: 'Engineering Reality.',
          headlineAccent: 'Built by',
          headlineEnd: 'ASTU Civil 5th Year.',
          archiveBadge: 'ASTU SoCEA Verified Capstone Archive',
          archiveCount: '25+ Projects',
          description: 'Curated portfolio of 25+ capstone designs, field surveys, and infrastructure projects by Lemma Amensisa & ASTU Civil Engineering Brothers. Precision mechanics compliant with EBCS EN and ERA manuals.',
          primaryCta: 'FILTER 25+ CAPSTONES',
          secondaryCta: 'LAUNCH CAD INSPECTOR'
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
        sectionKey: 'latestNews',
        title: 'News, Blogs & Insights Feed Header',
        description: 'Heading and CTA above the latest News & Blogs cards on the Home page (fed automatically from News, Blogs & Insights CMS).',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Gold Word', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Link Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU News, Blogs & Technical Dispatches',
          titlePrefix: 'Latest Field',
          titleAccent: 'News & Blogs.',
          subtitle: 'Recent ASTU capstone defense updates, OCC field supervision blogs, and EBCS technical notes authored by Lemma Amensisa & Brothers.',
          viewAllLabel: 'All News & Blogs'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'Portfolio Closing CTA Banner',
        description: 'Recruitment & partnership CTA banner at bottom of Projects.',
        fields: [
          { name: 'badge', label: 'Status Badge', type: 'text' },
          { name: 'headline', label: 'Banner Headline', type: 'text' },
          { name: 'description', label: 'Banner Copy', type: 'textarea' },
          { name: 'ctaLabel', label: 'Button Text', type: 'text' }
        ],
        defaults: {
          badge: 'Available for Graduate Recruitment & Capstone Collaborations',
          headline: 'Interested in Capstone Research or Engineering Recruitment?',
          description: 'Open for graduate engineering roles, infrastructure project partnerships, and technical discussions on Ethiopian Building Code Standards (EBCS) and ERA implementations with our ASTU 5th-year student cohort.',
          ctaLabel: 'Connect With Us'
        }
      }
    ]
  },
  {
    pageKey: 'services',
    num: '04',
    title: 'Services',
    route: '/services',
    summary: 'Services hero & 4 practice pillars, capabilities header & closing consultation CTA. Manage individual Service cards inside Services CMS.',
    relatedAdminPath: '/admin/services',
    relatedAdminLabel: 'Open Services CRUD Editor',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Services Hero & Practice Pillars',
        description: 'Headline, specialization suite card, CTAs & 4 selectable right-column pillars.',
        fields: [
          { name: 'headlineStart', label: 'Headline Line 1', type: 'text' },
          { name: 'headlineAccent', label: 'Headline Line 2 (Gold)', type: 'text' },
          { name: 'cardTitle', label: 'Card Tag', type: 'text' },
          { name: 'cardBadge', label: 'Card Pill', type: 'text' },
          { name: 'summary', label: 'Hero Narrative', type: 'textarea' },
          { name: 'primaryCta', label: 'Primary Button Label', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary Button Label', type: 'text' },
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
          cardTitle: 'ASTU SoCEA Specialization Suite',
          cardBadge: 'Class of 2026',
          summary: 'ASTU 5th-year civil engineering team delivering structural, highway, and geotechnical solutions compliant with EBCS and ERA standards.',
          primaryCta: 'CONNECT WITH US',
          secondaryCta: 'EXPLORE 4 DISCIPLINES',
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
        description: 'Section heading above the 4 service cards.',
        fields: [
          { name: 'badge', label: 'Badge Text', type: 'text' },
          { name: 'titlePrefix', label: 'Title Prefix', type: 'text' },
          { name: 'titleAccent', label: 'Title Accent (Gold)', type: 'text' },
          { name: 'subtitle', label: 'Subtitle', type: 'textarea' }
        ],
        defaults: {
          badge: 'Technical Specifications & Scope',
          titlePrefix: 'Four Core',
          titleAccent: 'Engineering Capabilities.',
          subtitle: 'Every deliverable adheres to rigorous structural mechanics and finite element verification, delivering code-compliant design packages for Ethiopian infrastructure.'
        }
      },
      {
        sectionKey: 'latestNews',
        title: 'News, Blogs & Insights Feed Header',
        description: 'Heading and CTA above the latest News & Blogs cards on the Home page (fed automatically from News, Blogs & Insights CMS).',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Gold Word', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Link Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU News, Blogs & Technical Dispatches',
          titlePrefix: 'Latest Field',
          titleAccent: 'News & Blogs.',
          subtitle: 'Recent ASTU capstone defense updates, OCC field supervision blogs, and EBCS technical notes authored by Lemma Amensisa & Brothers.',
          viewAllLabel: 'All News & Blogs'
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
          { name: 'ctaLabel', label: 'Button Label', type: 'text' }
        ],
        defaults: {
          badge: 'Available for Technical Consultations & Capstone Defense',
          headline: 'Require Civil & Structural Engineering Collaboration?',
          description: "Let's discuss reinforced concrete analysis, ERA highway alignments, expansive soil foundation design, or capstone collaborations with our ASTU 5th-year student team.",
          ctaLabel: 'Connect With Our Team'
        }
      }
    ]
  },
  {
    pageKey: 'experience',
    num: '05',
    title: 'Experience',
    route: '/experience',
    summary: '5-year academic & OCC field trajectory, editable Project Milestones list, Competencies cards & Shake Table lab copy.',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Experience Hero & Metrics',
        description: 'Top trajectory badge, headline, bio paragraph and CTAs.',
        fields: [
          { name: 'badge', label: 'Top Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent1', label: 'Gold Word 1', type: 'text' },
          { name: 'headlineMid', label: 'Middle Words', type: 'text' },
          { name: 'headlineAccent2', label: 'Gold Word 2', type: 'text' },
          { name: 'description', label: 'Summary Text', type: 'textarea' },
          { name: 'primaryCta', label: 'Primary CTA', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary CTA', type: 'text' }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · 5-Year Academic Trajectory (2021 – 2026)',
          headlineStart: 'A Dedicated Journey of',
          headlineAccent1: 'Academic',
          headlineMid: 'Excellence &',
          headlineAccent2: 'Field Engineering.',
          description: 'Five-year academic & field trajectory of Lemma Amensisa & ASTU SoCEA Civil Engineering Cohort. Fusing numerical structural mechanics with certified construction site practice.',
          primaryCta: 'INSPECT MILESTONES',
          secondaryCta: 'SEISMIC SHAKE TABLE'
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
        sectionKey: 'competencies',
        title: 'Core Engineering Competencies',
        description: '6 core engineering competencies displayed under Tab 3.',
        fields: [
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
          { name: 'connectLabel', label: 'Connect Button Text', type: 'text' }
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
          connectLabel: 'Connect With Us'
        }
      }
    ]
  },
  {
    pageKey: 'contact',
    num: '06',
    title: 'Contact',
    route: '/contact',
    summary: 'Contact hero banner, direct phone/email/campus/hours details, social links, inquiry form copy & estimator labels.',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Contact Page Hero',
        description: 'Top badge, headline, intro text & 3 availability KPI pills.',
        fields: [
          { name: 'badge', label: 'Top Pill Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent1', label: 'Accent Word', type: 'text' },
          { name: 'headlineEnd', label: 'Headline End', type: 'text' },
          { name: 'subtitle', label: 'Intro Description', type: 'textarea' }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · Direct Consultation & Inquiries',
          headlineStart: 'Contact Lemma.',
          headlineAccent1: 'ASTU',
          headlineEnd: 'Civil Engineering',
          subtitle: 'Connect directly with Lemma Amensisa & ASTU SoCEA Civil Engineering Team. Available for graduate roles, B.Sc. capstone collaborations, and structural site consultations across Ethiopia.'
        }
      },
      {
        sectionKey: 'channels',
        title: 'Direct Communication Hub & Map',
        description: 'Contact details shown on the left side of the Contact page.',
        fields: [
          { name: 'hubLabel', label: 'Hub Header Label', type: 'text' },
          { name: 'engineerName', label: 'Contact Name', type: 'text' },
          { name: 'statusLabel', label: 'Availability Status', type: 'text' },
          { name: 'phoneDisplay', label: 'Displayed Phone Numbers', type: 'text' },
          { name: 'phoneHref', label: 'Phone Dial Link (tel:+251...)', type: 'text' },
          { name: 'emailDisplay', label: 'Direct Email Address', type: 'text' },
          { name: 'campusTitle', label: 'Academic Department Title', type: 'text' },
          { name: 'campusSubtitle', label: 'Campus Address', type: 'text' },
          { name: 'hours', label: 'Consultation Hours', type: 'text' },
          { name: 'hoursNote', label: 'Hours Subnote', type: 'text' },
          { name: 'linkedinUrl', label: 'LinkedIn URL', type: 'text' },
          { name: 'telegramUrl', label: 'Telegram URL', type: 'text' }
        ],
        defaults: {
          hubLabel: 'Direct Communication Hub',
          engineerName: 'Lemma Amensisa',
          statusLabel: 'Available 2026',
          phoneDisplay: '+251 934 830 919 · 0934 830 919',
          phoneHref: '+251934830919',
          emailDisplay: 'lemmayezedlij21@gmail.com',
          campusTitle: 'ASTU SoCEA Main Campus',
          campusSubtitle: 'School of Civil Engineering & Architecture · Adama, Ethiopia',
          hours: 'Mon – Sat: 8:30 AM – 6:00 PM (EAT)',
          hoursNote: 'B.Sc. Thesis Defense & Project Collaborations',
          linkedinUrl: 'https://linkedin.com',
          telegramUrl: 'https://t.me/lemmaamensisa'
        }
      },
      {
        sectionKey: 'formHeader',
        title: 'Inquiry Form & Estimator Toggle',
        description: 'Form heading, subtitle & button labels.',
        fields: [
          { name: 'heading', label: 'Form Title', type: 'text' },
          { name: 'subtitle', label: 'Form Subtitle', type: 'text' },
          { name: 'submitLabel', label: 'Submit Button Label', type: 'text' },
          { name: 'estimatorClosedLabel', label: 'Open Estimator Button', type: 'text' },
          { name: 'estimatorOpenLabel', label: 'Close Estimator Button', type: 'text' }
        ],
        defaults: {
          heading: "We'd Love to Hear From You",
          subtitle: 'Fill in the form below and our team will respond within 24 hours.',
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
    summary: 'News, engineering blogs & research archive headings, intro copy & CTA. Manage individual blog/news articles in News & Blogs CMS.',
    relatedAdminPath: '/admin/insights',
    relatedAdminLabel: 'Manage News, Blogs & Research Articles',
    sections: [
      {
        sectionKey: 'hero',
        title: 'News & Blogs Archive Hero',
        description: 'Hero badge, headline, summary, archive label & action buttons.',
        fields: [
          { name: 'badge', label: 'Top Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent', label: 'Gold Word', type: 'text' },
          { name: 'headlineEnd', label: 'Headline Line 2', type: 'text' },
          { name: 'cardTitle', label: 'Archive Card Tag', type: 'text' },
          { name: 'cardBadge', label: 'Archive Card Badge', type: 'text' },
          { name: 'description', label: 'Intro Description', type: 'textarea' },
          { name: 'primaryCta', label: 'Primary CTA Text', type: 'text' },
          { name: 'secondaryCta', label: 'Secondary CTA Text', type: 'text' }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · 5th Year News, Blogs & Research Archive',
          headlineStart: 'Applied Research.',
          headlineAccent: 'News, Blogs',
          headlineEnd: '& Civil Engineering Analysis.',
          cardTitle: 'ASTU SoCEA News, Blogs & Research Archive',
          cardBadge: 'Open Access',
          description: 'Engineering news, field blog updates, laboratory soil testing notes, and code evaluations authored by ASTU 5th-Year Civil Engineering Brothers.',
          primaryCta: 'Explore News & Blogs',
          secondaryCta: 'Engineering Tools'
        }
      },
      {
        sectionKey: 'latestNews',
        title: 'News, Blogs & Insights Feed Header',
        description: 'Heading and CTA above the latest News & Blogs cards on the Home page (fed automatically from News, Blogs & Insights CMS).',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Gold Word', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Link Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU News, Blogs & Technical Dispatches',
          titlePrefix: 'Latest Field',
          titleAccent: 'News & Blogs.',
          subtitle: 'Recent ASTU capstone defense updates, OCC field supervision blogs, and EBCS technical notes authored by Lemma Amensisa & Brothers.',
          viewAllLabel: 'All News & Blogs'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'Advisory & Research CTA Banner',
        description: 'Closing banner below the News & Blogs grid.',
        fields: [
          { name: 'badge', label: 'Status Badge', type: 'text' },
          { name: 'headline', label: 'Banner Headline', type: 'text' },
          { name: 'description', label: 'Banner Copy', type: 'textarea' },
          { name: 'ctaLabel', label: 'Button Text', type: 'text' }
        ],
        defaults: {
          badge: 'Available for Technical Research & Advisory',
          headline: 'Applying Advanced Engineering Research to Real Infrastructure',
          description: 'Need finite element analysis, EBCS seismic checks, ERA road alignments, or soil stabilization advice from our ASTU 5th-year student cohort?',
          ctaLabel: 'Connect With Our Team'
        }
      }
    ]
  },
  {
    pageKey: 'resources',
    num: '08',
    title: 'Resources & Labs',
    route: '/resources',
    summary: 'Engineering toolkit hero, 6-module studio header & specifications banner. Manage downloadable files in Doc Resources CMS.',
    relatedAdminPath: '/admin/resources',
    relatedAdminLabel: 'Manage Downloadable Resource Documents',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Toolkit & Resources Hero',
        description: 'Hero badge, headline, and toolkit summary copy.',
        fields: [
          { name: 'badge', label: 'Top Pill Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent', label: 'Headline Highlight (Gold)', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · 5th Year Capstone Toolkit & Calculation Sheets',
          headlineStart: 'ASTU',
          headlineAccent: 'Engineering Toolkit.',
          description: 'Verified open engineering repository by Lemma Amensisa & ASTU SoCEA Civil Engineering Cohort. Capstone audit checklists, EBCS code calculation templates, and real-time interactive structural mechanics solvers.'
        }
      },
      {
        sectionKey: 'studioHeader',
        title: 'Computational Studio Header & Banner',
        description: 'Heading above the 6 live engineering modules and bottom collaboration banner.',
        fields: [
          { name: 'badge', label: 'Studio Pill Badge', type: 'text' },
          { name: 'titleAccent', label: 'Heading Highlight (Gold)', type: 'text' },
          { name: 'titleEnd', label: 'Heading Ending', type: 'text' },
          { name: 'subtitle', label: 'Studio Subtitle', type: 'textarea' },
          { name: 'ctaEyebrow', label: 'Banner Eyebrow', type: 'text' },
          { name: 'ctaHeadline', label: 'Banner Headline', type: 'text' },
          { name: 'ctaDescription', label: 'Banner Copy', type: 'textarea' }
        ],
        defaults: {
          badge: 'Computational Engineering Studio · 6 Live Modules',
          titleAccent: 'Interactive Structural',
          titleEnd: '& Code Compliance Studio.',
          subtitle: 'Explore beam mechanics, EBCS EN & ERA compliance audits, first-principles dynamic formulas, boundary-layer wind tunnel telemetry, and value engineering optimization in one unified workspace.',
          ctaEyebrow: 'Academic Collaboration & Capstones',
          ctaHeadline: 'Need Capstone Calculations, Soil Test Reviews, or Civil 3D Corridors?',
          ctaDescription: 'Our ASTU 5th-year graduating civil engineering team provides finite element analysis models, EBCS compliant calculation sheets, and AutoCAD Civil 3D highway drawings.'
        }
      }
    ]
  },
  {
    pageKey: 'testimonials',
    num: '09',
    title: 'Testimonials',
    route: '/testimonials',
    summary: 'Endorsements hero copy & recruitment CTA banner. Manage faculty/mentor reviews inside Client Reviews CMS.',
    relatedAdminPath: '/admin/testimonials',
    relatedAdminLabel: 'Manage Faculty & Industry Endorsements',
    sections: [
      {
        sectionKey: 'hero',
        title: 'Testimonials Hero Copy',
        description: 'Top badge, headline and endorsement intro paragraph.',
        fields: [
          { name: 'badge', label: 'Top Rating Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent1', label: 'Gold Word 1', type: 'text' },
          { name: 'headlineEnd', label: 'Headline End', type: 'text' },
          { name: 'description', label: 'Intro Description', type: 'textarea' }
        ],
        defaults: {
          badge: '5.0 ★ Rating · ASTU Faculty & Industry Endorsements',
          headlineStart: 'Validated by',
          headlineAccent1: 'ASTU Faculty',
          headlineEnd: '& Infrastructure Leaders.',
          description: 'Verified industry & academic endorsements for Lemma Amensisa & ASTU SoCEA Civil Engineering Cohort. Evaluations by university professors, structural consultants, and highway contractors.'
        }
      },
      {
        sectionKey: 'latestNews',
        title: 'News, Blogs & Insights Feed Header',
        description: 'Heading and CTA above the latest News & Blogs cards on the Home page (fed automatically from News, Blogs & Insights CMS).',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Gold Word', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Link Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU News, Blogs & Technical Dispatches',
          titlePrefix: 'Latest Field',
          titleAccent: 'News & Blogs.',
          subtitle: 'Recent ASTU capstone defense updates, OCC field supervision blogs, and EBCS technical notes authored by Lemma Amensisa & Brothers.',
          viewAllLabel: 'All News & Blogs'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'Collaboration Banner',
        description: 'Bottom banner on Testimonials page.',
        fields: [
          { name: 'eyebrow', label: 'Eyebrow', type: 'text' },
          { name: 'headline', label: 'Headline', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' }
        ],
        defaults: {
          eyebrow: 'Academic Collaboration & Careers',
          headline: 'Collaborate with Our ASTU Civil Engineering Cohort',
          description: 'Whether you represent an engineering consultancy seeking top graduating talent or a project team needing capstone modeling, Lemma and the brothers are ready to contribute.'
        }
      }
    ]
  },
  {
    pageKey: 'faq',
    num: '10',
    title: 'Technical FAQs',
    route: '/faq',
    summary: 'FAQ advisory hero copy & glossary bottom CTA. Manage individual FAQ items inside Technical FAQs CMS.',
    relatedAdminPath: '/admin/faqs',
    relatedAdminLabel: 'Manage Questions & Answers',
    sections: [
      {
        sectionKey: 'hero',
        title: 'FAQ Advisory Hero',
        description: 'Top badge, headline and narrative paragraph.',
        fields: [
          { name: 'badge', label: 'Top Pill Badge', type: 'text' },
          { name: 'headlineStart', label: 'Headline Start', type: 'text' },
          { name: 'headlineAccent', label: 'Gold Word', type: 'text' },
          { name: 'headlineEnd', label: 'Headline Line 2', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' }
        ],
        defaults: {
          badge: 'ASTU Civil Engineering · 5th Year Capstone & Academic Inquiry FAQ',
          headlineStart: 'Demystifying Physics.',
          headlineAccent: 'Clarity',
          headlineEnd: 'on Codes & ASTU Civil.',
          description: 'Comprehensive technical advisory and academic inquiry guide by Lemma Amensisa & ASTU SoCEA Civil Engineering Cohort. Unpacking Ethiopian building code standards, finite element methodologies, and post-graduation recruitment.'
        }
      },
      {
        sectionKey: 'latestNews',
        title: 'News, Blogs & Insights Feed Header',
        description: 'Heading and CTA above the latest News & Blogs cards on the Home page (fed automatically from News, Blogs & Insights CMS).',
        fields: [
          { name: 'eyebrow', label: 'Section Eyebrow', type: 'text' },
          { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
          { name: 'titleAccent', label: 'Heading Gold Word', type: 'text' },
          { name: 'subtitle', label: 'Section Subtitle', type: 'textarea' },
          { name: 'viewAllLabel', label: 'View All Link Label', type: 'text' }
        ],
        defaults: {
          eyebrow: 'ASTU News, Blogs & Technical Dispatches',
          titlePrefix: 'Latest Field',
          titleAccent: 'News & Blogs.',
          subtitle: 'Recent ASTU capstone defense updates, OCC field supervision blogs, and EBCS technical notes authored by Lemma Amensisa & Brothers.',
          viewAllLabel: 'All News & Blogs'
        }
      },
      {
        sectionKey: 'ctaBanner',
        title: 'FAQ Closing CTA Banner',
        description: 'Bottom consultation callout on FAQ page.',
        fields: [
          { name: 'eyebrow', label: 'Eyebrow Label', type: 'text' },
          { name: 'headline', label: 'Banner Headline', type: 'text' },
          { name: 'description', label: 'Banner Description', type: 'textarea' }
        ],
        defaults: {
          eyebrow: 'Academic Collaboration & Careers',
          headline: 'Have a Question for Our ASTU Civil Engineering Cohort?',
          description: 'Whether inquiring about our capstone structural calculation models, highway route designs, or career recruitment opportunities, reach out directly to Lemma and the brothers.'
        }
      }
    ]
  }
];

export const getDefaultSectionData = (pageKey, sectionKey) => {
  const page = PAGE_CMS_CONFIG.find((p) => p.pageKey === pageKey);
  const section = page?.sections.find((s) => s.sectionKey === sectionKey);
  return section?.defaults || {};
};
