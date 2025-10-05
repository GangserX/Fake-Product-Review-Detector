
export enum AnalysisType {
  Review = 'review',
  Promo = 'promo',
}

export interface AnalysisResult {
  fraudScore: number;
  verdict: string;
  summary: string;
  reasons: string[];
}
