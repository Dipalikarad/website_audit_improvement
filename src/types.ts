/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AuditCategory = 'UI' | 'UX' | 'A11y' | 'Content' | 'Tech';

export interface AuditMetric {
  id: string;
  label: string;
  score: number; // 0 to 100
  color: string;
  category: AuditCategory;
  description: string;
}

export interface AnnotationPoint {
  id: string;
  x: number; // Percentage on mockup (0-100)
  y: number; // Percentage on mockup (0-100)
  location: string;
  issue: string;
  fix: string;
  codeSnippet?: string; // Optional CSS/HTML code fix
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface ScreenshotData {
  id: number;
  title: string;
  pageUrl: string;
  description: string;
  annotations: AnnotationPoint[];
}

export interface CopywritingItem {
  id: string;
  sectionTitle: string;
  originalText: string;
  polishedText: string;
  tonalObjective: string;
  rhythmHighlights: string[];
  engagementEstimate: string; // e.g. "+45% emotional weight"
}

export interface VisualFlaw {
  id: string;
  flawType: string;
  location: string;
  impactScore: number; // 1-10
  currentIssue: string;
  cssSolution: string;
}
