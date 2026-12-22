/**
 * Generates and downloads a structured engineering & capstone dossier brief
 * for Lemma Amensisa and the ASTU 5th-year civil engineering cohort.
 */
export const downloadEngineeringDossier = () => {
  const generatedOn = new Date().toISOString().split('T')[0];
  const content = [
    '========================================================================',
    'CIVIL & STRUCTURAL ENGINEERING DOSSIER · B.SC. CANDIDATE BRIEF',
    '========================================================================',
    'Candidate       : Lemma Amensisa & ASTU SoCEA 5th-Year Engineering Cohort',
    'Institution     : Adama Science & Technology University (ASTU SoCEA)',
    'Location        : Adama CBD, Oromia, Ethiopia (Great Rift Valley Corridor)',
    'Email           : lemmayezedlij21@gmail.com',
    'Direct Phone    : +251 934 830 919',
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

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Lemma-Amensisa-ASTU-Civil-Engineering-Dossier.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
