export interface Evidence {
  name?: string;
  mission?: string;
  pain?: string;
  team?: string;
  role?: string;
  tool?: string;
  platform?: string;
  need?: string; // Legacy field
  process?: string; // Current processes/methods without specific tools
  insight?: string;
  relevance?: string;
  evidence: string;
}

export interface MissionsFit {
  key_personas: Evidence[];
  relevant_missions: Evidence[];
  pain_points: Evidence[];
  summary: string;
}

export interface ValuePropositionInsight {
  insight: string;
  evidence: string;
  relevance?: string;
}

export interface EfficiencyConversion {
  volume_scale?: ValuePropositionInsight[];
  speed_time_to_market?: ValuePropositionInsight[];
  conversion_revenue?: ValuePropositionInsight[];
}

export interface BrandCreativity {
  brand_consistency?: ValuePropositionInsight[];
  creative_direction?: ValuePropositionInsight[];
  photography_staging?: ValuePropositionInsight[];
}

export interface ValueProposition {
  efficiency_conversion?: EfficiencyConversion;
  brand_creativity?: BrandCreativity;
}

export interface DepartmentTeam {
  key_decision_makers?: Evidence[];
  managers?: Evidence[];
  collaborators?: Evidence[];
}

export interface TeamStructure {
  marketing?: DepartmentTeam;
  ecommerce?: DepartmentTeam;
  creative?: DepartmentTeam;
  product?: DepartmentTeam;
  sales?: DepartmentTeam;
  other?: DepartmentTeam;
  // Legacy fields for backward compatibility
  reports_to?: { role: string; evidence: string } | null;
  collaborates_with?: Evidence[];
  decision_makers?: Evidence[];
  team_info?: string;
}

export interface ToolsEcosystem {
  design_tools?: Evidence[];
  "3d_tools"?: Evidence[];
  photography_tools?: Evidence[];
  ecommerce_platforms?: Evidence[];
  status_quo?: Evidence[];
  // Legacy field for backward compatibility
  other_tools?: Evidence[];
}

export interface JobAnalysis {
  relevance_score: number;
  value_proposition?: ValueProposition;
  missions_fit?: MissionsFit;
  team_structure?: TeamStructure;
  tools_ecosystem?: ToolsEcosystem;
  sales_recommendation?: string;
}

export interface Job {
  job_title: string;
  job_url: string;
  job_board: string;
  location: string;
  date: string;
  description: string;
  analysis: JobAnalysis | null;
  success: boolean;
}

// Nouvelle structure pour l'analyse des tendances
export interface TrendCategory {
  signal_strength: number;
  job_count: number;
  key_roles: string[];
  evolution: string;
  new_themes: string[];
  hiring_velocity: "slow" | "moderate" | "fast" | "accelerating";
  evidence: string[];
}

export interface TrendsAnalysis {
  company_name: string;
  analysis_period: {
    start_date: string;
    end_date: string;
    total_jobs: number;
  };
  overall_signal_strength: number;
  overall_summary: string;
  trends: {
    digital_growth_product: TrendCategory;
    visual_content_creative: TrendCategory;
  };
}

export interface Company {
  name: string;
  industry: string;
  website: string;
  employees: string;
  jobs: Job[];
  linkedin?: string;
  trends_analysis?: TrendsAnalysis; // Nouvelle structure d'analyse
}

export interface DataStore {
  companies: Record<string, Company>;
  metadata: {
    started: string;
    completed?: string;
    total_jobs?: number;
  };
}

export interface TAMCompany {
  CompanyName: string;
  Website: string;
  LinkedIn: string;
  "Sub Industry": string;
  Country: string;
  Employees: string;
}
