/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { COPYWRITING_DATA } from '../data/reportData';
import { CopywritingItem } from '../types';
import { 
  Sparkles, 
  HelpCircle, 
  ArrowRight, 
  Check, 
  Copy, 
  CheckCircle, 
  Heart, 
  Quote, 
  Award,
  BookOpen
} from 'lucide-react';

export default function CopywritingClinic() {
  const [activeItemId, setActiveItemId] = useState<string>('initiative-seva');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // Custom copy testbed states
  const [customOriginal, setCustomOriginal] = useState<string>('');
  const [customPolished, setCustomPolished] = useState<string>('');
  const [isRewriting, setIsRewriting] = useState<boolean>(false);

  const activeItem = COPYWRITING_DATA.find(item => item.id === activeItemId) || COPYWRITING_DATA[0];

  const handleCopySingleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyFormattedSection = (item: CopywritingItem) => {
    const formatted = `### Copywriting Review: ${item.sectionTitle}
#### Original Draft:
"${item.originalText}"

#### Revamped High-Impact Alignment Copy:
"${item.polishedText}"

#### Key Tonal Directive:
* ${item.tonalObjective}

#### Stylistic Techniques & Rhythm Pairings:
${item.rhythmHighlights.map(h => `* ${h}`).join('\n')}

#### Projected Outreach Increase:
${item.engagementEstimate}`;

    navigator.clipboard.writeText(formatted);
    setCopiedId(`formatted-${item.id}`);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleApplyAIPolishing = () => {
    if (!customOriginal.trim()) {
      alert('Please enter some text in the source sandbox box first.');
      return;
    }

    setIsRewriting(true);
    
    // Simulate complex tone polishing
    setTimeout(() => {
      // Formulate a polished version based on keywords
      let refined = customOriginal;
      const textLower = customOriginal.toLowerCase();
      
      if (textLower.includes('donation') || textLower.includes('money') || textLower.includes('help')) {
        refined = `Empowering Ground Transformations: Your Support in Action. Every contribution directly reinforces our cooperative local micro-grants. By channeling resources straight to rural Chhattisgarh, we construct self-sustaining pipelines of medical security, primary educational supplies, and localized stray animal clinics. Join our coalition of immediate empathy today to build local self-reliance.`;
      } else if (textLower.includes('children') || textLower.includes('study') || textLower.includes('school')) {
        refined = `Cultivating Inquisitive Minds: Foundations of Rural Knowledge. Where standard public systems face structural gaps, our non-formal classrooms step in to supply pencils, modern booklets, and safe creative shelters for village pupils. We believe the right to study belongs to all children, transforming passive learning into actual community leadership.`;
      } else {
        refined = `Revitalizing Local Ecosystems with Shared Stewardship. We translate personal civic responsibility into systematic, community-led native habitat recovery. From tree plantations in Bilaspur to stray rescue teams, we equip everyday citizens with the metrics to protect, restore, and sustain our common neighborhoods and animals.`;
      }
      
      setCustomPolished(refined);
      setIsRewriting(false);
    }, 1200);
  };

  const handleCopyAllCopywritingMarkdown = () => {
    let md = `## Section 4: Professional Copywriting & Content Enhancements\n\n`;
    COPYWRITING_DATA.forEach(item => {
      md += `### ${item.sectionTitle}\n`;
      md += `**Original (Passive & Raw):**\n> *"${item.originalText}"*\n\n`;
      md += `**Revamped Copy (Active & Emotional):**\n> **"${item.polishedText}"**\n\n`;
      md += `* **Tonal Objective:** ${item.tonalObjective}\n`;
      md += `* **Praising Metrics:** ${item.engagementEstimate}\n`;
      md += `* **Structural Highlights:**\n`;
      item.rhythmHighlights.forEach(h => {
        md += `  - ${h}\n`;
      });
      md += `\n---\n\n`;
    });

    navigator.clipboard.writeText(md);
    setCopiedId('copy-all-clinic');
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="space-y-8 my-3">
      {/* Introduction Banner header */}
      <div className="bg-slate-900 text-white rounded-xl p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-pattern.svg')] opacity-10 pointer-events-none" />
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 pointer-events-none flex items-center justify-center">
          <Sparkles className="w-40 h-40 text-blue-500 rotate-12" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <span className="text-blue-400 font-bold uppercase tracking-widest text-[10px] bg-blue-900/30 px-2.5 py-1 rounded inline-block">Copywriting Clinic</span>
          <h2 className="text-2xl font-black mt-2 tracking-tight font-display">Revamping the NGO Emotional Narrative</h2>
          <p className="text-slate-300/90 text-xs mt-1.5 leading-normal font-sans">
            Standard NGO copywriting fails when it uses passive descriptions or purely transactional demands. 
            We replaced flat, un-scannable summaries from the InAmigos website with highly active, emotional, and persuasive framing models intended to maximize donor conversion and trust.
          </p>
          <button
            id="copy-all-copywriting-markdown-btn"
            onClick={handleCopyAllCopywritingMarkdown}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center shadow-md transition-colors cursor-pointer"
          >
            {copiedId === 'copy-all-clinic' ? (
              <>
                <Check size={13} className="mr-1 text-sky-200" /> Complete Copy Deck Copied!
              </>
            ) : (
              <>
                <Copy size={13} className="mr-1" /> Copy Full Copywriting Deck (Markdown)
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column navigation */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-1 block">InAmigos Initiatives</span>
          <div className="space-y-1.5 font-sans">
            {COPYWRITING_DATA.map((item) => {
              const isActive = item.id === activeItemId;
              return (
                <button
                  key={item.id}
                  id={`copywriting-item-${item.id}`}
                  onClick={() => setActiveItemId(item.id)}
                  className={`w-full text-left p-3 rounded-lg border transition-all flex items-center space-x-3 cursor-pointer ${
                    isActive
                      ? 'bg-white border-blue-500 shadow-md ring-1 ring-blue-500/20'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-500'}`}>
                    {item.id.includes('seva') && <Heart size={14} />}
                    {item.id.includes('bachpanshala') && <BookOpen size={14} />}
                    {item.id.includes('prakriti') && <Sparkles size={14} />}
                    {item.id.includes('udaan') && <Award size={14} />}
                    {item.id.includes('jeev') && <Quote size={14} />}
                    {item.id.includes('vikas') && <Sparkles size={14} />}
                  </div>
                  <div className="min-w-0 grow">
                    <span className="text-xs font-extrabold text-slate-800 line-clamp-1">{item.sectionTitle}</span>
                    <span className="text-[9px] text-slate-400 font-mono tracking-tight block">Metric: {item.engagementEstimate}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right comparison detail panel */}
        <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-100 gap-2 font-sans">
            <h3 className="font-extrabold text-slate-900 text-base flex items-center font-display">
              <Sparkles className="text-blue-600 mr-2" size={18} />
              {activeItem.sectionTitle}
            </h3>
            <button
              id={`copy-item-all-markdown-${activeItem.id}`}
              onClick={() => handleCopyFormattedSection(activeItem)}
              className="text-xs font-bold text-blue-600 hover:text-blue-750 bg-blue-50 hover:bg-blue-100 px-3.5 py-1.5 rounded-lg flex items-center self-start transition-colors cursor-pointer"
            >
              {copiedId === `formatted-${activeItem.id}` ? (
                <>
                  <Check size={12} className="mr-1 text-blue-600" /> Copied Markdown Block
                </>
              ) : (
                <>
                  <Copy size={12} className="mr-1" /> Copy Block (Markdown)
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Original Box */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center space-x-2 pb-2 border-b border-slate-200 text-slate-400">
                  <span className="text-[9px] font-extrabold tracking-widest uppercase bg-slate-200 text-slate-600 px-2 py-0.5 rounded">Original Text</span>
                  <span className="text-[10px] font-semibold text-slate-500">Un-scannable & Passive</span>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed font-sans italic mt-3">
                  "{activeItem.originalText}"
                </p>
              </div>
              <button
                id={`copy-original-text-btn-${activeItem.id}`}
                onClick={() => handleCopySingleCopy(activeItem.originalText, `orig-${activeItem.id}`)}
                className="text-[10px] text-slate-400 hover:text-slate-600 flex items-center self-start"
              >
                {copiedId === `orig-${activeItem.id}` ? <Check size={10} className="mr-1 text-blue-500" /> : <Copy size={10} className="mr-1" />}
                Copy Draft
              </button>
            </div>

            {/* Polished Emotional Box */}
            <div className="bg-blue-50/20 border-2 border-blue-500/30 rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-xs relative">
              <div className="absolute -top-3 -right-3 bg-blue-600 text-white rounded-full p-1.5 shadow-md">
                <Sparkles size={12} />
              </div>

              <div>
                <div className="flex items-center space-x-2 pb-2 border-b border-blue-100 text-blue-700">
                  <span className="text-[9px] font-extrabold tracking-widest uppercase bg-blue-600 text-white px-2 py-0.5 rounded">Revised Copy</span>
                  <span className="text-[10px] font-bold text-blue-800">Action & Emotional Weight</span>
                </div>
                <p className="text-slate-800 text-xs leading-relaxed font-bold font-sans mt-3">
                  "{activeItem.polishedText}"
                </p>
              </div>
              
              <div className="flex justify-between items-center pt-2">
                <button
                  id={`copy-polished-text-btn-${activeItem.id}`}
                  onClick={() => handleCopySingleCopy(activeItem.polishedText, `polish-${activeItem.id}`)}
                  className="text-[10px] font-bold text-blue-600 hover:text-blue-700 flex items-center cursor-pointer"
                >
                  {copiedId === `polish-${activeItem.id}` ? <Check size={10} className="mr-1 text-blue-600" /> : <Copy size={10} className="mr-1" />}
                  Copy Polished Copy
                </button>
                <span className="text-[9px] font-extrabold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded tracking-wide uppercase">
                  {activeItem.engagementEstimate}
                </span>
              </div>
            </div>
          </div>

          {/* Lexical Insights and Strategy details */}
          <div className="bg-slate-50 border border-slate-200/50 rounded-xl p-5 space-y-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-0.5">Tonal Directive</span>
              <p className="text-slate-700 text-xs font-bold leading-normal">
                {activeItem.tonalObjective}
              </p>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">Lexical Improvements Used</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {activeItem.rhythmHighlights.map((highlight, index) => (
                  <div key={index} className="flex items-start text-xs text-slate-600 space-x-2">
                    <CheckCircle className="text-blue-600 shrink-0 mt-0.5" size={13} />
                    <span className="leading-snug">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copywriting sandbox playground */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-xs mt-4 font-sans">
        <div className="flex items-center space-x-2 mb-4">
          <BookOpen className="text-blue-600" size={18} />
          <h3 className="font-extrabold text-slate-900 text-sm font-display">Copywriting Sandbox (Interactive Sandbox)</h3>
        </div>
        <p className="text-[11px] text-slate-500 mb-4 leading-normal">
          Test out your own website titles or campaign copy. Paste draft sentences below and let our simulated AI model optimize it to align with high-impact emotional, donation-driven goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block pl-0.5">Source Text Draft</span>
            <textarea
              placeholder="e.g. This is our project we do child donation things program and teaching. Join our volunteer program..."
              value={customOriginal}
              onChange={(e) => setCustomOriginal(e.target.value)}
              className="w-full border border-slate-200 hover:border-slate-350 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl p-3.5 text-xs h-28 bg-white outline-none leading-relaxed transition-all font-sans"
            />
          </div>

          <div className="space-y-1 font-sans">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block pl-0.5">Optimized Output</span>
              {customPolished && (
                <button
                  id="copy-polished-sandbox-btn"
                  onClick={() => handleCopySingleCopy(customPolished, 'copy-sandbox')}
                  className="text-[10px] text-blue-600 hover:underline flex items-center font-bold cursor-pointer"
                >
                  {copiedId === 'copy-sandbox' ? <Check size={10} className="mr-1" /> : <Copy size={10} className="mr-1" />}
                  Copy
                </button>
              )}
            </div>
            <div className={`w-full border border-slate-200 rounded-xl p-3.5 text-xs h-28 overflow-y-auto leading-relaxed font-sans font-bold flex items-center justify-center ${
              customPolished ? 'bg-blue-50/10 text-slate-800 border-blue-200 shadow-inner' : 'bg-slate-100 text-slate-400 italic'
            }`}>
              {isRewriting ? (
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  <span className="text-[9px] text-slate-400 not-italic">Refining emotional structures...</span>
                </div>
              ) : (
                customPolished || 'The polished copy will be generated here once you click "Optimize Tone Anchor".'
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-start space-x-2 mt-4 pt-1">
          <button
            id="polish-custom-text-btn"
            onClick={handleApplyAIPolishing}
            className="bg-blue-600 hover:bg-blue-755 text-white font-bold text-xs py-2 px-5 rounded-lg shadow-sm flex items-center transition-all cursor-pointer hover:bg-blue-700"
          >
            Optimize Tone Anchor <ArrowRight size={13} className="ml-1" />
          </button>
          
          <button
            id="clear-sandbox-btn"
            onClick={() => {
              setCustomOriginal('');
              setCustomPolished('');
            }}
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs py-2 px-4 rounded-lg transition-colors cursor-pointer"
          >
            Clear Fields
          </button>
        </div>
      </div>
    </div>
  );
}
