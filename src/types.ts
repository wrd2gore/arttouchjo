/**
 * ArtTouch Jordan — TypeScript Domain & Configuration Types
 */

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  wood: string;
  finish: string;
  dimensions: string;
  leadTime: string;
  image: string;
  description: string;
  features: readonly string[];
}

export type PortfolioCategory = 'all' | 'dining' | 'seating' | 'storage' | 'joinery';

export type HardwoodSpecies =
  | 'American Black Walnut'
  | 'European White Oak'
  | 'Jordan Valley Olive Wood'
  | 'Smoked Black Ash';

export interface FrameScrubberConfig {
  readonly totalFrames: number;
  readonly framePathPrefix: string;
  readonly frameExtension: string;
  readonly lerpFactor: number;
}

export interface CommissionFormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  timber: HardwoodSpecies;
  notes: string;
}
