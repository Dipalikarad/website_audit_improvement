/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import inamigosLogo from './assets/images/inamigos_logo_1780133332843.png';
import inamigosBlackLogo from './assets/images/inamigos_black_logo_1780133799880.png';
import { motion, AnimatePresence } from 'motion/react';
import IndicatorRing from './components/IndicatorRing';
import Annotator from './components/Annotator';
import CopywritingClinic from './components/CopywritingClinic';
import UiUxAuditView from './components/UiUxAuditView';
import ExportPanel from './components/ExportPanel';
import { METRICS_DATA, VISUAL_FLAWS, SCREENSHOT_REPORT, COPYWRITING_DATA } from './data/reportData';
import { 
  FileText, 
  Camera, 
  Sparkles, 
  Grid, 
  Printer, 
  HelpCircle, 
  ShieldAlert, 
  Zap, 
  UserCheck, 
  ClipboardCheck,
  Award,
  Calendar,
  AlertOctagon,
  ChevronRight,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MapPin,
  Mail,
  Send
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'annotator' | 'uiux' | 'copywriting' | 'export'>('overview');
  const [activeMetricId, setActiveMetricId] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Compute metrics totals
  const totalPins = SCREENSHOT_REPORT.reduce((acc, curr) => acc + curr.annotations.length, 0);
  const totalFlaws = VISUAL_FLAWS.length;
  const totalCopyItems = COPYWRITING_DATA.length;
  const criticalCount = SCREENSHOT_REPORT.flatMap(s => s.annotations).filter(a => a.severity === 'critical').length;
  const highCount = SCREENSHOT_REPORT.flatMap(s => s.annotations).filter(a => a.severity === 'high').length;

  const activeMetric = METRICS_DATA.find(m => m.id === activeMetricId);

  // Function to switch tabs and optionally clear metrics
  const handleTabChange = (tab: 'overview' | 'annotator' | 'uiux' | 'copywriting' | 'export') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col justify-between selection:bg-blue-500 selection:text-white">
      
      {/* Absolute Utility Banner on Top (print hidden) */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-6 flex justify-between items-center print:hidden border-b border-slate-800">
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-[10px] bg-slate-800 px-2.5 py-0.5 rounded text-blue-400 font-extrabold uppercase tracking-wide">
            Internal Audit Dossier
          </span>
          <span className="text-slate-400 text-[11px] font-mono">
            Target URL: inamigosfoundation.org.in
          </span>
        </div>
        <div className="flex items-center space-x-2 text-[11px] font-medium text-slate-400">
          <Phone size={11} className="text-blue-500" />
          <span>Support Desk: support@inamigosfoundation.org.in</span>
        </div>
      </div>

      {/* Main Core Header Wrapper */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-250/90 sticky top-0 z-50 shadow-xs print:hidden">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleTabChange('overview')}>
            <img
              src={inamigosLogo}
              alt="InAmigos Foundation Logo"
              className="w-12 h-12 p-2 bg-white object-contain rounded-xl shadow-xs border border-slate-200/60 transition-all hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="text-sm font-display font-black tracking-tight text-slate-900">InAmigos Foundation</h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider font-extrabold">WEBSITE IMPROVEMENT AUDIT</p>
            </div>
          </div>

          {/* Navigators Tabs */}
          <nav className="flex space-x-1.5 md:space-x-3 font-sans">
            {[
              { id: 'overview', label: 'Dashboard', icon: ClipboardCheck },
              { id: 'annotator', label: 'Screen Annotations', icon: Camera, badge: totalPins },
              { id: 'uiux', label: 'UI/UX Visual Specs', icon: Grid, badge: totalFlaws },
              { id: 'copywriting', label: 'Emotional Copy Clinic', icon: Sparkles, badge: totalCopyItems },
              { id: 'export', label: 'PDF Compiler', icon: Printer }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-btn-${tab.id}`}
                  onClick={() => handleTabChange(tab.id as any)}
                  className={`relative py-1.5 px-3 md:px-4 rounded-xl text-xs font-extrabold tracking-tight transition-all flex items-center space-x-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10'
                      : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100 bg-transparent'
                  }`}
                >
                  <Icon size={13} />
                  <span className="hidden md:inline">{tab.label}</span>
                  {tab.badge && (
                    <span className={`px-1.5 py-0.5 rounded-full font-mono text-[9px] font-extrabold ml-1 leading-none ${
                      isActive ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-705'
                    }`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

        </div>
      </header>

      {/* Primary Layout Frame */}
      <main className="grow max-w-7xl w-full mx-auto p-6 space-y-6 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="focus:outline-none"
          >
            
            {/* Overview / Dashboard */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                
                {/* Intro Hero with Key Stats */}
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-2xl space-y-3">
                    <div className="flex items-center space-x-2">
                      <span className="h-2 w-2 rounded-full bg-blue-500 animate-ping inline-block" />
                      <span className="text-[10px] uppercase tracking-widest font-extrabold text-blue-600 font-sans">
                        Audit Dossier compiled successfully
                      </span>
                    </div>
                    <h2 className="text-2xl font-display font-black text-slate-900 tracking-tight leading-tight">
                      Comprehensive Performance & Accessibility Audit Report
                    </h2>
                    <p className="text-slate-500 text-xs leading-relaxed font-sans font-medium">
                      Welcome to the InAmigos Foundation digital refurbishment workspace. 
                      Based on complete visual inspections of ground-level campaign files, registration directories, 
                      and help forms, we mapped layout failures and compiled copywriting assets. 
                      Navigate through our checklists to build your final Word/PDF portfolio submission.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2 text-[11px] font-bold">
                      <button 
                        id="hero-jump-to-annotator-btn"
                        onClick={() => handleTabChange('annotator')} 
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center transition-all cursor-pointer shadow-xs"
                      >
                        Explore Ground Screens <ChevronRight size={12} className="ml-0.5" />
                      </button>
                      <button 
                        id="hero-jump-to-copy-btn"
                        onClick={() => handleTabChange('copywriting')} 
                        className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2 rounded-xl transition-colors cursor-pointer border border-slate-200"
                      >
                        Review Rewritten Copy
                      </button>
                    </div>
                  </div>

                  {/* Visual Overview grid stats */}
                  <div className="grid grid-cols-2 gap-4 shrink-0 font-sans md:w-80">
                    <div className="bg-red-50/40 border border-red-100 rounded-2xl p-4 flex flex-col justify-between h-24">
                      <div className="flex items-center justify-between text-red-500">
                        <AlertOctagon size={16} />
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-red-600">Critical Gaps</span>
                      </div>
                      <div>
                        <span className="text-2xl font-extrabold text-slate-900 block leading-none">{criticalCount}</span>
                        <span className="text-[9px] text-slate-400 mt-1 block">Critical bugs detected</span>
                      </div>
                    </div>

                    <div className="bg-amber-50/40 border border-amber-100 rounded-2xl p-4 flex flex-col justify-between h-24">
                      <div className="flex items-center justify-between text-amber-500">
                        <ShieldAlert size={16} />
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-amber-600">High severity</span>
                      </div>
                      <div>
                        <span className="text-2xl font-extrabold text-slate-900 block leading-none">{highCount}</span>
                        <span className="text-[9px] text-slate-400 mt-1 block">High intensity spots</span>
                      </div>
                    </div>

                    <div className="bg-blue-55/30 border border-blue-100 rounded-2xl p-4 flex flex-col justify-between h-24" style={{ backgroundColor: 'rgba(59, 130, 246, 0.04)' }}>
                      <div className="flex items-center justify-between text-blue-600">
                        <UserCheck size={16} />
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-blue-600">Initiatives</span>
                      </div>
                      <div>
                        <span className="text-2xl font-extrabold text-slate-900 block leading-none">{totalCopyItems}</span>
                        <span className="text-[9px] text-slate-400 mt-1 block">Campaign decks written</span>
                      </div>
                    </div>

                    <div className="bg-indigo-50/30 border border-indigo-100 rounded-2xl p-4 flex flex-col justify-between h-24">
                      <div className="flex items-center justify-between text-indigo-505" style={{ color: '#6366f1' }}>
                        <Zap size={16} />
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-indigo-650" style={{ color: '#4f46e5' }}>Annotator</span>
                      </div>
                      <div>
                        <span className="text-2xl font-extrabold text-slate-900 block leading-none">{totalPins}</span>
                        <span className="text-[9px] text-slate-400 mt-1 block">Total screenshot pins</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rating score row blocks */}
                <div className="space-y-3">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-1 block">Lighthouse Engineering Ratings</span>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {METRICS_DATA.map((metric) => (
                      <IndicatorRing
                        key={metric.id}
                        score={metric.score}
                        label={metric.label}
                        category={metric.category}
                        colorClass={metric.color}
                        onClick={() => {
                          setActiveMetricId(activeMetricId === metric.id ? null : metric.id);
                        }}
                        isActive={activeMetricId === metric.id}
                      />
                    ))}
                  </div>

                  {/* Active metric details view card */}
                  <AnimatePresence>
                    {activeMetric && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-blue-50/30 border-2 border-blue-500/20 rounded-2xl p-4 text-xs overflow-hidden leading-normal font-sans"
                      >
                        <h4 className="font-extrabold text-slate-900 uppercase tracking-wide text-[11px] mb-1">
                          Refactoring Blueprint: {activeMetric.label} (Score: {activeMetric.score}/100)
                        </h4>
                        <p className="text-slate-650 mb-2 font-medium">
                          {activeMetric.description}
                        </p>
                        <p className="font-mono text-[10px] text-blue-700">
                          - WCAG Refactored Checklist Target: Ensure all foreground-background contrast indices achieve standard AA compliance (ratio ≥ 4.5:1).
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Interactive help cards dashboard */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  {/* Common Website errors summary */}
                  <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center space-x-2">
                      <ShieldAlert className="text-blue-600" size={18} />
                      <h3 className="font-extrabold text-slate-900 text-sm">Critical Website Gaps Detected</h3>
                    </div>
                    
                    <div className="space-y-3.5 text-xs">
                      <div className="flex space-x-3 items-start">
                        <div className="w-5 h-5 bg-red-100 text-red-700 text-[10px] font-bold rounded-lg flex items-center justify-center font-mono mt-0.5 shrink-0">1</div>
                        <div>
                          <h4 className="font-extrabold text-slate-900 text-xs">Broken Micro-Donation Target Catalyst</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5 font-sans">
                            The Causes directory (/causes) displays an empty result line with a literal "No Results" notice. Showing blank donation directories turns away visitors who want to support specific funds.
                          </p>
                        </div>
                      </div>

                      <div className="flex space-x-3 items-start border-t border-slate-100 pt-3">
                        <div className="w-5 h-5 bg-red-100 text-red-700 text-[10px] font-bold rounded-lg flex items-center justify-center font-mono mt-0.5 shrink-0">2</div>
                        <div>
                          <h4 className="font-extrabold text-slate-900 text-xs">White Text-to-Slide Overlay Contrast Failures</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5 font-sans">
                            The home slider is decorated with white typography overlays. These rest directly on lightly-cropped distribution package boxes with no backdrop masks, resulting in severe reading friction under bright light conditions.
                          </p>
                        </div>
                      </div>

                      <div className="flex space-x-3 items-start border-t border-slate-100 pt-3">
                        <div className="w-5 h-5 bg-orange-100 text-orange-700 text-[10px] font-bold rounded-lg flex items-center justify-center font-mono mt-0.5 shrink-0">3</div>
                        <div>
                          <h4 className="font-extrabold text-slate-900 text-xs">Irregular Team portrait assets and Typographic errors</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5 font-sans">
                            Volunteer profiles show non-uniform cropping orientations, grayscale masks, and spelling bugs ("member" capitalized inconsistently).
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Refactoring Strategy and Tips for the Document */}
                  <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center space-x-2">
                      <Zap className="text-blue-600" size={18} />
                      <h3 className="font-extrabold text-slate-900 text-sm">Refactoring Strategy & Internship Guidelines</h3>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed font-sans font-medium">
                      To compile a robust internship report, we recommend structuring your Word/PDF deck with specific technical criteria. Use the tools in our dashboard to populate each chapter:
                    </p>

                    <div className="space-y-3 pt-1 text-xs">
                      <div className="flex items-start space-x-3">
                        <div className="p-1 rounded bg-blue-50 text-blue-700 shrink-0 mt-0.5">
                          <ClipboardCheck size={14} className="text-blue-600" />
                        </div>
                        <div>
                          <span className="font-bold text-slate-900">Chapter 1: Visual & Layout Refactoring specs</span>
                          <p className="text-[11px] text-slate-500 font-sans">Copy active CSS layout fixes and WCAG ratio assessments from the <strong>Visual Specs</strong> worksheet.</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 border-t border-slate-100 pt-3">
                        <div className="p-1 rounded bg-blue-50 text-blue-700 shrink-0 mt-0.5">
                          <ClipboardCheck size={14} />
                        </div>
                        <div>
                          <span className="font-bold text-slate-900">Chapter 2: Comment Annotation Guide Pins</span>
                          <p className="text-[11px] text-slate-500 font-sans">Select screens inside the <strong>Screen Annotations</strong> module, view location details, and copy raw Markdown blocks.</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 border-t border-slate-100 pt-3">
                        <div className="p-1 rounded bg-blue-50 text-blue-700 shrink-0 mt-0.5">
                          <ClipboardCheck size={14} />
                        </div>
                        <div>
                          <span className="font-bold text-slate-900">Chapter 3: Copy revamping directory and indicators</span>
                          <p className="text-[11px] text-slate-500 font-sans">Directly fetch comparative grids of rewritten emotional copywriting for all primary NGO programs inside the <strong>Copy Clinic</strong>.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Screen Annotator Tab */}
            {activeTab === 'annotator' && <Annotator />}

            {/* Visual refactoring specs */}
            {activeTab === 'uiux' && <UiUxAuditView />}

            {/* Copy Clinic Tab */}
            {activeTab === 'copywriting' && <CopywritingClinic />}

            {/* Print Deck Tab */}
            {activeTab === 'export' && <ExportPanel />}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* Corporate Dashboard footer (print hidden) */}
      <footer id="main-app-footer" className="bg-slate-950 border-t border-slate-900 pt-12 pb-8 text-[11px] text-slate-400 mt-12 print:hidden font-sans">
        <div className="max-w-7xl mx-auto px-6">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10">
            
            {/* Column 1: Brand & Socials (spanning 3 columns) */}
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleTabChange('overview')}>
                <img
                  src={inamigosBlackLogo}
                  alt="InAmigos Foundation Dark Logo"
                  className="w-12 h-12 object-contain rounded-xl shadow-md border border-slate-900 transition-all hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-sm font-display font-black tracking-tight text-white mb-0.5">InAmigos Foundation</h3>
                  <p className="text-[10px] text-blue-500 font-mono tracking-wider font-extrabold uppercase">Uniting Minds for Change</p>
                </div>
              </div>
              <p className="text-slate-550 text-[11px] leading-relaxed max-w-sm">
                Empowering communities, nurturing leadership, and fostering sustainable socio-civic growth through active charity programs and youth volunteer actions.
              </p>
              
              <div className="pt-1">
                <h4 className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest mb-2.5">Follow us</h4>
                <div className="flex items-center space-x-2">
                  <a
                    id="footer-social-fb"
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-600 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-200 border border-slate-900"
                    title="Facebook"
                  >
                    <Facebook size={13} />
                  </a>
                  <a
                    id="footer-social-tw"
                    href="https://twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-400 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-200 border border-slate-900"
                    title="Twitter"
                  >
                    <Twitter size={13} />
                  </a>
                  <a
                    id="footer-social-ig"
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-pink-600 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-200 border border-slate-900"
                    title="Instagram"
                  >
                    <Instagram size={13} />
                  </a>
                  <a
                    id="footer-social-ln"
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-700 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-200 border border-slate-900"
                    title="LinkedIn"
                  >
                    <Linkedin size={13} />
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: Useful Links (spanning 2 columns) */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-[10px] font-extrabold text-slate-300 uppercase tracking-widest border-b border-slate-900 pb-2">Useful Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <button onClick={() => handleTabChange('uiux')} className="hover:text-blue-400 transition-colors duration-150 flex items-center text-left cursor-pointer">
                    <span className="mr-1.5 text-blue-500">•</span> Events
                  </button>
                </li>
                <li>
                  <button onClick={() => handleTabChange('annotator')} className="hover:text-blue-400 transition-colors duration-150 flex items-center text-left cursor-pointer">
                    <span className="mr-1.5 text-blue-500">•</span> Volunteers
                  </button>
                </li>
                <li>
                  <button onClick={() => handleTabChange('uiux')} className="hover:text-blue-400 transition-colors duration-150 flex items-center text-left cursor-pointer">
                    <span className="mr-1.5 text-blue-500">•</span> Gallery
                  </button>
                </li>
                <li>
                  <button onClick={() => handleTabChange('copywriting')} className="hover:text-blue-400 transition-colors duration-150 flex items-center text-left cursor-pointer">
                    <span className="mr-1.5 text-blue-500">•</span> Blog
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Categories & Pages (spanning 2 columns) */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-[10px] font-extrabold text-slate-300 uppercase tracking-widest border-b border-slate-900 pb-2">Categories & Pages</h4>
              <ul className="space-y-2 text-slate-400 font-sans">
                <li>
                  <button onClick={() => handleTabChange('overview')} className="hover:text-blue-400 transition-colors duration-150 flex items-center text-left cursor-pointer">
                    <span className="mr-1.5 text-blue-500">•</span> About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => handleTabChange('export')} className="hover:text-blue-400 transition-colors duration-150 flex items-center text-left cursor-pointer">
                    <span className="mr-1.5 text-blue-500">•</span> Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Information (spanning 3 columns) */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-[10px] font-extrabold text-slate-300 uppercase tracking-widest border-b border-slate-900 pb-2">Contact Us</h4>
              <div className="space-y-3 pt-0.5">
                <div className="flex items-start space-x-2.5">
                  <MapPin size={14} className="text-blue-500 shrink-0 mt-0.5" />
                  <div className="leading-relaxed text-slate-400">
                    <span className="block font-semibold text-slate-300">Ward No. 5, Gram Post,</span>
                    <span className="block">Sipat Ujwal Nagar,</span>
                    <span className="block">Bilaspur, Chhattisgarh</span>
                    <span className="block text-slate-500 font-mono">Pin-Code: 495555</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2.5">
                  <Mail size={13} className="text-blue-500 shrink-0" />
                  <a href="mailto:inamigosfoundation@gmail.com" className="hover:text-blue-400 transition-colors duration-150">
                    inamigosfoundation@gmail.com
                  </a>
                </div>

                <div className="flex items-center space-x-2.5">
                  <Phone size={13} className="text-blue-500 shrink-0" />
                  <a href="tel:+916267309902" className="hover:text-blue-400 transition-colors duration-150 font-mono tracking-wider">
                    +91 626 730 9902
                  </a>
                </div>
              </div>
            </div>

            {/* Column 5: Newsletter signup (spanning 2 columns) */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-[10px] font-extrabold text-slate-300 uppercase tracking-widest border-b border-slate-900 pb-2">Email Address</h4>
              <p className="text-slate-500 text-[10px] leading-relaxed">
                Stay updated on upcoming youth training campaigns and community developments.
              </p>
              
              {!subscribed ? (
                <form
                  id="footer-newsletter-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) {
                      setSubscribed(true);
                    }
                  }}
                  className="space-y-1.5"
                >
                  <div className="relative">
                    <Mail size={11} className="absolute left-2.5 top-2.5 text-slate-600" />
                    <input
                      id="footer-email-input"
                      type="email"
                      required
                      placeholder="Your Email Address"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-7.5 pr-3 text-[10px] text-white placeholder-slate-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
                    />
                  </div>
                  <button
                    id="footer-subscribe-btn"
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1 cursor-pointer transition-colors text-[9.5px]"
                  >
                    <span>Subscribe</span>
                    <Send size={9} />
                  </button>
                </form>
              ) : (
                <div id="footer-newsletter-success" className="bg-blue-950/30 border border-blue-900/40 rounded-lg p-2.5 text-center space-y-1">
                  <p className="font-bold text-blue-400 text-[10px]">✓ Enrolled successfully!</p>
                  <p className="text-[9px] text-slate-500 leading-snug">Thank you for joining our support circle.</p>
                  <button
                    onClick={() => { setNewsletterEmail(''); setSubscribed(false); }}
                    className="text-[9px] text-slate-400 underline hover:text-slate-300 mt-1 cursor-pointer block mx-auto"
                  >
                    Reset Form
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Symmetrical dividing line */}
          <div className="border-t border-slate-900/80 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[10px]">
            <p className="font-sans text-center md:text-left">
              © 2026 <span className="text-slate-400 font-semibold">InAmigos Foundation</span>. All Rights Reserved. Developed by <span className="text-slate-400 hover:text-blue-400 transition-colors duration-150 font-medium">Visho Infotech</span>
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-slate-600">• Interactive Refurbishment Deck Sandbox</span>
              <span className="text-blue-500 font-extrabold tracking-wider bg-blue-950/20 px-2 py-0.5 rounded border border-blue-900/20 text-[9px]">ACTIVE</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
