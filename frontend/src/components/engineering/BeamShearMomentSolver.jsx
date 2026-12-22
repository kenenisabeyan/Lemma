import React, { useState } from 'react';
import { 
  Calculator, 
  Ruler, 
  Sliders, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  ArrowDown, 
  ChevronRight,
  TrendingDown,
  Info,
  Download,
  Printer
} from 'lucide-react';
import { SlidingFilterTab, ScrollListGroup, ScrollListItem } from '../common/ScrollMotion';
import { usePageContent } from '../../context/PageContentContext';

export const BeamShearMomentSolver = () => {
  const [supportType, setSupportType] = useState('simply-supported'); // 'simply-supported', 'cantilever', 'fixed-fixed'
  const [spanL, setSpanL] = useState(12); // meters (4 to 24)
  const [udlW, setUdlW] = useState(25); // kN/m (0 to 60)
  const [pointLoadP, setPointLoadP] = useState(120); // kN (0 to 300)
  const [pointLoadA, setPointLoadA] = useState(6); // meters from left
  const [sectionProfile, setSectionProfile] = useState('w30x116');
  const { section } = usePageContent('labs');
  const { section: globalSection } = usePageContent('global');
  const beamCms = section('beamSolver');
  const footerCms = globalSection('footer');

  // Structural Section Properties: E (GPa), I (10^6 mm^4 = cm^4 * 10^2)
  const sections = {
    'w24x68': { name: 'W24×68 Structural Steel', depth: '603 mm', weight: '101 kg/m', Ix: 762, E: 200, S: 2520 },
    'w30x116': { name: 'W30×116 High-Capacity Girder', depth: '762 mm', weight: '173 kg/m', Ix: 2050, E: 200, S: 5390 },
    'w36x150': { name: 'W36×150 Deep Heavy Truss Chord', depth: '912 mm', weight: '223 kg/m', Ix: 3760, E: 200, S: 8260 },
    'rc_400x750': { name: '400×750mm C45 Post-Tensioned RC', depth: '750 mm', weight: '720 kg/m', Ix: 14062, E: 34, S: 37500 },
    'ebcs_300x500': { name: '300×500mm EBCS C25/30 RC', depth: '500 mm', weight: '360 kg/m', Ix: 3125, E: 31, S: 12500 },
    'ebcs_400x650': { name: '400×650mm EBCS C30/37 RC', depth: '650 mm', weight: '624 kg/m', Ix: 9154, E: 33, S: 28167 }
  };

  const currentSection = sections[sectionProfile];

  // Mathematical Calculations according to Euler-Bernoulli Beam Mechanics
  const calculateMechanics = () => {
    const L = Math.max(1, spanL);
    const w = udlW;
    const P = pointLoadP;
    const a = Math.min(Math.max(0.5, pointLoadA), L);
    const b = L - a;

    let RA = 0;
    let RB = 0;
    let MA = 0; // Hogging reaction moment at x = 0 (positive = sagging convention)

    const E_Pa = currentSection.E * 1e9; // N/m^2
    const I_m4 = currentSection.Ix * 1e-6; // m^4
    const EI = E_Pa * I_m4; // N*m^2

    if (supportType === 'simply-supported') {
      RA = (w * L) / 2 + (P * b) / L;
      RB = (w * L) / 2 + (P * a) / L;
      MA = 0;
    } else if (supportType === 'cantilever') {
      RA = w * L + P;
      RB = 0;
      MA = -(0.5 * w * L * L + P * a);
    } else {
      // Fixed-Fixed
      RA = (w * L) / 2 + (P * Math.pow(b, 2) * (3 * a + b)) / Math.pow(L, 3);
      RB = (w * L) / 2 + (P * Math.pow(a, 2) * (a + 3 * b)) / Math.pow(L, 3);
      MA = -((w * L * L) / 12 + (P * a * Math.pow(b, 2)) / Math.pow(L, 2));
    }

    // Build sample positions including jump points around x = a for crisp SFD step
    const sampleXs = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      sampleXs.push((i / steps) * L);
    }
    if (P > 0 && a > 0.01 && a < L - 0.01) {
      sampleXs.push(a - 0.001, a + 0.001);
    }
    sampleXs.sort((u, v) => u - v);

    const shearPoints = [];
    const momentPoints = [];
    const deflectionPoints = [];
    let maxAbsMoment = 0;
    let maxMomentSigned = 0;
    let maxShear = 0;
    let maxDeflectionM = 0;

    for (const x of sampleXs) {
      const pastLoad = x > a;
      const V = RA - w * x - (pastLoad ? P : 0);
      const M = MA + RA * x - 0.5 * w * x * x - (pastLoad ? P * (x - a) : 0);

      let deltaM = 0;
      if (supportType === 'simply-supported') {
        const yUdl = ((w * 1000 * x) / (24 * EI)) * (Math.pow(L, 3) - 2 * L * x * x + Math.pow(x, 3));
        let yPt = 0;
        if (x <= a) {
          yPt = ((P * 1000 * b * x) / (6 * L * EI)) * (L * L - b * b - x * x);
        } else {
          const xr = L - x;
          yPt = ((P * 1000 * a * xr) / (6 * L * EI)) * (L * L - a * a - xr * xr);
        }
        deltaM = yUdl + yPt;
      } else if (supportType === 'cantilever') {
        const yUdl = ((w * 1000 * x * x) / (24 * EI)) * (6 * L * L - 4 * L * x + x * x);
        const yPt = x <= a
          ? ((P * 1000 * x * x) / (6 * EI)) * (3 * a - x)
          : ((P * 1000 * a * a) / (6 * EI)) * (3 * x - a);
        deltaM = yUdl + yPt;
      } else {
        deltaM = (1000 / EI) * (
          -(MA / 2) * x * x -
          (RA / 6) * Math.pow(x, 3) +
          (w / 24) * Math.pow(x, 4) +
          (pastLoad ? (P / 6) * Math.pow(x - a, 3) : 0)
        );
      }

      shearPoints.push({ x, V });
      momentPoints.push({ x, M });
      deflectionPoints.push({ x, deltaMm: deltaM * 1000 });
      if (Math.abs(M) > maxAbsMoment) {
        maxAbsMoment = Math.abs(M);
        maxMomentSigned = M;
      }
      if (Math.abs(V) > maxShear) {
        maxShear = Math.abs(V);
      }
      if (Math.abs(deltaM) > maxDeflectionM) {
        maxDeflectionM = Math.abs(deltaM);
      }
    }

    const maxDeflectionMm = maxDeflectionM * 1000;
    const allowableDeflectionL360 = (L * 1000) / 360;
    const allowableDeflectionL240 = (L * 1000) / 240;
    const isPassL360 = maxDeflectionMm <= allowableDeflectionL360;

    return {
      RA: Math.round(RA),
      RB: Math.round(RB),
      MA: Math.round(MA),
      maxMoment: Math.round(maxAbsMoment),
      maxMomentSigned: Math.round(maxMomentSigned),
      maxShear: Math.round(maxShear),
      deflection: maxDeflectionMm.toFixed(1),
      allowableL360: allowableDeflectionL360.toFixed(1),
      allowableL240: allowableDeflectionL240.toFixed(1),
      isPassL360,
      shearPoints,
      momentPoints,
      deflectionPoints
    };
  };

  const results = calculateMechanics();

  // SVG Diagram coordinates & dynamic path generation
  const svgWidth = 320;
  const svgHeight = 70;
  const beamY = 40;
  const leftX = 35;
  const rightX = 285;
  const spanPixel = rightX - leftX;
  const ptPixelX = leftX + (Math.min(pointLoadA, spanL) / spanL) * spanPixel;

  const sfdZeroY = 24;
  const sfdAmp = 16;
  const maxAbsV = Math.max(1, ...results.shearPoints.map((pt) => Math.abs(pt.V)));
  const sfdPolygonPoints = [
    `${leftX},${sfdZeroY}`,
    ...results.shearPoints.map((pt) => {
      const px = (leftX + (pt.x / spanL) * spanPixel).toFixed(1);
      const py = (sfdZeroY - (pt.V / maxAbsV) * sfdAmp).toFixed(1);
      return `${px},${py}`;
    }),
    `${rightX},${sfdZeroY}`
  ].join(' ');

  const hasNegMoment = results.momentPoints.some((pt) => pt.M < -0.5);
  const hasPosMoment = results.momentPoints.some((pt) => pt.M > 0.5);
  const bmdZeroY = hasNegMoment && hasPosMoment ? 28 : hasNegMoment ? 42 : 10;
  const bmdAmp = hasNegMoment && hasPosMoment ? 19 : 30;
  const maxAbsM = Math.max(1, ...results.momentPoints.map((pt) => Math.abs(pt.M)));
  const bmdPolygonPoints = [
    `${leftX},${bmdZeroY}`,
    ...results.momentPoints.map((pt) => {
      const px = (leftX + (pt.x / spanL) * spanPixel).toFixed(1);
      // Conventional structural plot: positive sagging below line, negative hogging above line
      const py = (bmdZeroY + (pt.M / maxAbsM) * bmdAmp).toFixed(1);
      return `${px},${py}`;
    }),
    `${rightX},${bmdZeroY}`
  ].join(' ');

  const defZeroY = 10;
  const defAmp = 32;
  const maxAbsDef = Math.max(0.1, ...results.deflectionPoints.map((pt) => Math.abs(pt.deltaMm)));
  const deflectionPolylinePoints = results.deflectionPoints
    .map((pt) => {
      const px = (leftX + (pt.x / spanL) * spanPixel).toFixed(1);
      const py = (defZeroY + (Math.max(0, pt.deltaMm) / maxAbsDef) * defAmp).toFixed(1);
      return `${px},${py}`;
    })
    .join(' ');
  const allowableDefY = (defZeroY + Math.min(1, parseFloat(results.allowableL360) / maxAbsDef) * defAmp).toFixed(1);

  const handleExportCalculationSheet = () => {
    const timestamp = new Date().toISOString().split('T')[0];
    const report = [
      '====================================================================',
      'STRUCTURAL BEAM MECHANICS CALCULATION BRIEF (EULER-BERNOULLI)',
      `ASTU SoCEA Civil Engineering Studio · ${footerCms.name || 'Lemma Amensisa'}`,
      `Generated: ${timestamp}`,
      '====================================================================',
      '',
      '1. DESIGN INPUTS & BOUNDARY CONDITIONS',
      `   - Support Condition      : ${supportType.toUpperCase()}`,
      `   - Clear Span Length (L)  : ${spanL} m`,
      `   - Uniform Dist. Load (w) : ${udlW} kN/m`,
      `   - Concentrated Load (P)  : ${pointLoadP} kN at x = ${Math.min(pointLoadA, spanL)} m`,
      `   - Section Profile        : ${currentSection.name}`,
      `   - Depth / Unit Weight    : ${currentSection.depth} | ${currentSection.weight}`,
      `   - Flexural Stiffness     : E = ${currentSection.E} GPa, Ix = ${currentSection.Ix} x 10^6 mm^4`,
      '',
      '2. STRUCTURAL ANALYSIS RESULTS',
      `   - Left Support Reaction (RA)  : ${results.RA} kN`,
      `   - Right Support Reaction (RB) : ${results.RB} kN`,
      `   - Support Fixed Moment (MA)   : ${results.MA} kN.m`,
      `   - Peak Shear Force (Vu)       : ${results.maxShear} kN`,
      `   - Peak Bending Moment (|Mu|)  : ${results.maxMoment} kN.m (signed: ${results.maxMomentSigned} kN.m)`,
      `   - Max Elastic Deflection      : ${results.deflection} mm`,
      '',
      '3. SERVICEABILITY LIMIT STATE CHECK (L/360 & L/240)',
      `   - Allowable L/360 Limit       : ${results.allowableL360} mm`,
      `   - Allowable L/240 Limit       : ${results.allowableL240} mm`,
      `   - Deflection Verification     : ${results.isPassL360 ? 'PASS (COMPLIANT WITH L/360)' : 'FAIL (EXCEEDS L/360 LIMIT)'}`,
      '===================================================================='
    ].join('\n');

    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `beam-calculation-${sectionProfile}-L${spanL}m.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-3xl bg-transparent p-6 sm:p-8 relative overflow-hidden">
      
      {/* Header */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-4 border-b border-black/5 dark:border-white/5">
        <div>
          <div className="flex items-center gap-2 mb-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D3AE36] font-bold">
            <Calculator size={14} className="animate-pulse" />
            <span>{beamCms.eyebrow || 'Interactive Euler-Bernoulli Structural Mechanics Solver'}</span>
          </div>
          <h3 className="text-2xl lg:text-3xl font-extrabold text-[#1E2025] tracking-tight dark:text-[#F8F9FA]">
            {beamCms.titlePrefix || 'Beam Shear (V), Bending Moment (M) &'} <span className="text-[#D3AE36]">{beamCms.titleAccent || 'Deflection (Δ)'}</span> {beamCms.titleSuffix || 'Laboratory'}
          </h3>
          <p className="text-xs sm:text-sm text-[#1E2025]/80 dark:text-[#F8F9FA]/80 mt-1 max-w-2xl leading-relaxed">
            {beamCms.subtitle || 'Real-time finite element matrix solver for indeterminate and determinate structural framing spans. Adjust loads, boundary conditions, and cross-section profiles to inspect live internal stresses.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {[
            { id: 'simply-supported', label: 'Simply Supported' },
            { id: 'cantilever', label: 'Cantilever' },
            { id: 'fixed-fixed', label: 'Fixed-Fixed' }
          ].map((type) => (
            <SlidingFilterTab
              key={type.id}
              isActive={supportType === type.id}
              layoutGroup="beam-support-pill"
              onClick={() => setSupportType(type.id)}
              inactiveTextClass="bg-black/[0.04] dark:bg-white/[0.05] text-[#1E2025] dark:text-[#F8F9FA]/70 hover:text-[#D3AE36]"
            >
              {type.label}
            </SlidingFilterTab>
          ))}
        </div>
      </div>

      {/* Inputs & Parameters */}
      <div className="relative z-10 grid lg:grid-cols-12 gap-8 my-8">
        
        {/* Controls Column (Sliders) */}
        <div className="lg:col-span-5 space-y-4">
          <label className="text-xs font-mono uppercase tracking-widest text-[#D3AE36] flex items-center gap-2 font-bold">
            <Sliders size={13} /> Span & Load Configuration
          </label>

          {/* Span Length */}
          <div className="py-2 space-y-1">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-[#1E2025] font-bold dark:text-[#F8F9FA]">Clear Span Length (L):</span>
              <span className="text-[#D3AE36] font-bold">{spanL} meters ({Math.round(spanL * 3.28084)} ft)</span>
            </div>
            <input 
              type="range"
              min="4"
              max="24"
              step="1"
              value={spanL}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setSpanL(val);
                if (pointLoadA > val) setPointLoadA(Math.round(val / 2));
              }}
              className="w-full h-1.5 bg-zinc-200 dark:bg-[#12151C] rounded-lg appearance-none cursor-pointer accent-[#D3AE36]"
            />
          </div>

          {/* Uniform Distributed Load (UDL) */}
          <div className="py-2 space-y-1">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-[#1E2025] font-bold dark:text-[#F8F9FA]">Uniform Load (w): Dead + Live</span>
              <span className="text-[#D3AE36] font-bold">{udlW} kN/m</span>
            </div>
            <input 
              type="range"
              min="0"
              max="60"
              step="2"
              value={udlW}
              onChange={(e) => setUdlW(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-200 dark:bg-[#12151C] rounded-lg appearance-none cursor-pointer accent-[#D3AE36]"
            />
          </div>

          {/* Concentrated Point Load (P) */}
          <div className="py-2 space-y-1">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-[#1E2025] font-bold dark:text-[#F8F9FA]">Point Load (P): Equipment/Column</span>
              <span className="text-[#D3AE36] font-bold">{pointLoadP} kN</span>
            </div>
            <input 
              type="range"
              min="0"
              max="300"
              step="10"
              value={pointLoadP}
              onChange={(e) => setPointLoadP(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-200 dark:bg-[#12151C] rounded-lg appearance-none cursor-pointer accent-[#D3AE36]"
            />
          </div>

          {/* Point Load Position (a) */}
          <div className="py-2 space-y-1">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-[#1E2025] font-bold dark:text-[#F8F9FA]">Point Load Location (a):</span>
              <span className="text-[#D3AE36] font-bold">{pointLoadA} m from left support</span>
            </div>
            <input 
              type="range"
              min="1"
              max={spanL}
              step="0.5"
              value={pointLoadA}
              onChange={(e) => setPointLoadA(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-zinc-200 dark:bg-[#12151C] rounded-lg appearance-none cursor-pointer accent-[#D3AE36]"
            />
          </div>

          {/* Section Profile Selector */}
          <div className="py-2 space-y-2">
            <span className="text-xs font-mono text-[#1E2025] dark:text-[#F8F9FA] block font-bold">Structural Section Profile (AISC / ACI):</span>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(sections).map((key) => {
                const s = sections[key];
                const isSelected = sectionProfile === key;
                return (
                  <button
                    key={key}
                    onClick={() => setSectionProfile(key)}
                    className={`p-3 rounded-2xl text-left text-xs font-mono transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#D3AE36]/15 text-[#D3AE36] font-bold shadow-xs'
                        : 'bg-black/[0.04] dark:bg-white/[0.05] text-[#1E2025] dark:text-[#F8F9FA]/80 hover:text-[#D3AE36]'
                    }`}
                  >
                    <span className="block truncate font-bold text-xs">{s.name.split(' ')[0]}</span>
                    <span className="text-[9px] text-zinc-500 dark:text-[#F8F9FA]/60 block font-mono">
                      I<sub>x</sub> = {s.Ix} × 10⁶ mm⁴
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Live Diagram Stage (SVG SFD & BMD Curves) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          
          <div className="space-y-6">
            
            {/* 1. Free Body Loading Diagram */}
            <div>
              <div className="flex justify-between items-center text-xs font-mono mb-1">
                <span className="text-[#1E2025] font-bold dark:text-[#F8F9FA]">1. Free Body Beam Loading</span>
                <span className="text-[#D3AE36] font-bold">Span L = {spanL}m</span>
              </div>
              <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-16 bg-transparent">
                {/* UDL Arrows */}
                {udlW > 0 && (
                  <g opacity="0.75">
                    {[50, 85, 120, 155, 190, 225, 260].map((x) => (
                      <g key={x}>
                        <line x1={x} y1="12" x2={x} y2="28" stroke="#D3AE36" strokeWidth="1" />
                        <polygon points={`${x-2},26 ${x+2},26 ${x},30`} fill="#D3AE36" />
                      </g>
                    ))}
                    <line x1="45" y1="12" x2="275" y2="12" stroke="#D3AE36" strokeWidth="1" strokeDasharray="3 3" />
                    <text x="140" y="9" fill="#D3AE36" fontSize="6" fontFamily="monospace">w = {udlW} kN/m</text>
                  </g>
                )}

                {/* Concentrated Point Load Arrow */}
                {pointLoadP > 0 && (
                  <g>
                    <line x1={ptPixelX} y1="2" x2={ptPixelX} y2="28" stroke="#EF4444" strokeWidth="2.5" />
                    <polygon points={`${ptPixelX-4},24 ${ptPixelX+4},24 ${ptPixelX},30`} fill="#EF4444" />
                    <text x={ptPixelX - 12} y="18" fill="#EF4444" fontSize="7" fontFamily="monospace" fontWeight="bold">P={pointLoadP}kN</text>
                  </g>
                )}

                {/* Beam Spine */}
                <line x1={leftX} y1={beamY} x2={rightX} y2={beamY} stroke="#D3AE36" strokeWidth="4" />

                {/* Left Support */}
                {supportType === 'cantilever' ? (
                  <g>
                    <line x1={leftX} y1="25" x2={leftX} y2="55" stroke="currentColor" className="text-[#1E2025] dark:text-[#F8F9FA]" strokeWidth="3" />
                    <line x1={leftX-4} y1="28" x2={leftX} y2="34" stroke="#888" strokeWidth="1" />
                    <line x1={leftX-4} y1="36" x2={leftX} y2="42" stroke="#888" strokeWidth="1" />
                    <line x1={leftX-4} y1="44" x2={leftX} y2="50" stroke="#888" strokeWidth="1" />
                    <text x={leftX - 24} y="64" fill="currentColor" className="text-[#1E2025] dark:text-[#F8F9FA]" fontSize="6" fontFamily="monospace">RA={results.RA}kN</text>
                  </g>
                ) : (
                  <g>
                    <polygon points={`${leftX},${beamY} ${leftX-6},${beamY+12} ${leftX+6},${beamY+12}`} fill="currentColor" className="text-[#1E2025] dark:text-[#F8F9FA]" />
                    <line x1={leftX-8} y1={beamY+13} x2={leftX+8} y2={beamY+13} stroke="#888" strokeWidth="1.5" />
                    <text x={leftX - 14} y={beamY + 22} fill="currentColor" className="text-[#1E2025] dark:text-[#F8F9FA]" fontSize="6" fontFamily="monospace">RA={results.RA}kN</text>
                  </g>
                )}

                {/* Right Support */}
                {supportType !== 'cantilever' && (
                  <g>
                    <polygon points={`${rightX},${beamY} ${rightX-6},${beamY+12} ${rightX+6},${beamY+12}`} fill="currentColor" className="text-[#1E2025] dark:text-[#F8F9FA]" />
                    <line x1={rightX-8} y1={beamY+13} x2={rightX+8} y2={beamY+13} stroke="#888" strokeWidth="1.5" />
                    <text x={rightX - 14} y={beamY + 22} fill="currentColor" className="text-[#1E2025] dark:text-[#F8F9FA]" fontSize="6" fontFamily="monospace">RB={results.RB}kN</text>
                  </g>
                )}
              </svg>
            </div>

            {/* 2. Shear Force Diagram (SFD) */}
            <div>
              <div className="flex justify-between items-center text-xs font-mono mb-1">
                <span className="text-[#1E2025] flex items-center gap-1.5 font-bold dark:text-[#F8F9FA]">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span> Shear Force Diagram (V)
                </span>
                <span className="text-blue-500 font-bold">V<sub>max</sub> = {results.maxShear} kN</span>
              </div>
              <svg viewBox={`0 0 ${svgWidth} 48`} className="w-full h-14 bg-transparent">
                <line x1={leftX} y1={sfdZeroY} x2={rightX} y2={sfdZeroY} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="2 2" />
                <polygon
                  points={sfdPolygonPoints}
                  fill="#3B82F6"
                  fillOpacity="0.22"
                  stroke="#3B82F6"
                  strokeWidth="1.6"
                />
                <text x={leftX + 4} y="11" fill="#3B82F6" fontSize="6.5" fontFamily="monospace">+{results.RA} kN</text>
                {supportType !== 'cantilever' && (
                  <text x={rightX - 42} y="45" fill="#3B82F6" fontSize="6.5" fontFamily="monospace">-{results.RB} kN</text>
                )}
              </svg>
            </div>

            {/* 3. Bending Moment Diagram (BMD) */}
            <div>
              <div className="flex justify-between items-center text-xs font-mono mb-1">
                <span className="text-[#1E2025] flex items-center gap-1.5 font-bold dark:text-[#F8F9FA]">
                  <span className="w-2 h-2 rounded-full bg-[#D3AE36]"></span> Bending Moment Diagram (M)
                </span>
                <span className="text-[#D3AE36] font-bold">|M<sub>max</sub>| = {results.maxMoment} kN·m</span>
              </div>
              <svg viewBox={`0 0 ${svgWidth} 52`} className="w-full h-14 bg-transparent">
                <line x1={leftX} y1={bmdZeroY} x2={rightX} y2={bmdZeroY} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="2 2" />
                <polygon
                  points={bmdPolygonPoints}
                  fill="#D3AE36"
                  fillOpacity="0.18"
                  stroke="#D3AE36"
                  strokeWidth="1.8"
                />
                <text x={leftX + 4} y={hasNegMoment ? 10 : 48} fill="#D3AE36" fontSize="6.5" fontFamily="monospace" fontWeight="bold">
                  M<sub>max</sub> = {results.maxMomentSigned} kN·m
                </text>
              </svg>
            </div>

            {/* 4. Elastic Deflection Curve */}
            <div>
              <div className="flex justify-between items-center text-xs font-mono mb-1">
                <span className="text-[#1E2025] flex items-center gap-1.5 font-bold dark:text-[#F8F9FA]">
                  <span className={`w-2 h-2 rounded-full ${results.isPassL360 ? 'bg-emerald-500' : 'bg-rose-500'}`}></span> Elastic Deflection Curve (Δ)
                </span>
                <span className={`font-bold ${results.isPassL360 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  Δ<sub>max</sub> = {results.deflection} mm (Limit: {results.allowableL360} mm)
                </span>
              </div>
              <svg viewBox={`0 0 ${svgWidth} 48`} className="w-full h-14 bg-transparent">
                <line x1={leftX} y1={defZeroY} x2={rightX} y2={defZeroY} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="2 2" />
                <line x1={leftX} y1={allowableDefY} x2={rightX} y2={allowableDefY} stroke="#10B981" strokeWidth="0.9" strokeDasharray="4 3" opacity="0.7" />
                <polyline
                  points={deflectionPolylinePoints}
                  fill="none"
                  stroke={results.isPassL360 ? '#10B981' : '#EF4444'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x={rightX - 66} y={Math.max(16, parseFloat(allowableDefY) - 2)} fill="#10B981" fontSize="6" fontFamily="monospace">
                  L/360 = {results.allowableL360}mm
                </text>
              </svg>
            </div>

          </div>

          {/* Telemetry Evaluation Box */}
          <ScrollListGroup stagger={0.055} className="p-4 sm:p-5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 text-xs font-mono">
            <ScrollListItem className="py-1">
              <span className="text-[10px] text-zinc-500 dark:text-[#F8F9FA]/60 block font-bold uppercase">MAX MOMENT (M<sub>u</sub>):</span>
              <span className="text-[#D3AE36] font-black text-sm">{results.maxMoment} kN·m</span>
            </ScrollListItem>
            <ScrollListItem className="py-1">
              <span className="text-[10px] text-zinc-500 dark:text-[#F8F9FA]/60 block font-bold uppercase">MAX SHEAR (V<sub>u</sub>):</span>
              <span className="text-blue-500 font-black text-sm">{results.maxShear} kN</span>
            </ScrollListItem>
            <ScrollListItem className="py-1">
              <span className="text-[10px] text-zinc-500 dark:text-[#F8F9FA]/60 block font-bold uppercase">MAX DEFLECTION (Δ):</span>
              <span className={`font-black text-sm ${results.isPassL360 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {results.deflection} mm
              </span>
            </ScrollListItem>
            <ScrollListItem className="py-1">
              <span className="text-[10px] text-zinc-500 dark:text-[#F8F9FA]/60 block font-bold uppercase">IBC DEFLECTION CHECK:</span>
              <span className={`inline-flex items-center gap-1 font-extrabold text-xs ${results.isPassL360 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {results.isPassL360 ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                {results.isPassL360 ? 'PASS (≤ L/360)' : 'EXCEEDS L/360'}
              </span>
            </ScrollListItem>
          </ScrollListGroup>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] font-mono text-zinc-500 dark:text-[#F8F9FA]/60">
              {currentSection.name} · E = {currentSection.E} GPa · Depth {currentSection.depth}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportCalculationSheet}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/[0.04] dark:bg-white/[0.06] hover:text-[#D3AE36] text-xs font-mono font-bold text-[#1E2025] dark:text-[#F8F9FA] transition-colors cursor-pointer"
              >
                <Download size={13} className="text-[#D3AE36]" />
                <span>Export Calculation Sheet</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#D3AE36]/15 hover:bg-[#D3AE36] hover:text-[#12151C] text-xs font-mono font-bold text-[#D3AE36] transition-colors cursor-pointer"
              >
                <Printer size={13} />
                <span>Print Report</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Code Compliance Footer */}
      <div className="relative z-10 pt-6 border-t border-black/5 dark:border-white/5 flex flex-wrap items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-[#F8F9FA]/60 gap-4">
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="text-[#D3AE36]" />
          <span>{beamCms.footerFormula || 'Euler-Bernoulli Elastic Formulation: EI · (d⁴w / dx⁴) = q(x)'}</span>
        </div>
        <div>
          <span>{beamCms.footerSpec || 'AISC 360-22 SPECIFICATION FOR STRUCTURAL STEEL BUILDINGS · CHAPTER F & L'}</span>
        </div>
      </div>

    </div>
  );
};
