export const LABS_PAGE_SCHEMA = {
  pageKey: 'labs',
  num: '11',
  title: '3D Cards & Labs',
  route: '/resources#beam-solver',
  summary: 'Floating 3D Hero Cards, Load Path Simulator, CAD Blueprint Inspector, Scope Estimator, Code Matrix, Principles Lab, Seismic Shake Table, Wind Tunnel, Capstone Seal & Engineering Glossary.',
  sections: [
    {
      sectionKey: 'heroCards3d',
      title: 'Floating 3D Hero Cards',
      description: 'The 4 draggable glassmorphic 3D structural cards with formulas, codes & photography.',
      fields: [
        { name: 'badgeChip', label: 'Top-Left Move Chip', type: 'text' },
        { name: 'verifiedStamp', label: 'Bottom-Right Verify Stamp', type: 'text' },
        { name: 'resetLabel', label: 'Reset Space Button Text', type: 'text' },
        {
          name: 'cards',
          label: '3D Showcase Cards',
          type: 'array',
          itemLabel: '3D Card',
          newItem: {
            id: 'card-new',
            title: 'New Structural Element',
            project: 'ASTU Engineering Study',
            tag: 'EBCS CODE',
            code: 'EBCS EN 1992',
            metric: 'DESIGN PASS',
            formula: 'M_Ed ≤ M_Rd',
            image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80'
          },
          subfields: [
            { name: 'title', label: 'Element Title', type: 'text' },
            { name: 'project', label: 'Project Name', type: 'text' },
            { name: 'tag', label: 'Upper Right Tag', type: 'text' },
            { name: 'code', label: 'Governing Code', type: 'text' },
            { name: 'metric', label: 'Pass Metric', type: 'text' },
            { name: 'formula', label: 'Formula', type: 'text' },
            { name: 'image', label: 'Card Image', type: 'image' }
          ]
        }
      ],
      defaults: {
        badgeChip: 'INTERACTIVE 3D',
        verifiedStamp: 'EBCS VERIFIED',
        resetLabel: 'Reset 3D Space',
        cards: [
          {
            id: 'tower',
            title: 'B+G+10 RC Dual Frame Core',
            project: 'Adama CBD Capstone Tower',
            tag: 'ELEVATION +42M · ASTU SoCEA',
            code: 'EBCS EN 1998 / EBCS EN 1992',
            metric: 'RIFT VALLEY SEISMIC ZONE 4 PASS',
            formula: 'V_Ed ≤ V_Rd,c + V_Rd,s',
            image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80'
          },
          {
            id: 'bridge',
            title: 'Prestressed Concrete Girder Deck',
            project: 'Awash River Highway Bridge',
            tag: 'SPAN 85M · ERA STANDARD',
            code: 'ERA BRIDGE MANUAL / SAP2000',
            metric: 'HEAVY TRUCK AXLE HL-93 PASS',
            formula: 'σ_top ≤ 0.45 f_ck(t)',
            image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80'
          },
          {
            id: 'steel',
            title: 'Highway Geometric Corridor',
            project: 'Adama-Wonji Express Link',
            tag: 'LENGTH 14.8 KM · CIVIL 3D',
            code: 'ERA GEOMETRIC MANUAL DC6',
            metric: 'MASS-HAUL BALANCED · 90 KM/H',
            formula: 'R_min = V² / [127(e + f)]',
            image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80'
          },
          {
            id: 'damper',
            title: 'Expansive Clay Foundation Pad',
            project: 'Rift Soil Stabilization',
            tag: 'FSI 85% · CHEMICAL LIME',
            code: 'EBCS EN 1997 GEOTECHNICAL',
            metric: 'ALLOWABLE BEARING: 220 KPA',
            formula: 'q_ult = c·N_c + q·N_q + 0.5γB·N_γ',
            image: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&q=80'
          }
        ]
      }
    },
    {
      sectionKey: 'loadPathLab',
      title: 'Home Load Path Simulator',
      description: 'Titles, elevation diagram captions & solver stamps for the Interactive Load Path & Drift Mechanics lab.',
      fields: [
        { name: 'eyebrow', label: 'Top Badge', type: 'text' },
        { name: 'title', label: 'Simulator Title', type: 'text' },
        { name: 'subtitle', label: 'Simulator Subtitle', type: 'textarea' },
        { name: 'elevationLabel', label: 'Elevation Left Tag', type: 'text' },
        { name: 'buildingSpec', label: 'Building Height Spec', type: 'text' },
        { name: 'solverModel', label: 'Footer Solver Note', type: 'text' },
        { name: 'verifyStamp', label: 'Verification Stamp', type: 'text' }
      ],
      defaults: {
        eyebrow: 'Interactive Structural Finite Element Simulator',
        title: 'Structural Load Path & Drift Mechanics',
        subtitle: 'Simulate force vector distribution, lateral drift resistance, and energy dissipation on a 52-story dual-core outrigger skyscraper model in real-time.',
        elevationLabel: 'ELEVATION SECTION: TOWER CORE',
        buildingSpec: 'H = 215m · 52 STORIES',
        solverModel: 'FEA Solver Model: ETABS v21 / SAP2000 Non-Linear Dynamic Engine',
        verifyStamp: '✦ ASTU SoCEA VERIFIED · Class of 2026'
      }
    },
    {
      sectionKey: 'blueprintInspector',
      title: 'CAD Blueprint Inspector & 4 Nodes',
      description: 'Inspector heading, render image, drawing sheet stamp & all 4 clickable hotspot nodes.',
      fields: [
        { name: 'eyebrow', label: 'Badge Label', type: 'text' },
        { name: 'title', label: 'Inspector Title', type: 'text' },
        { name: 'subtitle', label: 'Inspector Subtitle', type: 'textarea' },
        { name: 'renderImage', label: 'Layer 1 Architectural Image', type: 'image' },
        { name: 'drawingNumber', label: 'Sheet Number Stamp', type: 'text' },
        { name: 'scaleText', label: 'Scale Text', type: 'text' },
        { name: 'sealText', label: 'ASTU Seal Label', type: 'text' },
        { name: 'verifiedTag', label: 'Code Verified Badge', type: 'text' },
        {
          name: 'hotspots',
          label: 'Inspection Nodes (Hotspots)',
          type: 'array',
          itemLabel: 'Hotspot Node',
          newItem: {
            id: 5,
            x: '50%',
            y: '45%',
            title: 'New Inspection Node',
            spec: 'C30/37 RC Member',
            code: 'EBCS EN 1992',
            description: 'Structural member verification note.',
            stressRatio: '0.65 (PASS)',
            capacity: '15,000 kN Resistance'
          },
          subfields: [
            { name: 'x', label: 'X Position (%)', type: 'text' },
            { name: 'y', label: 'Y Position (%)', type: 'text' },
            { name: 'title', label: 'Node Title', type: 'text' },
            { name: 'spec', label: 'Material Spec', type: 'text' },
            { name: 'code', label: 'Compliance Code', type: 'text' },
            { name: 'description', label: 'Engineering Description', type: 'textarea' },
            { name: 'stressRatio', label: 'Stress Ratio Badge', type: 'text' },
            { name: 'capacity', label: 'Design Capacity', type: 'text' }
          ]
        }
      ],
      defaults: {
        eyebrow: 'Multi-Layer Engineering Drawing Inspector',
        title: 'CAD Elevation & Stress Layer Discretization',
        subtitle: 'Toggle between architectural render, structural FEA wireframe, and rebar post-tensioning placement.',
        renderImage: 'https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&q=80',
        drawingNumber: 'DRAWING: S-104 (SCHEMATIC ELEVATION)',
        scaleText: 'SCALE: 1:500',
        sealText: 'ASTU SoCEA Capstone Detail',
        verifiedTag: 'EBCS EN VERIFIED',
        hotspots: [
          {
            id: 1,
            x: '50%',
            y: '35%',
            title: 'Dual System RC Coupled Shear Wall (L8)',
            spec: 'C30/37 Concrete & S500 Rebar (EBCS EN 1992)',
            code: 'EBCS EN 1998 Section 5.4 / Dual System',
            description: 'Couples the central RC shear wall core to perimeter portal frames, reversing bending moments and dissipating seismic base shear across the Rift Valley tectonic axis.',
            stressRatio: '0.74 (PASS)',
            capacity: '28,000 kN Shear Resistance'
          },
          {
            id: 2,
            x: '50%',
            y: '58%',
            title: 'Ductile Moment-Resisting Beam-Column Joints',
            spec: '135° Seismic Confinement Ties (Φ10 @ 100mm)',
            code: 'EBCS EN 1998 Ductility Class Medium (DCM)',
            description: 'Provides rotational ductility and confines column concrete core against high seismic axial loads, ensuring a strong-column weak-beam hierarchy.',
            stressRatio: '0.62 (PASS)',
            capacity: 'High Ductility Class DCM Compliance'
          },
          {
            id: 3,
            x: '30%',
            y: '72%',
            title: 'Reinforced Concrete Solid Two-Way Slab',
            spec: '200mm Thickness with Ribbed Grade 60 Rebar',
            code: 'EBCS EN 1992-1-1 Serviceability Deflection',
            description: 'Cast-in-place two-way solid slab with top and bottom reinforcement meshes, maintaining rigid diaphragm behavior under horizontal wind and earthquake loads.',
            stressRatio: '0.68 (PASS)',
            capacity: 'Deflection Limit: L/250 (Calculated: L/480)'
          },
          {
            id: 4,
            x: '50%',
            y: '90%',
            title: 'Dense Stratum Footing with Grade Tie Beams',
            spec: 'Reinforced Concrete Pad Footing (3.2m x 3.2m)',
            code: 'EBCS EN 1997 Geotechnical Standard',
            description: 'Isolated pad footings seated onto dense volcanic agglomerate / ignimbrite strata with strap beams to resist differential settlement in expansive soil.',
            stressRatio: '0.55 (PASS)',
            capacity: '220 kPa Allowable Ground Bearing'
          }
        ]
      }
    },
    {
      sectionKey: 'scopeEstimator',
      title: 'Scope & Deliverables Estimator (Contact)',
      description: 'Estimator title, engine stamp, apply button & all 4 structural archetypes.',
      fields: [
        { name: 'badge', label: 'Top Badge', type: 'text' },
        { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
        { name: 'titleAccent', label: 'Gold Word', type: 'text' },
        { name: 'titleSuffix', label: 'Heading End', type: 'text' },
        { name: 'subtitle', label: 'Estimator Subtitle', type: 'textarea' },
        { name: 'engineBadge', label: 'Calc Engine Stamp', type: 'text' },
        { name: 'applyLabel', label: 'Apply Scope Button Text', type: 'text' },
        { name: 'applyNote', label: 'Helper Note Below Button', type: 'text' },
        {
          name: 'archetypes',
          label: 'Structural Archetype Presets',
          type: 'array',
          itemLabel: 'Archetype',
          newItem: {
            id: 'high-rise',
            name: 'New Building Archetype',
            desc: 'Structural system description.',
            defaultStories: '6',
            defaultArea: '45000'
          },
          subfields: [
            { name: 'id', label: 'Preset Key (high-rise/bridge/highway/foundation)', type: 'text' },
            { name: 'name', label: 'Archetype Title', type: 'text' },
            { name: 'desc', label: 'Description', type: 'textarea' },
            { name: 'defaultStories', label: 'Default Stories', type: 'text' },
            { name: 'defaultArea', label: 'Default Area (sq ft)', type: 'text' }
          ]
        }
      ],
      defaults: {
        badge: 'ASTU Capstone Feasibility Telemetry',
        titlePrefix: 'Civil Engineering Scope &',
        titleAccent: 'Deliverables',
        titleSuffix: 'Estimator',
        subtitle: 'Configure your project parameters to estimate calculation package volume, CAD/BIM drawing sheets, design timeline, and material optimization per Ethiopian standards.',
        engineBadge: 'EBCS EN / ERA 2024',
        applyLabel: 'Apply Scope to Inquiry Brief',
        applyNote: 'Populates your parameters directly into the confidential inquiry form below.',
        archetypes: [
          {
            id: 'high-rise',
            name: 'Multi-Story RC Frame (B+G+10)',
            desc: 'Commercial & residential towers requiring ETABS 3D lateral shear wall and EBCS EN 1998 seismic analysis.',
            defaultStories: '11',
            defaultArea: '85000'
          },
          {
            id: 'bridge',
            name: 'Awash River Highway Bridge',
            desc: 'Prestressed concrete girder / continuous RC deck slab over river gorges per ERA Bridge Design Manual.',
            defaultStories: '1',
            defaultArea: '45000'
          },
          {
            id: 'highway',
            name: 'ERA Highway Alignment',
            desc: 'AutoCAD Civil 3D geometric corridor, super-elevation, and earthwork mass-haul balancing.',
            defaultStories: '1',
            defaultArea: '120000'
          },
          {
            id: 'foundation',
            name: 'Expansive Soil Foundation',
            desc: 'Isolated footings with stiffened strap beams over active black cotton clay formations in Adama.',
            defaultStories: '5',
            defaultArea: '35000'
          }
        ]
      }
    },
    {
      sectionKey: 'principlesMatrix',
      title: 'Structural Principles & Code Matrix',
      description: 'First-principles matrix header, mandate stamp & all 4 editable principles with formulas & metrics.',
      fields: [
        { name: 'eyebrow', label: 'Eyebrow Label', type: 'text' },
        { name: 'titlePrefix', label: 'Title Start', type: 'text' },
        { name: 'titleAccent', label: 'Title Gold Word', type: 'text' },
        { name: 'subtitle', label: 'Subtitle Text', type: 'textarea' },
        { name: 'mandateSpec', label: 'Right Code Mandate Stamp', type: 'text' },
        {
          name: 'principles',
          label: 'Engineering Principles',
          type: 'array',
          itemLabel: 'Principle',
          newItem: {
            id: 'seismic',
            title: 'New Design Principle',
            code: 'EBCS EN 1992',
            summary: 'Principle overview.',
            formula: 'M_Ed ≤ M_Rd',
            formulaDesc: 'Limit state verification equation.',
            detailsText: 'Practical application step 1|Practical application step 2|Practical application step 3',
            metric1Label: 'Limit Check',
            metric1Value: 'PASS',
            metric2Label: 'Safety Factor',
            metric2Value: '1.50',
            metric3Label: 'Standard',
            metric3Value: 'EBCS EN'
          },
          subfields: [
            { name: 'id', label: 'Tab ID (seismic/wind/carbon/collapse)', type: 'text' },
            { name: 'title', label: 'Principle Title', type: 'text' },
            { name: 'code', label: 'Governing Code', type: 'text' },
            { name: 'summary', label: 'Summary', type: 'textarea' },
            { name: 'formula', label: 'Formula String', type: 'text' },
            { name: 'formulaDesc', label: 'Formula Description', type: 'textarea' },
            { name: 'detailsText', label: 'Practical Details (separated by |)', type: 'textarea' },
            { name: 'metric1Label', label: 'Metric 1 Label', type: 'text' },
            { name: 'metric1Value', label: 'Metric 1 Value', type: 'text' },
            { name: 'metric2Label', label: 'Metric 2 Label', type: 'text' },
            { name: 'metric2Value', label: 'Metric 2 Value', type: 'text' },
            { name: 'metric3Label', label: 'Metric 3 Label', type: 'text' },
            { name: 'metric3Value', label: 'Metric 3 Value', type: 'text' }
          ]
        }
      ],
      defaults: {
        eyebrow: 'Core Mathematical & Mechanical Standards',
        titlePrefix: 'Structural Design Principles &',
        titleAccent: 'Code Matrix',
        subtitle: 'The mathematical, physics-based frameworks governing our structural calculations, nonlinear dynamic simulations, and carbon footprint reduction models.',
        mandateSpec: 'EBCS EN / ASCE 7 / AISC / ACI',
        principles: [
          {
            id: 'seismic',
            title: 'Seismic Ductility & Capacity Design',
            code: 'EBCS EN 1998 / ASCE 7-22',
            summary: 'Ductile fuse mechanisms isolate inelastic deformations away from gravity load columns.',
            formula: 'V_b = C_s · W = [ S_DS / (R / I_e) ] · W',
            formulaDesc: 'Equivalent Lateral Force (ELF) base shear formulation balancing ductility R with structural importance Ie.',
            detailsText: 'Capacity design: Weak-beam, strong-column design ensuring flexural yielding occurs in beams before column hinges.|Nonlinear dynamic time-history response checks using synthetic and recorded earthquake ground motion ensembles.|Buckling-Restrained Braced Frames (BRBF) providing symmetrical tension and compression yield loops with high damping.',
            metric1Label: 'Max Story Drift Limit',
            metric1Value: 'Δ ≤ 0.015 - 0.020 h',
            metric2Label: 'Ductility Factor (R)',
            metric2Value: 'R = 8.0 (SMF)',
            metric3Label: 'Damping Ratio (ξ)',
            metric3Value: '2.5% - 5.0% Crit.'
          },
          {
            id: 'wind',
            title: 'Wind Aerodynamics & Occupant Comfort',
            code: 'ASCE 7-22 / ISO 10137',
            summary: 'Dynamic response mitigation against vortex shedding, cross-wind oscillations, and torsional drift.',
            formula: 'a_peak = g_p · σ_a ≤ 15 - 18 milli-g',
            formulaDesc: 'Peak lateral acceleration comfort threshold for occupants under 10-year return period wind events.',
            detailsText: 'High-frequency force balance (HFFB) and aeroelastic wind tunnel testing coupled with ETABS finite element models.|Aerodynamic sculpting: Corner radius chamfers and porosity slots to disorganize vortex shedding frequencies.|Tuned mass damper (TMD) or distributed sloshing dampers to suppress resonant first-mode accelerations.',
            metric1Label: '10-Yr Peak Accel.',
            metric1Value: '< 15 milli-g',
            metric2Label: 'Building Drift Limit',
            metric2Value: 'H / 450 to H / 600',
            metric3Label: 'Wind Tunnel Return',
            metric3Value: '3,000-Yr MRI'
          },
          {
            id: 'carbon',
            title: 'Low-Carbon Sizing & Post-Tensioning',
            code: 'ACI 318-19 / EC3',
            summary: 'Material minimization through post-tensioned spans and high-volume slag / fly-ash cementitious binders.',
            formula: 'P/A ± (P · e) / S ± M_ext / S ≥ f_allowable',
            formulaDesc: 'Internal prestress pre-compression eliminating tensile cracks and reducing net slab thickness by 25%.',
            detailsText: 'Unbonded and bonded post-tensioned two-way slab systems minimizing concrete self-weight and column sizes.|High-volume supplementary cementitious materials (SCM) replacing 40-50% of Portland cement with ground slag.|Structural embodied carbon benchmarking using Environmental Product Declarations (EPDs) via EC3 methodology.',
            metric1Label: 'Slab Thickness Cut',
            metric1Value: '-22% Depth',
            metric2Label: 'Embodied Carbon',
            metric2Value: '-35% CO₂e',
            metric3Label: 'Strand Yield (fpy)',
            metric3Value: '270 ksi Low-Rel.'
          },
          {
            id: 'collapse',
            title: 'Progressive Collapse & Redundancy',
            code: 'DoD UFC 4-023-03 / GSA',
            summary: 'Alternate Load Path Method (APM) guaranteeing bridge-over capability during sudden column loss.',
            formula: 'D_demand / C_capacity ≤ m  (Nonlinear Static APM)',
            formulaDesc: 'Inelastic demand-to-capacity verification under sudden instantaneous loss of perimeter load-bearing columns.',
            detailsText: 'Catastrophic fault tolerance: Exterior perimeter columns can fail without triggering disproportionate collapse.|Catenary action in floor slabs mobilized via continuous perimeter tie reinforcement and mechanical splices.|Overstrength factor Ω0 = 2.5 applied to all primary transfer girders and cantilever outriggers.',
            metric1Label: 'Overstrength (Ω0)',
            metric1Value: '2.5 to 3.0',
            metric2Label: 'Tie Steel Integrity',
            metric2Value: 'Continuous 100%',
            metric3Label: 'Redundancy Factor (ρ)',
            metric3Value: 'ρ = 1.0 (No Penalty)'
          }
        ]
      }
    },
    {
      sectionKey: 'codeMatrix',
      title: 'EBCS & ERA Compliance Auditor',
      description: 'Headers & certification stamps for CodeComplianceMatrix.',
      fields: [
        { name: 'badge', label: 'Top Badge', type: 'text' },
        { name: 'titlePrefix', label: 'Heading Start', type: 'text' },
        { name: 'titleAccent', label: 'Heading Gold Word', type: 'text' },
        { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
        { name: 'auditStatusText', label: 'Audit Status Badge', type: 'text' },
        { name: 'verifiedStamp', label: 'ASTU Verification Stamp', type: 'text' }
      ],
      defaults: {
        badge: 'Regulatory Building Code & ERA Compliance Matrix',
        titlePrefix: 'EBCS EN & ERA',
        titleAccent: 'Compliance Auditor',
        subtitle: 'Audit structural and infrastructure parameters against EBCS EN 1998, EBCS EN 1992, ERA 2024, and EBCS EN 1997 standards',
        auditStatusText: '100% Code Verified',
        verifiedStamp: 'ASTU SoCEA Verified · Class of 2026'
      }
    },
    {
      sectionKey: 'beamSolver',
      title: 'Beam Shear, Moment & Deflection Solver',
      description: 'Header, subtitle & code footer of the interactive Euler-Bernoulli solver.',
      fields: [
        { name: 'eyebrow', label: 'Top Label', type: 'text' },
        { name: 'titlePrefix', label: 'Title Prefix', type: 'text' },
        { name: 'titleAccent', label: 'Gold Word', type: 'text' },
        { name: 'titleSuffix', label: 'Title End', type: 'text' },
        { name: 'subtitle', label: 'Description', type: 'textarea' },
        { name: 'footerFormula', label: 'Footer Formula Label', type: 'text' },
        { name: 'footerSpec', label: 'Footer Code Spec', type: 'text' }
      ],
      defaults: {
        eyebrow: 'Interactive Euler-Bernoulli Structural Mechanics Solver',
        titlePrefix: 'Beam Shear (V), Bending Moment (M) &',
        titleAccent: 'Deflection (Δ)',
        titleSuffix: 'Laboratory',
        subtitle: 'Real-time finite element matrix solver for indeterminate and determinate structural framing spans. Adjust loads, boundary conditions, and cross-section profiles to inspect live internal stresses.',
        footerFormula: 'Euler-Bernoulli Elastic Formulation: EI · (d⁴w / dx⁴) = q(x)',
        footerSpec: 'AISC 360-22 SPECIFICATION FOR STRUCTURAL STEEL BUILDINGS · CHAPTER F & L'
      }
    },
    {
      sectionKey: 'valueCalculator',
      title: 'Value Engineering & Carbon Estimator',
      description: 'Headers & bottom review CTA inside ValueEngineeringCalculator.',
      fields: [
        { name: 'badge', label: 'Badge Label', type: 'text' },
        { name: 'title', label: 'Calculator Title', type: 'text' },
        { name: 'subtitle', label: 'Calculator Subtitle', type: 'textarea' },
        { name: 'savingsDesc', label: 'Savings Note Paragraph', type: 'textarea' },
        { name: 'ctaHeadline', label: 'CTA Headline', type: 'text' },
        { name: 'ctaSubtitle', label: 'CTA Subtitle', type: 'text' },
        { name: 'ctaButton', label: 'Button Label', type: 'text' },
        { name: 'ctaPath', label: 'Button Link / Route', type: 'text' }
      ],
      defaults: {
        badge: 'Value Engineering & Carbon Optimization Matrix',
        title: 'Structural Capital & Carbon Estimator',
        subtitle: 'Calculate estimated material reduction, cost savings, and embodied carbon offsets through advanced FEA optimization',
        savingsDesc: 'Achieved through member slenderness optimization, post-tensioned tendon layout, and finite element stress redistribution.',
        ctaHeadline: 'Want a Capstone Quantity & Value Engineering Review?',
        ctaSubtitle: 'Consult with our ASTU 5th-year student cohort for independent rebar tonnage and concrete volume audit.',
        ctaButton: 'Connect With Brothers',
        ctaPath: '/contact#contact-form'
      }
    },
    {
      sectionKey: 'shakeTable',
      title: 'Seismic Shake Table Simulator',
      description: 'Headers, tower spec & FEMA validation stamp for the Seismic Shake Table lab.',
      fields: [
        { name: 'eyebrow', label: 'Top Label', type: 'text' },
        { name: 'titlePrefix', label: 'Title Start', type: 'text' },
        { name: 'titleAccent', label: 'Gold Word', type: 'text' },
        { name: 'titleSuffix', label: 'Title End', type: 'text' },
        { name: 'subtitle', label: 'Subtitle Text', type: 'textarea' },
        { name: 'towerSpec', label: 'Tower Spec Label', type: 'text' },
        { name: 'validationLeft', label: 'Validation Badge', type: 'text' },
        { name: 'validationRight', label: 'Code Chapter Tag', type: 'text' }
      ],
      defaults: {
        eyebrow: 'Non-Linear Response History Analysis (NLRHA)',
        titlePrefix: 'Earthquake Shake Table &',
        titleAccent: 'Seismic Dissipation',
        titleSuffix: 'Simulator',
        subtitle: 'Test a 40-story structural tower against recorded earthquake accelerograms. Evaluate the dramatic energy dissipation achieved through base isolation, viscous dampers, and tuned mass dampers.',
        towerSpec: 'Tower H = 160m (40 Stories) · T₁ = 2.45s',
        validationLeft: 'FEMA P-58 Validated',
        validationRight: 'ASCE 7-22 CHAPTER 17 & 18'
      }
    },
    {
      sectionKey: 'windTunnel',
      title: 'Wind Tunnel Simulator (BLWT)',
      description: 'Wind tunnel title, subtitle, ASCE tag & comfort criteria description.',
      fields: [
        { name: 'eyebrow', label: 'Eyebrow Label', type: 'text' },
        { name: 'titlePrefix', label: 'Title Start', type: 'text' },
        { name: 'titleAccent', label: 'Gold Word', type: 'text' },
        { name: 'titleSuffix', label: 'Title End', type: 'text' },
        { name: 'subtitle', label: 'Subtitle Text', type: 'textarea' },
        { name: 'codeRef', label: 'Code Reference Tag', type: 'text' },
        { name: 'comfortNote', label: 'Comfort Criteria Description', type: 'textarea' },
        { name: 'footerStamp', label: 'Footer Tunnel Stamp', type: 'text' }
      ],
      defaults: {
        eyebrow: 'Boundary Layer Wind Tunnel Laboratory (BLWT)',
        titlePrefix: 'High-Rise Wind Aerodynamics &',
        titleAccent: 'Vortex Shedding',
        titleSuffix: 'Simulator',
        subtitle: 'Simulate aerodynamic wind flow past skyscraper geometries. Evaluate boundary layer separation, across-wind lock-in frequencies, and ISO 10137 occupant acceleration limits.',
        codeRef: 'ASCE 7-22 CHAPTER 31',
        comfortNote: 'Wind turbulence causes upper stories to sway. ISO 10137 mandates peak horizontal acceleration remain under 15 milli-g to prevent occupant nausea.',
        footerStamp: 'ETABS & RWDI TUNNEL VERIFIED'
      }
    },
    {
      sectionKey: 'pePortal',
      title: 'ASTU Capstone Verification Certificate',
      description: 'Headers, standing badges, formal certificate wording & official stamp text.',
      fields: [
        { name: 'eyebrow', label: 'Top Portal Label', type: 'text' },
        { name: 'title', label: 'Portal Heading', type: 'text' },
        { name: 'subtitle', label: 'Portal Description', type: 'textarea' },
        { name: 'standing1Label', label: 'Badge 1 Label', type: 'text' },
        { name: 'standing1Value', label: 'Badge 1 Value', type: 'text' },
        { name: 'standing2Label', label: 'Badge 2 Label', type: 'text' },
        { name: 'standing2Value', label: 'Badge 2 Value', type: 'text' },
        { name: 'universityHeader', label: 'Certificate Top University Line', type: 'text' },
        { name: 'certificateTitle', label: 'Certificate Heading', type: 'text' },
        { name: 'issuedLine', label: 'Issued Jurisdiction Line', type: 'text' },
        { name: 'attestationQuote', label: 'Certificate Attestation Paragraph', type: 'textarea' },
        { name: 'signerName', label: 'Signer Team Name', type: 'text' },
        { name: 'signerRole', label: 'Signer Role', type: 'text' },
        { name: 'signerOrg', label: 'Signer Institution', type: 'text' },
        { name: 'sealLine1', label: 'Round Seal Curved Top Text', type: 'text' },
        { name: 'sealLine2', label: 'Round Seal Center Bold Name', type: 'text' },
        { name: 'sealLine3', label: 'Round Seal Middle Line', type: 'text' },
        { name: 'sealLine4', label: 'Round Seal Bottom Line', type: 'text' },
        { name: 'defenseBoardStamp', label: 'Bottom Right Defense Stamp', type: 'text' }
      ],
      defaults: {
        eyebrow: 'ASTU SoCEA Capstone & Academic Verification Portal',
        title: 'Official ASTU 5th Year Civil Engineering Verification System',
        subtitle: 'Verify 5th-year graduating civil engineering status, B.Sc. capstone project defense eligibility, and technical compliance with Ethiopian Building Code Standards (EBCS) and ERA manuals.',
        standing1Label: 'ASTU SoCEA',
        standing1Value: '5TH YEAR B.SC. · CANDIDATE',
        standing2Label: 'Class of 2026',
        standing2Value: 'DEFENSE READY · VERIFIED',
        universityHeader: 'ADAMA SCIENCE AND TECHNOLOGY UNIVERSITY · SCHOOL OF CIVIL ENGINEERING & ARCHITECTURE',
        certificateTitle: 'Certificate of Capstone Structural Verification',
        issuedLine: 'Issued Under Jurisdiction of ASTU SoCEA Department of Civil Engineering · Adama, Ethiopia',
        attestationQuote: '"This certifies that the structural analysis, finite element mathematical modeling, geotechnical soil investigations, and construction documentation for the specified project have been conducted by Lemma Amensisa & fellow 5th-year engineering brothers in rigorous accordance with Ethiopian standards (EBCS & ERA) under academic faculty supervision."',
        signerName: 'Lemma Amensisa & Brothers',
        signerRole: '5th Year Civil Engineering Candidates',
        signerOrg: 'ASTU SoCEA · Adama Science & Tech Univ.',
        sealLine1: 'ASTU CIVIL ENG · 5TH YR',
        sealLine2: 'LEMMA AMENSISA',
        sealLine3: 'ASTU / SoCEA',
        sealLine4: 'CLASS OF 2026',
        defenseBoardStamp: 'VERIFIED BY ASTU SOCEA ACADEMIC DEFENSE BOARD'
      }
    },
    {
      sectionKey: 'glossary',
      title: 'Engineering Glossary & 8 Terms',
      description: 'Glossary headers & all 8 editable Ethiopian civil engineering technical terms & formulas.',
      fields: [
        { name: 'eyebrow', label: 'Eyebrow Label', type: 'text' },
        { name: 'titlePrefix', label: 'Title Start', type: 'text' },
        { name: 'titleAccent', label: 'Gold Word', type: 'text' },
        { name: 'titleSuffix', label: 'Title End', type: 'text' },
        { name: 'subtitle', label: 'Subtitle Text', type: 'textarea' },
        { name: 'footerLeft', label: 'Footer Standards Note', type: 'text' },
        { name: 'footerRight', label: 'Footer Brotherhood Stamp', type: 'text' },
        {
          name: 'items',
          label: 'Glossary Terms & Formulas',
          type: 'array',
          itemLabel: 'Glossary Term',
          newItem: {
            term: 'New Structural Concept',
            category: 'Seismic Dynamics',
            formula: 'E_d ≤ R_d',
            code: 'EBCS EN 1990',
            summary: 'Brief definition of this engineering parameter.',
            explanation: 'Detailed structural mechanics context.',
            significance: 'Why this governs on active jobsites.'
          },
          subfields: [
            { name: 'term', label: 'Term Title', type: 'text' },
            { name: 'category', label: 'Category', type: 'text' },
            { name: 'formula', label: 'Formula', type: 'text' },
            { name: 'code', label: 'Code Reference', type: 'text' },
            { name: 'summary', label: 'Summary', type: 'textarea' },
            { name: 'explanation', label: 'Engineering Mechanics', type: 'textarea' },
            { name: 'significance', label: 'Job Site Impact', type: 'textarea' }
          ]
        }
      ],
      defaults: {
        eyebrow: 'Authoritative Structural Engineering Knowledge Base',
        titlePrefix: 'Structural Engineering Glossary &',
        titleAccent: 'Code Formula',
        titleSuffix: 'Reference',
        subtitle: 'Plain-English explanations, governing mathematical formulas, and legal building code citations for architects, developers, and project teams.',
        footerLeft: 'Curated under EBCS EN 1990 to 1998 and ERA 2024 Standards',
        footerRight: 'ASTU SoCEA 5th Year Brotherhood Verified',
        items: [
          {
            term: 'Base Shear (Fb)',
            category: 'Seismic Dynamics',
            formula: 'F_b = S_d(T_1) · m · λ',
            code: 'EBCS EN 1998-1:2015 §4.3.3.2',
            summary: 'The total maximum expected lateral earthquake force occurring at the foundation base of the structure.',
            explanation: 'Base shear represents the total horizontal inertia load generated when earthquake ground acceleration shakes the building mass (m) within the Great Rift Valley seismic zone. Civil engineers calculate this to size foundation footings, shear wall thicknesses, and column sections.',
            significance: 'Governs structural foundation requirements and dictates whether ductile coupled shear walls or moment frames are required.'
          },
          {
            term: 'Storey Drift Ratio (dr · ν)',
            category: 'High-Rise & Wind',
            formula: 'd_r · ν ≤ 0.010 h (Damage Limitation)',
            code: 'EBCS EN 1998 §4.4.3.2 / EBCS EN 1990',
            summary: 'The relative horizontal displacement between consecutive floor levels divided by the storey height.',
            explanation: 'Under extreme wind or earthquake shaking, multi-story buildings sway laterally. If the drift ratio exceeds EBCS limitations, masonry infill walls crack, glazing shatters, elevator shafts misalign, and non-structural damage occurs.',
            significance: 'Governs high-rise lateral stiffness and dictates shear wall layout in multi-story RC framing across Ethiopia.'
          },
          {
            term: 'P-Delta Interstorey Sensitivity (θ)',
            category: 'High-Rise & Wind',
            formula: 'θ = (P_tot · d_r) / (V_tot · h) ≤ 0.10',
            code: 'EBCS EN 1998 Section 4.4.2.2',
            summary: 'Second-order bending moments caused by heavy vertical gravity loads acting on laterally displaced columns.',
            explanation: 'When a column deflects sideways by distance dr while carrying heavy building weight (Ptot), an additional overturning moment is created. If θ exceeds 0.10, second-order effects must be explicitly included in ETABS models.',
            significance: 'Ensures geometric non-linear stability for buildings above 8 stories throughout urban centers in Ethiopia.'
          },
          {
            term: 'Behavior Factor (q)',
            category: 'Seismic Dynamics',
            formula: 'q = q_0 · k_w ≥ 1.5',
            code: 'EBCS EN 1998 Section 5.2.2.2',
            summary: 'Numerical coefficient that reduces elastic earthquake forces to account for structural ductility and plastic dissipation.',
            explanation: 'Structures are rarely designed to remain purely elastic during design earthquakes. EBCS EN 1998 allows reducing elastic seismic spectra by factor q (e.g., q=3.6 for Ductility Class Medium DCM dual systems) because ductile rebar yields safely.',
            significance: 'Directly dictates longitudinal and confinement tie reinforcement detailing mandated on structural bar bending schedules.'
          },
          {
            term: 'RC Solid Slab Span-to-Depth (l/d)',
            category: 'Concrete & Highway Structures',
            formula: 'l/d ≤ K · [11 + 1.5 · √(f_ck) · ρ_0/ρ]',
            code: 'EBCS EN 1992-1-1 Section 7.4',
            summary: 'Limiting span-to-effective-depth ratio ensuring deflection compliance without onerous finite element time-step calculation.',
            explanation: 'Controls long-term deflection, creep, and cracking in two-way solid floor slabs. If the actual l/d ratio satisfies EBCS EN 1992 limits, deflection will not damage partitions or ceiling finishes.',
            significance: 'Enables rapid, safe preliminary slab sizing in Ethiopian building projects, keeping slab thickness optimal.'
          },
          {
            term: 'Highway Super-Elevation (e)',
            category: 'Highway & Transportation',
            formula: 'e + f = V² / (127 · R)',
            code: 'ERA Geometric Design Manual 2024 Table 4.5',
            summary: 'Cross-slope banking along horizontal curves designed to counteract centrifugal force on vehicles traveling at design speed.',
            explanation: 'On Ethiopian federal highways, horizontal curves are banked up to a maximum super-elevation (e_max = 8.0%) along spiral transition easements to guarantee vehicle stability and driver comfort.',
            significance: 'Determines AutoCAD Civil 3D corridor cross-sections, runoff lengths, and safe traveling speeds on mountainous terrain.'
          },
          {
            term: 'Expansive Clay Free Swell (FSI)',
            category: 'Geotechnical Foundations',
            formula: 'FSI = [(V_f - V_i) / V_i] · 100%',
            code: 'EBCS EN 1997 & ERA Geotechnical Manual',
            summary: 'The percentage volume expansion of dry clay soil subgrade when submerged in distilled water without surcharge.',
            explanation: 'Black cotton soils common in Adama and the Great Rift Valley exhibit FSI > 80%, indicating extreme swelling potential that causes heave in ground slabs and foundations upon wetting.',
            significance: 'Dictates whether foundation soil requires 1.5m cut-and-replace, lime/cement chemical stabilization, or grade strap beams.'
          },
          {
            term: 'Rigid Diaphragm In-Plane Action',
            category: 'Concrete & Highway Structures',
            formula: 'δ_diaphragm ≤ 2 · δ_vertical',
            code: 'EBCS EN 1998-1:2015 Section 4.3.1',
            summary: 'The capacity of reinforced concrete floor slabs to transfer horizontal lateral loads to vertical shear walls without excessive in-plane deformation.',
            explanation: 'Solid RC floor slabs act as infinitely rigid horizontal deep plates, ensuring that lateral wind and earthquake forces distribute to shear walls and frames in direct proportion to their lateral stiffness.',
            significance: 'Permits the use of 3D modal response spectrum analysis in ETABS and guarantees uniform structural integrity.'
          }
        ]
      }
    }
  ]
};
