/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { VISUAL_FLAWS } from '../data/reportData';
import { 
  Palette, 
  HelpCircle, 
  Check, 
  Copy, 
  Code, 
  Grid, 
  Activity, 
  Sparkles,
  Accessibility,
  Eye,
  CheckCircle2,
  XCircle,
  FileText
} from 'lucide-react';

export default function UiUxAuditView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8 my-3">
      {/* Visual & Layout Audit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Colors and Typo Auditing lists */}
        <div className="lg:col-span-6 space-y-6">
          {/* Color Audit */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center font-display">
              <Palette className="text-blue-600 mr-2 shrink-0" size={18} />
              Color Palette & Contrast Ratio Assessment
            </h3>
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
              The existing layout relies on saturated primary greens and thin-weight slate grays. 
              Several elements fail WCAG 2.1 Contrast standards for legible reading, making it difficult for older or visually-impaired visitors.
            </p>

            <div className="space-y-3.5 pt-1.5">
              {/* Green Primary */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#16A34A] rounded-lg shadow-inner border border-emerald-400" />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Current Saturated Green</span>
                    <span className="font-mono text-[9px] text-[#16A34A] font-bold font-mono">#16A34A (CSS Green-600)</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase bg-red-100 text-red-700 border border-red-200 block">
                    Fails AA Contrast
                  </span>
                  <span className="text-[8px] text-slate-400 mt-0.5 block font-mono">Ratio: 3.1:1 on White</span>
                </div>
              </div>

              {/* Slate Body Text */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#718096] rounded-lg shadow-inner" />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Current Body Gray</span>
                    <span className="font-mono text-[9px] text-slate-500 font-bold font-mono">#718096 (Thin Slate Body)</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase bg-red-100 text-red-700 border border-red-200 block border-dashed">
                    Fails AA Web Text
                  </span>
                  <span className="text-[8px] text-slate-400 mt-0.5 block font-mono">Ratio: 3.8:1 on White</span>
                </div>
              </div>

              {/* Proposed Blue Core Accent */}
              <div className="bg-blue-50/40 p-3 rounded-xl border-2 border-blue-500/20 flex items-center justify-between relative shadow-xs">
                <div className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white rounded-full p-0.5 shadow">
                  <Check size={8} />
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#1e3a8a] rounded-lg shadow-inner" />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Proposed Corporate Navy Blue</span>
                    <span className="font-mono text-[9px] text-blue-800 font-bold font-mono">#1E3A8A (Blue-900 Accent)</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase bg-blue-100 text-blue-800 border border-blue-200 block">
                    Passes AAA Standard
                  </span>
                  <span className="text-[8px] text-blue-600 mt-0.5 block font-mono">Ratio: 11.2:1 (Ideal)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Typography Scale Audit */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center font-display">
              <Activity className="text-blue-600 mr-2 shrink-0" size={18} />
              Typographic Weights & Hierarchy Refactoring
            </h3>
            
            <div className="space-y-4 text-xs">
              <div className="pb-3 border-b border-slate-100 flex items-start space-x-3.5">
                <div className="text-slate-400 bg-red-50 p-1 rounded-md text-red-500 shrink-0">
                  <XCircle size={14} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs">Unstyled Text-Blocks & Poor Line Heights</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5 font-sans">
                    About Us content runs full-width on monitors with thin weights, yielding high eye strain and mental fatigue. 
                    Blog title cards utilize default fonts without truncation safeguards, throwing grid items out of alignment on screen.
                  </p>
                </div>
              </div>

              {/* Contrast typography framework */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-3 font-sans">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono uppercase bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded">Proposed Headings Pair (Space Grotesk)</span>
                  <h4 className="text-base font-extrabold tracking-tight text-slate-900 leading-tight">
                    Project Bachpanshala Educational Programs
                  </h4>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono uppercase bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-sans">Proposed Body Paragraph (Inter, Slate-700)</span>
                  <p className="text-slate-700 text-xs leading-relaxed font-normal">
                    Underneath makeshift structures and seasonal shelters, we deliver essential textbooks, foundational learning structures, and direct pencils packages to rural families. Our goal is to prevent early educational dropout zones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CSS layout refactoring code comparisons */}
        <div className="lg:col-span-6 space-y-6">
          {/* Layout Audit */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center font-display">
              <Grid className="text-blue-600 mr-2 shrink-0" size={18} />
              Refactoring Layout Systems: CSS Grid vs Overlapping CSS
            </h3>
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
              The existing website utilizes absolute positions, irregular margins, and dissimilar padding boxes (e.g. gray border contacts forms alongside thin left listings, raw grisly crops for team portraits). 
              Implementing modern, bullet-proof CSS Grid flex-layouts solves layout issues.
            </p>

            {/* Code blueprint example block */}
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-slate-900 text-slate-400 text-[10px] px-4 py-2 rounded-t-xl border-b border-slate-800">
                <span className="font-mono text-blue-400 font-bold block">12-Column Responsive CSS Grid Blueprint</span>
                <button
                  id="copy-css-grid-blueprint-btn"
                  onClick={() => handleCopyCode(`/* Custom Tailwind-compatible responsive structure */
.about-grid-panel {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 2rem;
}
@media (min-width: 768px) {
  .about-grid-panel {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .about-text-column {
    grid-column: span 7 / span 7;
  }
  .about-trust-column {
    grid-column: span 5 / span 5;
  }
}`, 'grid-code')}
                  className="text-slate-400 hover:text-white flex items-center cursor-pointer"
                >
                  {copiedId === 'grid-code' ? <Check size={11} className="mr-0.5 text-blue-400" /> : <Copy size={11} className="mr-0.5" />}
                  Copy Code
                </button>
              </div>
              <div className="bg-slate-900 text-[10px] font-mono text-slate-300 p-4 rounded-b-xl overflow-x-auto whitespace-pre leading-normal border border-slate-800">
                {`/* Custom Tailwind-compatible responsive structure */
.about-grid-panel {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 2rem;
}
@media (min-width: 768px) {
  .about-grid-panel {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .about-text-column {
    grid-column: span 7 / span 7;
  }
  .about-trust-column {
    grid-column: span 5 / span 5;
  }
}`}
              </div>
            </div>
          </div>

          {/* User Experience & Accessibility section */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center font-display">
              <Accessibility className="text-blue-600 mr-2 shrink-0" size={18} />
              UX & Web Accessibility Rules (A11y Checks)
            </h3>
            
            <div className="space-y-4.5 text-xs text-slate-650">
              <div className="flex space-x-3 items-start pb-3 border-b border-slate-100">
                <div className="bg-blue-50 text-blue-750 p-1.5 rounded-lg shrink-0 mt-0.5">
                  <CheckCircle2 size={13} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-950 text-xs">Clear Call-To-Actions (CTAs)</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5 font-sans">
                    Elevate actions from plain primary boxes to hover-scaling panels utilizing high-contrast gold backgrounds for high urgency (such as "Support Fundraiser").
                  </p>
                </div>
              </div>

              <div className="flex space-x-3 items-start pb-3 border-b border-slate-100">
                <div className="bg-blue-50 text-blue-755 p-1.5 rounded-lg shrink-0 mt-0.5">
                  <CheckCircle2 size={13} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-950 text-xs">Semantic Elements & Labelings</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5 font-sans">
                    Include clean `aria-label` tags on the email signup form components in the footer and utilize proper semantic headings (`&lt;h1&gt;`, `&lt;h2&gt;`) to direct users with screen readers.
                  </p>
                </div>
              </div>

              <div className="flex space-x-3 items-start">
                <div className="bg-blue-50 text-blue-755 p-1.5 rounded-lg shrink-0 mt-0.5">
                  <CheckCircle2 size={13} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-950 text-xs text-sans font-sans">Images Alternative Texts (Alt tags)</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5 font-sans">
                    The Ground Work Gallery page currently displays images with missing `alt` description text, blocking search engine discoverability. 
                    Add specific descriptions, e.g., `alt="Project Sewa hot meals nutrition package delivery in Chhattisgarh"` to guarantee accessibility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Screen-by-Screen Table summary listing for the Word Document */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm mt-4">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 gap-2 mb-4 font-sans">
          <div className="flex items-center space-x-2">
            <FileText className="text-blue-600" size={18} />
            <h3 className="font-extrabold text-slate-900 text-sm font-display">Critical Technical Flaws & Code Repositories</h3>
          </div>
          <button
            id="copy-all-flaws-markdown-btn"
            onClick={() => handleCopyCode(
              `## Critical UI/UX Technical Flaws - InAmigos Foundation\n\n` +
              VISUAL_FLAWS.map(f => 
                `### ${f.flawType}\n` +
                `- **Location:** ${f.location}\n` +
                `- **Impact Weight:** ${f.impactScore}/10\n` +
                `- **Detailed Breakdown:** ${f.currentIssue}\n` +
                `- **Code Refactoring Solution:**\n\`\`\`css\n${f.cssSolution}\n\`\`\`\n\n`
              ).join(''),
              'all-flaws'
            )}
            className="text-xs font-bold text-blue-600 hover:text-blue-705 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg flex items-center transition-colors cursor-pointer"
          >
            {copiedId === 'all-flaws' ? <Check size={12} className="mr-1 text-blue-600" /> : <Copy size={12} className="mr-1" />}
            Copy Table Data (Markdown)
          </button>
        </div>

        <div className="overflow-x-auto border border-slate-100 rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 uppercase tracking-wider text-[10px] font-extrabold font-sans">
                <th className="p-4">Visual Flaw & Severity</th>
                <th className="p-4">Location</th>
                <th className="p-4">Current Assessment Profile</th>
                <th className="p-4">Refactoring Blueprint</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 text-slate-700">
              {VISUAL_FLAWS.map((flaw) => (
                <tr key={flaw.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 align-top">
                    <span className="font-extrabold text-slate-850 block">{flaw.flawType}</span>
                    <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wide mt-2 ${
                      flaw.impactScore >= 9 ? 'bg-red-50 text-red-700 border border-red-200' :
                      flaw.impactScore >= 7 ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                      'bg-amber-50 text-amber-600 border-amber-100 border'
                    }`}>
                      Impact: {flaw.impactScore}/10
                    </span>
                  </td>
                  <td className="p-4 align-top font-bold text-slate-600 font-sans">
                    {flaw.location}
                  </td>
                  <td className="p-4 align-top text-slate-500 leading-relaxed max-w-sm font-medium">
                    {flaw.currentIssue}
                  </td>
                  <td className="p-4 align-top">
                    <div className="relative">
                      <pre className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-[9px] font-mono text-slate-300 max-h-[140px] overflow-y-auto whitespace-pre leading-normal max-w-xs">
                        {flaw.cssSolution}
                      </pre>
                      <button
                        id={`copy-flaw-code-btn-${flaw.id}`}
                        onClick={() => handleCopyCode(flaw.cssSolution, flaw.id)}
                        className="absolute right-1 top-1 bg-slate-800 hover:bg-slate-705 p-1 text-slate-300 hover:text-white rounded transition-colors cursor-pointer"
                        title="Copy Code"
                      >
                        {copiedId === flaw.id ? <Check size={10} className="text-blue-400" /> : <Copy size={10} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
