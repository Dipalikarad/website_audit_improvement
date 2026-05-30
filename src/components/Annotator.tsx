/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SCREENSHOT_REPORT } from '../data/reportData';
import { AnnotationPoint, ScreenshotData } from '../types';
import { 
  Camera, 
  MapPin, 
  AlertTriangle, 
  CheckCircle, 
  Copy, 
  Check,
  ChevronLeft, 
  ChevronRight,
  PlusCircle,
  HelpCircle,
  Code
} from 'lucide-react';

export default function Annotator() {
  const [selectedScreenshotId, setSelectedScreenshotId] = useState<number>(1);
  const [selectedPinId, setSelectedPinId] = useState<string>('1-1');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [localScreenshots, setLocalScreenshots] = useState<ScreenshotData[]>(SCREENSHOT_REPORT);
  
  // Custom annotation form states
  const [isAddingCustom, setIsAddingCustom] = useState<boolean>(false);
  const [newPinLocation, setNewPinLocation] = useState<string>('');
  const [newPinIssue, setNewPinIssue] = useState<string>('');
  const [newPinFix, setNewPinFix] = useState<string>('');
  const [newPinSeverity, setNewPinSeverity] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');
  const [addPinStep, setAddPinStep] = useState<number>(1); // 1 = click on screen, 2 = fill details
  const [tempCoords, setTempCoords] = useState<{ x: number, y: number } | null>(null);

  const activeScreenshot = localScreenshots.find(s => s.id === selectedScreenshotId) || localScreenshots[0];
  const activePin = activeScreenshot.annotations.find(a => a.id === selectedPinId) || activeScreenshot.annotations[0];

  // Synchronize selection when page changes
  useEffect(() => {
    if (activeScreenshot.annotations.length > 0) {
      setSelectedPinId(activeScreenshot.annotations[0].id);
    } else {
      setSelectedPinId('');
    }
    // Cancel custom pin adding when page shifts
    setIsAddingCustom(false);
    setAddPinStep(1);
    setTempCoords(null);
  }, [selectedScreenshotId]);

  // Read customized reports from localStorage on boot
  useEffect(() => {
    const saved = localStorage.getItem('inamigos_audit_screenshots');
    if (saved) {
      try {
        setLocalScreenshots(JSON.parse(saved));
      } catch (e) {
        console.error('Failure reloading custom screen pins', e);
      }
    }
  }, []);

  const handleCopyMarkdown = (pin: AnnotationPoint) => {
    const markdown = `### Annotation - ${activeScreenshot.title} (Pin #${pin.id.split('-')[1]})
- **Location on Screen:** ${pin.location}
- **Current Issue:** ${pin.issue}
- **Recommended Redesign/Fix:** ${pin.fix}
${pin.codeSnippet ? `\n**Proposed Code Solution:**\n\`\`\`css\n${pin.codeSnippet}\n\`\`\`` : ''}`;

    navigator.clipboard.writeText(markdown);
    setCopiedId(pin.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyAllPageAnnotations = () => {
    let md = `## Screen-by-Screen Actionable Annotations: ${activeScreenshot.title}\n\n`;
    activeScreenshot.annotations.forEach((pin, idx) => {
      md += `### Point ${idx + 1}: ${pin.location}\n`;
      md += `- **Location on Screen:** ${pin.location}\n`;
      md += `- **Current Issue:** ${pin.issue}\n`;
      md += `- **Recommended Redesign/Fix:** ${pin.fix}\n`;
      if (pin.codeSnippet) {
        md += `- **HTML/CSS Blueprint:**\n\`\`\`css\n${pin.codeSnippet}\n\`\`\`\n`;
      }
      md += `\n`;
    });

    navigator.clipboard.writeText(md);
    setCopiedId(`page-${activeScreenshot.id}`);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleScreenClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isAddingCustom) return;
    
    // Get relative click coordinates (0-100)
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    
    setTempCoords({ x, y });
    setAddPinStep(2);
  };

  const handleSaveCustomPin = () => {
    if (!tempCoords || !newPinLocation || !newPinIssue || !newPinFix) {
      alert('Please fill out all fields for the comment pin.');
      return;
    }

    const newId = `${selectedScreenshotId}-${Date.now().toString().slice(-4)}`;
    const newPoint: AnnotationPoint = {
      id: newId,
      x: tempCoords.x,
      y: tempCoords.y,
      location: newPinLocation,
      issue: newPinIssue,
      fix: newPinFix,
      severity: newPinSeverity
    };

    const updated = localScreenshots.map(s => {
      if (s.id === selectedScreenshotId) {
        return {
          ...s,
          annotations: [...s.annotations, newPoint]
        };
      }
      return s;
    });

    setLocalScreenshots(updated);
    localStorage.setItem('inamigos_audit_screenshots', JSON.stringify(updated));
    setSelectedPinId(newId);

    // Reset fields
    setNewPinLocation('');
    setNewPinIssue('');
    setNewPinFix('');
    setIsAddingCustom(false);
    setAddPinStep(1);
    setTempCoords(null);
  };

  const handleDeletePin = (pinIdToDelete: string) => {
    const updated = localScreenshots.map(s => {
      if (s.id === selectedScreenshotId) {
        return {
          ...s,
          annotations: s.annotations.filter(a => a.id !== pinIdToDelete)
        };
      }
      return s;
    });

    setLocalScreenshots(updated);
    localStorage.setItem('inamigos_audit_screenshots', JSON.stringify(updated));
    
    // Pick another pin state
    const remaining = updated.find(s => s.id === selectedScreenshotId)?.annotations || [];
    if (remaining.length > 0) {
      setSelectedPinId(remaining[0].id);
    } else {
      setSelectedPinId('');
    }
  };

  const handleResetToDefault = () => {
    if (window.confirm('Reset all annotating comment pins to the original evaluation report?')) {
      localStorage.removeItem('inamigos_audit_screenshots');
      setLocalScreenshots(SCREENSHOT_REPORT);
      setSelectedPinId('1-1');
    }
  };

  // Helper render for simulated layout mockups inside the browser frame
  const renderSimulatedLayoutMockup = (id: number) => {
    switch (id) {
      case 1: // Hero Header
        return (
          <div className="absolute inset-0 bg-slate-100 flex flex-col justify-between overflow-hidden font-sans">
            {/* Topbar */}
            <div className="bg-emerald-500 text-white text-[10px] px-4 py-1.5 flex justify-between items-center">
              <span>support@inamigosfoundation.org.in</span>
              <div className="flex space-x-2">
                <span>f</span><span>t</span><span className="text-pink-300 font-bold">g+</span><span>p</span><span>i</span>
              </div>
            </div>
            {/* Header navbar */}
            <div className="bg-white px-4 py-2.5 flex justify-between items-center border-b border-slate-200">
              <div className="flex items-center space-x-1.5">
                <div className="w-5 h-5 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] text-white font-bold">In</div>
                <span className="text-[11px] font-extrabold tracking-tight text-slate-800">InAmigos</span>
              </div>
              <div className="flex space-x-3 text-[10px] text-slate-600 font-medium">
                <span className="text-emerald-500 font-bold border-b border-emerald-500">Home</span>
                <span>Causes</span>
                <span>About Us</span>
                <span>Volunteers</span>
                <span>Gallery</span>
                <span>Blog</span>
                <span>Events</span>
                <span>Contact</span>
              </div>
            </div>
            {/* Banner Area */}
            <div className="relative bg-slate-200 grow flex flex-col items-center justify-center text-center px-6 py-6 overflow-hidden">
              {/* Layout Representation background columns */}
              <div className="absolute inset-0 opacity-15 flex flex-wrap justify-between p-2">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className="w-10 h-10 border border-emerald-600 rounded-md bg-white/50 m-1" />
                ))}
              </div>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest relative z-10">SEWA</span>
              <h2 className="text-xl md:text-3xl font-light text-slate-800 tracking-tight mt-1 mb-2 max-w-lg relative z-10 leading-tight">
                Serving Humanity with Compassion
              </h2>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white relative z-10" />
            </div>
            {/* CTA row columns */}
            <div className="grid grid-cols-3 gap-0 px-0 relative z-10">
              <div className="bg-emerald-600 text-white p-3 text-center transition-all">
                <span className="text-[11px] font-black block">Donate Us</span>
                <span className="text-[8px] text-emerald-100 opacity-90 line-clamp-1 block">Make a Difference with Your Donation</span>
              </div>
              <div className="bg-emerald-500 text-white p-3 text-center border-l border-emerald-400">
                <span className="text-[11px] font-black block">Become A Volunteer</span>
                <span className="text-[8px] text-emerald-50 text-center line-clamp-1 block">Join Us and Be the Change You Wish to See</span>
              </div>
              <div className="bg-emerald-600 text-white p-3 text-center border-l border-emerald-400">
                <span className="text-[11px] font-black block font-sans">Join Us</span>
                <span className="text-[8px] text-emerald-100 text-center line-clamp-1 block">Step in, stand out, and create impact today</span>
              </div>
            </div>
          </div>
        );
      case 2: // Footer Section
        return (
          <div className="absolute inset-0 bg-slate-900 text-slate-300 flex flex-col justify-end p-4 font-sans text-[10px]">
            <div className="grid grid-cols-4 gap-4 pb-4 border-b border-slate-800">
              <div className="space-y-1">
                <div className="bg-white/10 w-16 h-8 rounded flex items-center justify-center text-white text-[8px]">InAmigos</div>
                <div className="text-[8px] text-slate-500">Follow us</div>
                <div className="flex space-x-1.5 text-[8px] mt-1">
                  <span>f</span><span>t</span><span>g+</span><span>p</span><span>i</span>
                </div>
              </div>
              <div className="space-y-1 text-[8px]">
                <h4 className="text-emerald-400 font-bold uppercase tracking-wider">Useful Links</h4>
                <div className="space-y-0.5 text-slate-500">
                  <p>• Events</p>
                  <p>• Volunteers</p>
                  <p>• Gallery</p>
                  <p>• Blog</p>
                  <p>• Categories</p>
                </div>
              </div>
              <div className="space-y-1 text-[8px]">
                <h4 className="text-emerald-400 font-bold lowercase">pages</h4>
                <div className="space-y-0.5 text-slate-500">
                  <p>• About Us</p>
                  <p>• Contact</p>
                </div>
              </div>
              <div className="space-y-1 text-[7px] text-slate-400">
                <h4 className="text-emerald-400 font-bold uppercase tracking-wider text-[8px]">Contact Us</h4>
                <p>Ward No. 5, Gram Post, Sipat, Bilaspur, CG 495555</p>
                <p className="text-emerald-500">inamigosfoundation@gmail.com</p>
                <p>+91 626 730 9902</p>
                <div className="mt-1 flex">
                  <div className="bg-slate-800 px-1 py-0.5 grow text-slate-500 text-[6px]">Email Address</div>
                  <div className="bg-slate-700 px-1 text-white flex items-center">&gt;</div>
                </div>
              </div>
            </div>
            <div className="pt-2 flex justify-between items-center text-[7px] text-slate-600">
              <span>© 2026 InAmigos Foundation. Developed by Visho Infotech</span>
              <div className="bg-emerald-500 w-4 h-4 rounded flex items-center justify-center text-white">▲</div>
            </div>
          </div>
        );
      case 3: // Causes Page (Broken)
        return (
          <div className="absolute inset-0 bg-white flex flex-col font-sans">
            <div className="bg-emerald-500 text-white text-[8px] p-1 text-center">Home &gt; Causes</div>
            <div className="bg-slate-950 text-white py-4 text-center">
              <h2 className="text-sm font-bold tracking-widest text-uppercase">Causes</h2>
              <span className="text-[8px] text-emerald-400">Home / Causes</span>
            </div>
            <div className="grow bg-slate-50 flex flex-col items-center justify-center text-center p-8">
              <div className="border border-red-200 bg-red-50 text-red-700 rounded-lg p-3 max-w-[200px]">
                <p className="text-[12px] font-bold">No Results</p>
                <p className="text-[8px] text-red-500 mt-1">Institutional micro-donations program is empty or missing data catalogs.</p>
              </div>
            </div>
            <div className="bg-slate-900 text-slate-600 py-1.5 px-4 text-[6px] text-center">Footer Directory Representation</div>
          </div>
        );
      case 4: // About Us
        return (
          <div className="absolute inset-0 bg-white flex flex-col font-sans overflow-y-auto">
            <div className="bg-slate-950 text-white py-4 text-center">
              <h2 className="text-sm font-bold">About Us</h2>
              <span className="text-[7px] text-red-400">Home / Page</span>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-xs font-bold text-slate-800">About Us - InAmigos Foundation</h3>
                <p className="text-[8px] text-slate-500 leading-normal mt-1">InAmigos Foundation, founded on September 23, 2020 by Govind Shukla (Founder & CEO), is a Section 8 registered non-profit organization committed to creating lasting social impact. base in Chhattishgarh, operations across India.</p>
              </div>
              <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                <h4 className="text-[9px] font-bold text-slate-800 mb-1">Our Credentials & Recognitions:</h4>
                <div className="space-y-0.5 text-[7px] text-slate-600">
                  <p>✔ Registered under Section 8 - Licensed by the Central Government</p>
                  <p>✔ 80G & 12A Certified - Ensuring transparency</p>
                  <p>✔ CSR-1 Registered - Eligible for corporate partnerships</p>
                  <p>✔ NITI Aayog Registered - Aligned with development goals</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 5: // Volunteers
        return (
          <div className="absolute inset-0 bg-white flex flex-col font-sans overflow-hidden">
            <div className="bg-slate-950 text-white py-3 text-center">
              <h2 className="text-xs font-bold">Volunteers</h2>
              <span className="text-[7px] text-emerald-400">Home / Volunteers</span>
            </div>
            <div className="grow p-4 bg-slate-50">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Govind Shukla', role: 'Founder and CEO' },
                  { name: 'Sagarika jaiswal', role: 'Head of core member' },
                  { name: 'Khush Gupta', role: 'Deputy Head of Core member' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-2 text-center rounded border border-slate-200 shadow-sm">
                    <div className="w-12 h-14 bg-slate-200 rounded mx-auto mb-1 flex items-center justify-center text-[8px] text-slate-400 uppercase font-black">Crop</div>
                    <h4 className="text-[8px] font-bold font-sans text-slate-800 line-clamp-1">{item.name}</h4>
                    <span className="text-[6px] text-slate-500">{item.role}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-900 text-slate-600 text-[6px] text-center p-1">Footer Representation</div>
          </div>
        );
      case 6: // Gallery
        return (
          <div className="absolute inset-0 bg-white flex flex-col font-sans overflow-hidden">
            <div className="bg-slate-950 text-white py-3 text-center">
              <h2 className="text-xs font-bold">Gallery</h2>
              <span className="text-[7px] text-emerald-500">Home / Gallery</span>
            </div>
            <div className="grow p-3 bg-slate-50 grid grid-cols-4 gap-1.5 overflow-y-auto">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="bg-slate-300 aspect-square rounded overflow-hidden flex items-center justify-center relative">
                  <div className="text-[6px] text-slate-500">Campaign Pic</div>
                  <span className="absolute top-0.5 left-0.5 bg-black/60 text-white text-[5px] px-1 rounded">No tag</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 7: // Blog Page Top
      case 8: // Blog Page Bottom
        return (
          <div className="absolute inset-0 bg-white flex flex-col font-sans overflow-hidden">
            <div className="bg-slate-950 text-white py-2.5 text-center">
              <h2 className="text-xs font-bold">Blog</h2>
              <span className="text-[7px] text-emerald-400">Home / Blog</span>
            </div>
            <div className="grow p-3 bg-slate-50 overflow-y-auto space-y-3">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: 'Project Vikas: Transformi...', text: 'For the past four years, InAmigos...' },
                  { title: 'Mission Life: Great Visio...', text: 'Mission Life is an initiative...' },
                  { title: 'Save Water, Save Life: A...', text: 'Water is life. Despite covering 70%...' }
                ].map((post, idx) => (
                  <div key={idx} className="bg-white rounded border border-slate-200 overflow-hidden shadow-sm flex flex-col">
                    <div className="h-10 bg-slate-400 flex items-center justify-center text-[7px] text-slate-100">Stock Comp Art</div>
                    <div className="p-1.5 grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-[7px] font-black text-emerald-600 line-clamp-1">{post.title}</h4>
                        <p className="text-[6px] text-slate-400 line-clamp-2 mt-0.5">{post.text}</p>
                      </div>
                      <div className="bg-emerald-500 text-white text-[5px] py-0.5 text-center mt-1.5 rounded uppercase font-bold tracking-wider">read more</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 9: // Events
        return (
          <div className="absolute inset-0 bg-white flex flex-col font-sans overflow-hidden">
            <div className="bg-slate-950 text-white py-3 text-center">
              <h2 className="text-xs font-bold">Events</h2>
              <span className="text-[7px] text-emerald-400">Home / Events</span>
            </div>
            <div className="grow p-3 bg-slate-50">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: 'World Water Day 2025', badge: 'Community' },
                  { title: 'International Day of Happiness 2025', badge: 'Community' },
                  { title: 'Science Day 2025', badge: 'Education' }
                ].map((ev, idx) => (
                  <div key={idx} className="bg-white rounded border border-slate-200 overflow-hidden shadow-xs flex flex-col">
                    <div className="h-12 bg-slate-300 flex items-center justify-center text-[6px] text-slate-500">Event Art</div>
                    <div className="p-1.5">
                      <span className="text-[5px] bg-emerald-100 text-emerald-800 px-1 py-0.5 rounded font-black uppercase">{ev.badge}</span>
                      <h4 className="text-[7px] font-bold text-slate-800 line-clamp-1 mt-1">{ev.title}</h4>
                      <span className="text-[5px] text-slate-400 block mt-0.5">22 March 2025</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 10: // Contact
        return (
          <div className="absolute inset-0 bg-white flex flex-col font-sans overflow-hidden">
            <div className="bg-slate-950 text-white py-3 text-center">
              <h2 className="text-xs font-bold">Contact</h2>
              <span className="text-[7px] text-emerald-400">Home / Contact</span>
            </div>
            <div className="grow p-3 bg-slate-50 grid grid-cols-2 gap-4 items-center">
              <div className="space-y-2 text-[7px]">
                <h3 className="text-[10px] font-black text-slate-800">Get in touch</h3>
                <div className="space-y-1 text-slate-600">
                  <p>📍 Address: Ward No. 5, Gram Post, Sipat, Chhattisgarh</p>
                  <p>✉ Email: support@inamigosfoundation.org.in</p>
                  <p>📞 Phone: +91 626 730 9902</p>
                </div>
              </div>
              <div className="bg-white p-3 rounded border border-slate-200 space-y-1.5 shadow-sm">
                <div className="bg-slate-100 h-2 w-full rounded" />
                <div className="bg-slate-100 h-2 w-full rounded" />
                <div className="bg-slate-100 h-6 w-full rounded" />
                <div className="bg-emerald-500 h-3 w-8 rounded text-center text-white text-[5px] flex items-center justify-center font-bold">SEND</div>
              </div>
            </div>
          </div>
        );
      default:
        return <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">Mockup Viewport</div>;
    }
  };

  const currentScreenshotIndex = localScreenshots.findIndex(s => s.id === selectedScreenshotId);

  const prevPage = () => {
    if (currentScreenshotIndex > 0) {
      setSelectedScreenshotId(localScreenshots[currentScreenshotIndex - 1].id);
    }
  };

  const nextPage = () => {
    if (currentScreenshotIndex < localScreenshots.length - 1) {
      setSelectedScreenshotId(localScreenshots[currentScreenshotIndex + 1].id);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-3">
      {/* Sidebar Selector list */}
      <div className="lg:col-span-3 space-y-2">
        <div className="flex justify-between items-center px-1 mb-2">
          <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Audit Worksheets ({localScreenshots.length})</span>
          <button 
            onClick={handleResetToDefault}
            className="text-[10px] font-semibold text-red-500 hover:underline hover:text-red-650"
          >
            Reset Pins
          </button>
        </div>
        
        <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
          {localScreenshots.map((screen, idx) => {
            const isActive = screen.id === selectedScreenshotId;
            return (
              <button
                key={screen.id}
                id={`audit-worksheet-btn-${screen.id}`}
                onClick={() => setSelectedScreenshotId(screen.id)}
                className={`w-full text-left p-2.5 rounded-lg border transition-all flex items-start space-x-2.5 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/15'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className={`p-1.5 rounded-md mt-0.5 ${isActive ? 'bg-blue-500 text-white' : 'bg-blue-50 text-blue-600'}`}>
                  <Camera size={14} />
                </div>
                <div className="grow min-w-0">
                  <span className="text-[10px] font-bold block opacity-75">SCREEN-{idx + 1}</span>
                  <span className="text-xs font-bold leading-snug line-clamp-1 block">{screen.title}</span>
                  <div className="flex items-center space-x-2 mt-0.5 text-[9px]">
                    <span className={isActive ? 'text-blue-100' : 'text-slate-400 font-mono'}>
                      {screen.pageUrl.length > 22 ? screen.pageUrl.slice(0, 22) + '...' : screen.pageUrl}
                    </span>
                    <span className={`px-1.5 rounded-full font-bold ml-auto font-mono ${
                      isActive ? 'bg-blue-500/50 text-white' : 'bg-red-50 text-red-650 font-mono'
                    }`}>
                      {screen.annotations.length} pins
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main viewport annotator */}
      <div className="lg:col-span-5 flex flex-col">
        <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-t-xl p-3 flex justify-between items-center text-xs">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
            <span className="ml-2 font-mono text-[10px] text-slate-400 tracking-tight bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              HTTPS://{activeScreenshot.pageUrl}
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <button 
              id="annotator-prev-page-btn"
              onClick={prevPage} 
              disabled={currentScreenshotIndex === 0}
              className="p-1 rounded hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed"
              title="Previous Screenshot"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="font-mono text-[9px] text-slate-400 px-1">
              {currentScreenshotIndex + 1} / {localScreenshots.length}
            </span>
            <button 
              id="annotator-next-page-btn"
              onClick={nextPage} 
              disabled={currentScreenshotIndex === localScreenshots.length - 1}
              className="p-1 rounded hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed"
              title="Next Screenshot"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Dynamic mockup staging area */}
        <div 
          onClick={handleScreenClick}
          className={`relative h-[380px] border-x border-b border-slate-200/60 overflow-hidden shadow-inner select-none ${
            isAddingCustom ? 'cursor-crosshair' : 'cursor-default'
          }`}
        >
          {/* Render the replicated CSS mockup */}
          {renderSimulatedLayoutMockup(activeScreenshot.id)}

          {/* Coordinate pin overlays */}
          {!isAddingCustom && activeScreenshot.annotations.map((pin, index) => {
            const isSelected = pin.id === selectedPinId;
            const severityColors = {
              low: 'bg-indigo-500 ring-indigo-200',
              medium: 'bg-amber-500 ring-amber-200',
              high: 'bg-orange-500 ring-orange-200',
              critical: 'bg-red-500 ring-red-200'
            };
            
            return (
              <button
                key={pin.id}
                id={`mockup-pin-${pin.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPinId(pin.id);
                }}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className={`absolute w-6 h-6 rounded-full text-[11px] font-black text-white flex items-center justify-center -ml-3 -mt-3 shadow-lg transition-all transform cursor-pointer ${
                  isSelected 
                    ? 'ring-4 scale-125 z-50 animate-pulse bg-blue-600 ring-blue-300' 
                    : `ring-2 ${severityColors[pin.severity]} z-40 hover:scale-110`
                }`}
                title={pin.location}
              >
                {index + 1}
              </button>
            );
          })}

          {/* Placement marker for adding custom pin */}
          {isAddingCustom && tempCoords && (
            <div
              style={{ left: `${tempCoords.x}%`, top: `${tempCoords.y}%` }}
              className="absolute w-6 h-6 rounded-full bg-blue-600 ring-4 ring-blue-200 text-white text-[11px] font-bold flex items-center justify-center -ml-3 -mt-3 shadow-lg z-50 animate-bounce"
            >
              +
            </div>
          )}

          {/* Placement prompts */}
          {isAddingCustom && addPinStep === 1 && (
            <div className="absolute inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center pointer-events-none p-6">
              <div className="bg-slate-900 border border-blue-500/30 rounded-xl p-4 text-center max-w-xs shadow-lg animate-fade-in pointer-events-auto">
                <MapPin className="text-blue-400 mx-auto mb-2" size={24} />
                <h4 className="text-xs font-bold text-slate-100">Click to Place Pin</h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                  Click directly on the target website mockup area above where you noticed an issue.
                </p>
                <button
                  id="cancel-custom-pin-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAddingCustom(false);
                  }}
                  className="mt-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold py-1 px-3 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Custom Actions bar */}
        <div className="bg-slate-50 border border-slate-200 border-t-0 rounded-b-xl px-4 py-2 flex justify-between items-center text-xs">
          <div className="flex items-center space-x-1.5 text-[10px] text-slate-500">
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
              <span>Critical</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-orange-500 inline-block" />
              <span>High</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
              <span>Med</span>
            </div>
          </div>

          <div className="flex space-x-2">
            {!isAddingCustom ? (
              <button
                id="add-pin-btn"
                onClick={() => {
                  setIsAddingCustom(true);
                  setAddPinStep(1);
                  setTempCoords(null);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-2.5 py-1 text-[10px] rounded flex items-center shadow-xs cursor-pointer"
              >
                <PlusCircle size={12} className="mr-1" /> Add Pin
              </button>
            ) : (
              addPinStep === 2 && (
                <button
                  id="cancel-placing-btn"
                  onClick={() => {
                    setIsAddingCustom(false);
                    setTempCoords(null);
                  }}
                  className="text-slate-500 hover:text-slate-705 text-[10px] font-bold py-1 px-2.5"
                >
                  Cancel Placement
                </button>
              )
            )}
            <button
              id="copy-all-page-annotations-btn"
              onClick={handleCopyAllPageAnnotations}
              className="bg-slate-200 hover:bg-slate-350 text-slate-800 font-bold px-2 py-1 text-[10px] rounded flex items-center transition-colors cursor-pointer"
            >
              {copiedId === `page-${activeScreenshot.id}` ? (
                <>
                  <Check size={11} className="mr-1 text-blue-650" /> Copied Markdown
                </>
              ) : (
                <>
                  <Copy size={11} className="mr-1" /> Copy All Page Pins
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Details sidebar */}
      <div className="lg:col-span-4 flex flex-col justify-between">
        {/* Fill custom details form */}
        {isAddingCustom && addPinStep === 2 && tempCoords ? (
          <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 h-full space-y-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-1.5 pb-2 border-b border-slate-200">
                <PlusCircle className="text-emerald-500" size={16} />
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider">Configure New Comment Pin</h3>
              </div>
              <p className="text-[10px] text-slate-400 mt-1 font-mono">
                Coordinates: X: {tempCoords.x}%, Y: {tempCoords.y}% on {activeScreenshot.title}
              </p>

              <div className="space-y-2 pb-1.5 mt-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 tracking-wide uppercase mb-0.5">Location on Screen</label>
                  <input
                    type="text"
                    placeholder="e.g. Navigation search bar, hero block primary text"
                    value={newPinLocation}
                    onChange={(e) => setNewPinLocation(e.target.value)}
                    className="w-full border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded px-2 py-1 text-xs outline-none bg-white font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-700 tracking-wide uppercase mb-0.5">Current Broken Issue</label>
                  <textarea
                    placeholder="Provide a detailed outline of what is broken, outdated, or misaligned..."
                    value={newPinIssue}
                    onChange={(e) => setNewPinIssue(e.target.value)}
                    className="w-full border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded px-2 py-1 text-xs h-16 outline-none bg-white leading-normal font-sans"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-700 tracking-wide uppercase mb-0.5">Recommended Redesign/Fix</label>
                  <textarea
                    placeholder="Outline specific actionable HTML, CSS layout principles, or content overhauls..."
                    value={newPinFix}
                    onChange={(e) => setNewPinFix(e.target.value)}
                    className="w-full border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded px-2 py-1 text-xs h-16 outline-none bg-white leading-normal font-sans"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 tracking-wide uppercase mb-0.5">Severity Impact</label>
                    <select
                      value={newPinSeverity}
                      onChange={(e) => setNewPinSeverity(e.target.value as any)}
                      className="w-full border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded px-1.5 py-1 text-xs outline-none bg-white font-medium"
                    >
                      <option value="low">Low Impact</option>
                      <option value="medium">Medium Priority</option>
                      <option value="high">High Intensity</option>
                      <option value="critical">Critical Block</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-2 pt-2 border-t border-slate-200/80">
              <button
                id="save-comment-pin-btn"
                onClick={handleSaveCustomPin}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-1.5 grow rounded shadow-xs cursor-pointer"
              >
                Save Comment Pin
              </button>
              <button
                id="cancel-custom-comment-btn"
                onClick={() => {
                  setIsAddingCustom(false);
                  setTempCoords(null);
                }}
                className="bg-slate-200 hover:bg-slate-300 text-slate-705 font-bold text-xs py-1.5 px-3 rounded cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : activePin ? (
          /* Active Pin Details readout card */
          <div className="bg-white border border-slate-200/60 rounded-xl p-4.5 shadow-sm h-full flex flex-col justify-between space-y-4">
            <div className="space-y-3.5">
              <div className="flex justify-between items-start pb-2.5 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                    {activeScreenshot.annotations.indexOf(activePin) + 1}
                  </span>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                    Active Pin Details
                  </span>
                </div>
                
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                  activePin.severity === 'critical' ? 'bg-red-50 text-red-700 border border-red-200' :
                  activePin.severity === 'high' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                  activePin.severity === 'medium' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                  'bg-indigo-50 text-indigo-600 border border-indigo-100'
                }`}>
                  {activePin.severity}
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider flex items-center select-none mb-0.5">
                  <MapPin size={10} className="mr-1" /> Location on Screen
                </span>
                <p className="font-bold text-slate-800 text-xs">
                  {activePin.location}
                </p>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-red-500 tracking-wider flex items-center select-none mb-0.5">
                  <AlertTriangle size={10} className="mr-1" /> Current Issue
                </span>
                <p className="text-slate-600 text-xs leading-relaxed font-medium bg-red-50/20 p-2.5 rounded border border-red-50 text-sans">
                  {activePin.issue}
                </p>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider flex items-center select-none mb-0.5">
                  <CheckCircle size={10} className="mr-1" /> Recommended Redesign/Fix
                </span>
                <p className="text-slate-705 text-xs leading-relaxed font-bold bg-blue-50/25 p-2.5 rounded border border-blue-100 text-sans">
                  {activePin.fix}
                </p>
              </div>

              {activePin.codeSnippet && (
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider flex items-center select-none">
                    <Code size={10} className="mr-1" /> Proposed HTML/CSS Blueprint
                  </span>
                  <div className="bg-slate-900 rounded-lg p-2.5 text-[9px] font-mono text-slate-300 overflow-x-auto whitespace-pre leading-normal border border-slate-800">
                    {activePin.codeSnippet}
                  </div>
                </div>
              )}
            </div>

            {/* Micro and Macro copy buttons */}
            <div className="flex space-x-2 pt-3 border-t border-slate-100">
              <button
                id={`copy-annotation-markdown-btn-${activePin.id}`}
                onClick={() => handleCopyMarkdown(activePin)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-1.5 grow rounded flex items-center justify-center transition-colors shadow-xs cursor-pointer"
              >
                {copiedId === activePin.id ? (
                  <>
                    <Check size={12} className="mr-1" /> Copied Markdown
                  </>
                ) : (
                  <>
                    <Copy size={12} className="mr-1" /> Copy Markdown Point
                  </>
                )}
              </button>

              {/* Only let them delete custom pins (which contain timestamps in their keys) */}
              {activePin.id.includes('-') && activePin.id.split('-')[1]?.length > 3 && (
                <button
                  id={`delete-annotation-pin-btn-${activePin.id}`}
                  onClick={() => handleDeletePin(activePin.id)}
                  className="bg-red-50 hover:bg-red-100 text-red-500 font-bold text-xs px-2.5 rounded flex items-center justify-center hover:text-red-600 transition-colors cursor-pointer"
                  title="Remove Custom Pin"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 border-dashed rounded-xl p-8 text-center h-full flex flex-col justify-center items-center">
            <HelpCircle className="text-slate-400 mb-2 animate-bounce" size={32} />
            <h4 className="text-xs font-bold text-slate-700">No active Pin</h4>
            <p className="text-[10px] text-slate-400 mt-1">Select a numbered pin on the preview matrix or add a comment to start detailing the visual checklist.</p>
          </div>
        )}
      </div>
    </div>
  );
}
