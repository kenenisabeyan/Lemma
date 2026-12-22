/**
 * Generates and downloads a structured engineering & capstone dossier brief
 * populated with live CMS contact, identity, and campus coordinates.
 */
export const downloadEngineeringDossier = (meta = {}) => {
  const generatedOn = new Date().toISOString().split('T')[0];
  const candidate = meta.name || 'Lemma Amensisa & ASTU SoCEA 5th-Year Engineering Cohort';
  const institution = meta.institution || 'Adama Science & Technology University (ASTU SoCEA)';
  const location = meta.location || 'Adama CBD, Oromia, Ethiopia (Great Rift Valley Corridor)';
  const email = meta.email || 'lemmayezedlij21@gmail.com';
  const phone = meta.phone || '+251 934 830 919';

  const content = [
    '========================================================================',
    'CIVIL & STRUCTURAL ENGINEERING DOSSIER · B.SC. CANDIDATE BRIEF',
    '========================================================================',
    `Candidate       : ${candidate}`,
    `Institution     : ${institution}`,
    `Location        : ${location}`,
    `Email           : ${email}`,
    `Direct Phone    : ${phone}`,
    `Exported On     : ${generatedOn}`,
    '',
    '1. CORE TECHNICAL PROFICIENCIES & DESIGN CODES',
    '   - Structural Analysis  : ETABS, SAP2000, SAFE, Midas Civil, STAAD.Pro',
    '   - Drafting & Corridors : AutoCAD, AutoCAD Civil 3D, Revit Structure',
    '   - Geotechnical & Field : GeoStudio, Total Station Topography, FDT, Slump QC',
    '   - Applicable Standards : EBCS EN 1992 / 1997 / 1998, ERA Manuals 2024, ACI 318',
    '',
    '2. CAPSTONE & ACADEMIC PROJECT PORTFOLIO HIGHLIGHTS',
    '   [A] B+G+10 Mixed-Use RC Capstone Tower (Adama CBD)',
    '       Dual RC Shear Wall & Moment Resisting Frame (C30/37, Grade 500)',
    '       Response Spectrum Analysis compliant with EBCS EN 1998 Zone 4',
    '   [B] Awash River 180m Highway Link Bridge (ERA Study)',
    '       Continuous Prestressed Box Girder + Bedrock-Socketed Caisson Piles',
    '   [C] Expansive Black Cotton Soil Foundation Mitigation (Adama)',
    '       4% Chemical Lime Stabilization + Rigid RC Compensated Raft Footing',
    '   [D] OCC Field Site Supervision & Quality Control Internship',
    '       Bar Bending Schedules (BBS), Concrete Cube Strength Audits, Levelling',
    '',
    '3. INTERACTIVE LAB & VERIFICATION PORTAL',
    '   Live Beam V/M/Delta Solver, EBCS Compliance Auditor, & BLWT Wind Tunnel',
    '   available online in the Computational Studio (/resources#beam-solver).',
    '========================================================================'
  ].join('\n');

  const safeSlug = String(candidate).split('&')[0].trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'astu-civil';
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeSlug}-ASTU-Civil-Engineering-Dossier.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
