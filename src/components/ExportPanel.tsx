/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import inamigosLogo from '../assets/images/inamigos_logo_1780133332843.png';
import { COPYWRITING_DATA, VISUAL_FLAWS, SCREENSHOT_REPORT, IMPROVEMENT_TIMELINE } from '../data/reportData';
import { Printer, FileText, Check, Settings, Heart, AlertTriangle, Clock } from 'lucide-react';

export default function ExportPanel() {
  const [analystName, setAnalystName] = useState<string>('Website Analysis Intern');
  const [targetOrg, setTargetOrg] = useState<string>('InAmigos Foundation (NGO)');
  const [supervisor, setSupervisor] = useState<string>('Evaluation Review Board');
  const [reportDate, setReportDate] = useState<string>('May 30, 2026');
  
  // Custom print-include toggles
  const [includeCover, setIncludeCover] = useState<boolean>(true);
  const [includeVisual, setIncludeVisual] = useState<boolean>(true);
  const [includeAnnotations, setIncludeAnnotations] = useState<boolean>(true);
  const [includeCopy, setIncludeCopy] = useState<boolean>(true);
  const [includeTimeline, setIncludeTimeline] = useState<boolean>(true);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 my-3">
      {/* Configuration Toolbar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4 print:hidden">
        <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
          <Settings className="text-blue-650" size={18} />
          <h3 className="font-extrabold text-slate-900 text-sm font-display">Report Compiler & PDF Customizer</h3>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
          Customize the metadata fields below to populate your official internship portfolio deck. Your inputs will render directly on the cover page of the printable section below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-2">
          <div>
            <label className="block text-[9px] font-extrabold text-slate-500 uppercase tracking-widest pl-0.5">Analyst Name (Your Name)</label>
            <input
              type="text"
              value={analystName}
              onChange={(e) => setAnalystName(e.target.value)}
              className="mt-1 w-full border border-slate-300 focus:border-blue-500 rounded px-2.5 py-1 text-xs outline-none bg-white font-medium"
            />
          </div>
          <div>
            <label className="block text-[9px] font-extrabold text-slate-500 uppercase tracking-widest pl-0.5">Target Organization</label>
            <input
              type="text"
              value={targetOrg}
              onChange={(e) => setTargetOrg(e.target.value)}
              className="mt-1 w-full border border-slate-300 focus:border-blue-500 rounded px-2.5 py-1 text-xs outline-none bg-white font-medium"
            />
          </div>
          <div>
            <label className="block text-[9px] font-extrabold text-slate-500 uppercase tracking-widest pl-0.5">Reviewer/Supervisor</label>
            <input
              type="text"
              value={supervisor}
              onChange={(e) => setSupervisor(e.target.value)}
              className="mt-1 w-full border border-slate-300 focus:border-blue-500 rounded px-2.5 py-1 text-xs outline-none bg-white font-medium"
            />
          </div>
          <div>
            <label className="block text-[9px] font-extrabold text-slate-500 uppercase tracking-widest pl-0.5">Submission Date</label>
            <input
              type="text"
              value={reportDate}
              onChange={(e) => setReportDate(e.target.value)}
              className="mt-1 w-full border border-slate-300 focus:border-blue-500 rounded px-2.5 py-1 text-xs outline-none bg-white font-medium"
            />
          </div>
        </div>

        {/* Checked content items */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-700">
            <label className="flex items-center space-x-2.5 cursor-pointer">
              <input type="checkbox" checked={includeCover} onChange={(e) => setIncludeCover(e.target.checked)} className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
              <span>Cover Page</span>
            </label>
            <label className="flex items-center space-x-2.5 cursor-pointer">
              <input type="checkbox" checked={includeVisual} onChange={(e) => setIncludeVisual(e.target.checked)} className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
              <span>UI Audit (Section 1)</span>
            </label>
            <label className="flex items-center space-x-2.5 cursor-pointer">
              <input type="checkbox" checked={includeAnnotations} onChange={(e) => setIncludeAnnotations(e.target.checked)} className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
              <span>Annotations Guide (Section 3)</span>
            </label>
            <label className="flex items-center space-x-2.5 cursor-pointer">
              <input type="checkbox" checked={includeCopy} onChange={(e) => setIncludeCopy(e.target.checked)} className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
              <span>Copy revamps (Section 4)</span>
            </label>
            <label className="flex items-center space-x-2.5 cursor-pointer">
              <input type="checkbox" checked={includeTimeline} onChange={(e) => setIncludeTimeline(e.target.checked)} className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
              <span>Refactoring Timeline</span>
            </label>
          </div>

          <button
            id="print-as-pdf-btn"
            onClick={handlePrint}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-5 rounded-lg flex items-center shadow-md shadow-blue-500/10 cursor-pointer"
          >
            <Printer size={13} className="mr-1.5" /> Print Report / Save as PDF
          </button>
        </div>
      </div>

      {/* Actual printable sheets */}
      <div className="bg-white border md:border-slate-200 rounded-3xl p-8 md:p-14 shadow-lg space-y-12 max-w-4xl mx-auto print:border-none print:shadow-none print:p-0 font-serif text-slate-800">
        
        {/* Cover Page */}
        {includeCover && (
          <div className="min-h-[750px] flex flex-col justify-between py-12 border-b-2 border-slate-200 print:min-h-screen print:border-b-0 print:border-dashed">
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <img
                  src={inamigosLogo}
                  alt="InAmigos Foundation Logo"
                  className="w-12 h-12 p-2 bg-white object-contain rounded-xl border border-slate-200/80 shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <span className="text-xs font-black uppercase text-slate-400 tracking-widest font-sans">InAmigos Consulting</span>
              </div>
            </div>

            <div className="space-y-6 my-auto">
              <span className="text-blue-600 font-extrabold uppercase tracking-widest text-[11px] font-sans block">Official Internship Website Portfolio</span>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Website Audit & <br/>
                <span className="text-blue-700 font-display">Improvement Report</span>
              </h1>
              <div className="w-20 h-1 bg-blue-600" />
              <p className="text-xs md:text-sm text-slate-500 max-w-xl font-sans leading-relaxed">
                A comprehensive engineering, accessibility, and content improvement critique analyzing visual gaps, user flows errors, and copywriting overhauls across the primary screens of {targetOrg}.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 border-t border-slate-100 text-xs font-sans">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Prepared By:</span>
                <p className="font-extrabold text-slate-800 mt-1">{analystName}</p>
                <p className="text-[10px] text-slate-500">Website Quality Analyst</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Prepared For:</span>
                <p className="font-extrabold text-slate-850 mt-1">{targetOrg}</p>
                <p className="text-[10px] text-slate-500">Section-8 NGO</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Supervised Under:</span>
                <p className="font-extrabold text-slate-800 mt-1">{supervisor}</p>
                <p className="text-[10px] text-slate-500">Internship reviewer</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Submission Date:</span>
                <p className="font-extrabold text-slate-800 mt-1">{reportDate}</p>
                <p className="text-[10px] text-slate-500">Evaluation Cycle 2026</p>
              </div>
            </div>
          </div>
        )}

        {/* Section 1 & 2: UI/UX Audit Specification */}
        {includeVisual && (
          <div className="space-y-6 pt-6 border-b-2 border-slate-200 pb-12 page-break-after print:min-h-screen">
            <div className="flex items-end justify-between">
              <h2 className="text-lg uppercase font-bold text-slate-400 tracking-wider font-sans">Section 1: Visual & Layout Audit</h2>
              <span className="text-xs text-slate-400 font-mono">1.0 Specification Worksheet</span>
            </div>
            
            <div className="space-y-4 font-sans text-xs text-slate-600">
              <h3 className="text-sm font-extrabold text-slate-900 font-serif h3-printable">Color and Typography Assessment Results</h3>
              <p className="leading-relaxed">
                Color combinations on the InAmigos homepage primary menu fail standard web contrast recommendations. 
                Slate secondary texts (specifically hex code `#718096`) are rendered over white backdrops, dropping accessibility ratios beneath 3.8:1. 
                White thin text cards overlay background carousels without any dark mask overlays, reducing readability for visitors with moderate visual impairments.
              </p>

              <h4 className="text-xs font-extrabold text-slate-800">Critical Visual Flaw Matrix</h4>
              <div className="space-y-3 pt-2">
                {VISUAL_FLAWS.map(flaw => (
                  <div key={flaw.id} className="border border-slate-200 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between font-extrabold text-slate-850 font-sans">
                      <span>• {flaw.flawType}</span>
                      <span className="text-blue-700 uppercase tracking-widest text-[10px]">Impact: {flaw.impactScore}/10</span>
                    </div>
                    <p className="text-[11px] text-slate-500 pl-3 leading-normal">{flaw.currentIssue}</p>
                    <div className="bg-slate-900 rounded p-2 text-[9px] font-mono text-slate-300 overflow-x-auto whitespace-pre pr-4 pl-4 leading-normal select-all">
                      {flaw.cssSolution}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Section 3: Screen Annotations Guide */}
        {includeAnnotations && (
          <div className="space-y-8 pt-6 border-b-2 border-slate-200 pb-12 page-break-after print:min-h-screen">
            <div className="flex items-end justify-between">
              <h2 className="text-lg uppercase font-bold text-slate-400 tracking-wider font-sans">Section 3: Screen-by-Screen Annotations</h2>
              <span className="text-xs text-slate-400 font-mono">3.0 Complete Guide Deck</span>
            </div>

            <div className="space-y-6 font-sans text-xs text-slate-700">
              {SCREENSHOT_REPORT.map((screen, sIdx) => (
                <div key={screen.id} className="border-t border-slate-100 pt-6 space-y-4">
                  <div className="flex items-center space-x-2">
                    <span className="w-5 h-5 rounded bg-blue-100 text-blue-800 text-[10px] font-extrabold flex items-center justify-center font-mono">
                      {sIdx + 1}
                    </span>
                    <h4 className="text-xs font-extrabold text-slate-900 font-serif">Screen Audit Frame: {screen.title}</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 pl-7 italic">Page Context: https://{screen.pageUrl}</p>

                  <div className="pl-7 space-y-4">
                    {screen.annotations.map((ann, aIdx) => (
                      <div key={ann.id} className="border-l-2 border-blue-500 pl-4 space-y-2">
                        <div className="flex justify-between items-center bg-slate-50 px-3 py-1.5 rounded-r-lg">
                          <span className="font-extrabold text-slate-800">Pin {aIdx + 1}: {ann.location}</span>
                          <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                            ann.severity === 'critical' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {ann.severity}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] mt-1 leading-relaxed">
                          <div>
                            <span className="font-bold text-red-600 block flex items-center"><AlertTriangle size={10} className="mr-1" /> Current Issue:</span>
                            <p className="text-slate-500 font-sans">{ann.issue}</p>
                          </div>
                          <div>
                            <span className="font-bold text-blue-705 block flex items-center font-sans"><Check size={8} className="mr-0.5 mt-0.5" /> Recommended Redesign/Fix:</span>
                            <p className="text-slate-650 font-sans font-bold">{ann.fix}</p>
                          </div>
                        </div>

                        {ann.codeSnippet && (
                          <div className="bg-slate-950 text-[9px] font-mono text-slate-200 p-2 rounded overflow-x-auto select-all leading-normal mt-2">
                            {ann.codeSnippet}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 4: Copywriting Specifications */}
        {includeCopy && (
          <div className="space-y-6 pt-6 border-b-2 border-slate-200 pb-12 page-break-after print:min-h-screen">
            <div className="flex items-end justify-between">
              <h2 className="text-lg uppercase font-bold text-slate-400 tracking-wider font-sans">Section 4: Professional Copywriting</h2>
              <span className="text-xs text-slate-400 font-mono">4.0 Content Deck</span>
            </div>

            <div className="space-y-6 font-sans text-xs text-slate-700">
              <p className="leading-relaxed">
                Generic summaries from InAmigos website were redrafted to evoke deep emotional empathy, action-oriented commitment, and trust. 
                The optimized texts emphasize regional engagement details to increase donor conversion results.
              </p>

              <div className="space-y-5">
                {COPYWRITING_DATA.map(item => (
                  <div key={item.id} className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                    <div className="bg-slate-50 p-3 border-b border-slate-200">
                      <h4 className="font-bold text-slate-900 font-serif">{item.sectionTitle}</h4>
                    </div>
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] leading-relaxed">
                      <div className="text-slate-400 italic">
                        <span className="block font-bold text-slate-500 uppercase text-[9px] tracking-wider mb-1">Original Draft:</span>
                        "{item.originalText}"
                      </div>
                      <div className="text-slate-800 font-bold border-l border-blue-500 pl-4 bg-blue-50/5 p-2 rounded-r">
                        <span className="block font-bold text-blue-800 uppercase text-[9px] tracking-wider mb-1">Revamped High-Impact Alignment Copy:</span>
                        "{item.polishedText}"
                      </div>
                    </div>
                    <div className="bg-slate-50/80 px-4 py-2 border-t border-slate-200 text-[10px] text-slate-500 flex justify-between">
                      <span>• Tonal Instruction: {item.tonalObjective}</span>
                      <span className="font-bold text-blue-700">Goal: {item.engagementEstimate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Chronological Improvement Timeline */}
        {includeTimeline && (
          <div className="space-y-6 pt-6 print:min-h-screen">
            <div className="flex items-end justify-between">
              <h2 className="text-lg uppercase font-bold text-slate-400 tracking-wider font-sans">Refactoring Roadmap</h2>
              <span className="text-xs text-slate-400 font-mono">5.0 Phased Timeline</span>
            </div>

            <div className="space-y-5 font-sans text-xs text-slate-700">
              <p className="leading-relaxed">
                Suggested 6-week operational schedule to implement these recommendations:
              </p>

              <div className="space-y-4">
                {IMPROVEMENT_TIMELINE.map((time, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4.5 flex items-start space-x-3.5">
                    <div className="bg-blue-600 text-white p-2 rounded-lg mt-0.5 shrink-0 flex items-center justify-center">
                      <Clock size={16} />
                    </div>
                    <div className="space-y-1 grow">
                      <div className="flex justify-between items-center">
                        <h4 className="font-extrabold text-slate-900 text-xs font-serif">{time.phase}</h4>
                        <span className="font-bold text-blue-700 bg-blue-100/60 px-2 py-0.5 rounded text-[10px] font-sans">{time.timeline}</span>
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-500 text-[11px] pt-1">
                        {time.actions.map((act, aIdx) => (
                          <li key={aIdx}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
