"use client";

import { useState } from "react";
import { Company, TrendCategory } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { 
  ChevronDown, 
  ChevronRight,
  TrendingUp,
  Image,
  AlertCircle,
  Calendar,
  Zap,
  Target,
  Sparkles,
} from "lucide-react";

interface TrendsTabProps {
  company: Company;
}

const VELOCITY_ICONS = {
  slow: "🐌",
  moderate: "🚶",
  fast: "🏃",
  accelerating: "🚀"
};

const VELOCITY_COLORS = {
  slow: "text-neutral-500 border-neutral-300 bg-neutral-50",
  moderate: "text-yellow-700 border-yellow-300 bg-yellow-50",
  fast: "text-orange-700 border-orange-300 bg-orange-50",
  accelerating: "text-red-700 border-red-300 bg-red-50"
};

const VELOCITY_LABELS = {
  slow: "Slow",
  moderate: "Moderate",
  fast: "Fast",
  accelerating: "Accelerating"
};

export function TrendsTab({ company }: TrendsTabProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["digital", "visual"])
  );
  const [expandedThemes, setExpandedThemes] = useState<Set<string>>(new Set());

  const trends = company.trend_analysis || company.trends_analysis;

  const toggleTheme = (themeId: string) => {
    const newExpanded = new Set(expandedThemes);
    if (newExpanded.has(themeId)) {
      newExpanded.delete(themeId);
    } else {
      newExpanded.add(themeId);
    }
    setExpandedThemes(newExpanded);
  };

  if (!trends) {
    return (
      <div className="flex gap-4">
        {/* Main content - Empty state */}
        <div className="flex-1">
          <div className="text-center py-12 text-neutral-400 border border-neutral-200 rounded-lg bg-white">
            <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm font-medium">No trend analysis available for this company</p>
            <p className="text-xs mt-2">Trend analysis requires at least a few job postings over the last 3 months.</p>
          </div>
        </div>

        {/* Right sidebar - Empty */}
        <div className="w-80">
          <div className="border border-neutral-200 rounded-lg p-4 bg-white shadow-sm sticky top-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-neutral-400" />
                <span className="text-sm font-semibold text-neutral-700">Overall Signal</span>
              </div>
              <Badge className="bg-neutral-100 text-neutral-500 border border-neutral-200">
                -/10
              </Badge>
            </div>
            <div className="text-xs text-neutral-500 bg-neutral-50 rounded-md p-3">
              No analysis data available
            </div>
          </div>
        </div>
      </div>
    );
  }

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const getSignalStrengthColor = (strength: number) => {
    if (strength >= 7) return "text-green-500 bg-green-50 border-green-200";
    if (strength >= 4) return "text-orange-500 bg-orange-50 border-orange-200";
    return "text-neutral-400 bg-neutral-50 border-neutral-200";
  };

  const getSignalStrengthLabel = (strength: number) => {
    if (strength >= 7) return "Strong Signal";
    if (strength >= 4) return "Medium Signal";
    return "Weak Signal";
  };

  const renderTrendCategory = (
    categoryId: string,
    categoryName: string,
    icon: React.ReactNode,
    iconColor: string,
    trend: TrendCategory
  ) => {
    if (!trend || trend.signal_strength === 0) return null;

    return (
      <Collapsible 
        open={expandedSections.has(categoryId)} 
        onOpenChange={() => toggleSection(categoryId)}
        className="border border-neutral-200 rounded-lg bg-white shadow-sm"
      >
        <CollapsibleTrigger className="w-full">
          <div className="flex items-center justify-between px-4 py-3 hover:bg-neutral-50/50 transition-colors rounded-t-lg">
            <div className="flex items-center gap-3">
              <span className={iconColor}>{icon}</span>
              <div className="text-left">
                <h4 className="font-semibold text-neutral-900 text-sm">{categoryName}</h4>
                <p className="text-xs text-neutral-500">{trend.job_count} job postings</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`text-xs ${getSignalStrengthColor(trend.signal_strength)} border`}>
                {trend.signal_strength}/10
              </Badge>
              {expandedSections.has(categoryId) ? (
                <ChevronDown className="w-4 h-4 text-neutral-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              )}
            </div>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-4 pb-4 space-y-4 border-t border-neutral-100 pt-4">
            
            {/* Hiring Velocity - Badge plus petit */}
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-neutral-400" />
              <span className="text-[10px] font-medium text-neutral-500">Velocity:</span>
              <Badge className={`text-[10px] px-1.5 py-0 h-5 border ${VELOCITY_COLORS[trend.hiring_velocity]}`}>
                {VELOCITY_ICONS[trend.hiring_velocity]} {VELOCITY_LABELS[trend.hiring_velocity]}
              </Badge>
            </div>

            {/* Recruited Positions */}
            {trend.key_roles && trend.key_roles.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-neutral-400" />
                  <span className="text-xs font-medium text-neutral-700">Recruited Positions</span>
                </div>
                <ul className="space-y-1">
                  {trend.key_roles.map((role, i) => (
                    <li key={i} className="text-xs text-neutral-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500"></span>
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Themes with collapsible evidence */}
            {trend.new_themes && trend.new_themes.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-medium text-neutral-700">Key Themes</span>
                </div>
                <div className="space-y-2">
                  {trend.new_themes.map((theme, i) => {
                    const themeId = `${categoryId}-theme-${i}`;
                    const themeEvidence = trend.evidence && trend.evidence.length > i ? [trend.evidence[i]] : [];
                    
                    return (
                      <div key={i} className="border border-neutral-200 rounded-md bg-white">
                        <button
                          onClick={() => toggleTheme(themeId)}
                          className="w-full text-left px-3 py-2 hover:bg-neutral-50 transition-colors flex items-center justify-between"
                        >
                          <div className="flex items-start gap-2 flex-1">
                            <span className="text-amber-500 mt-0.5 text-sm">•</span>
                            <span className="text-sm text-neutral-700 font-medium">{theme}</span>
                          </div>
                          {themeEvidence.length > 0 && (
                            expandedThemes.has(themeId) ? (
                              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
                            )
                          )}
                        </button>
                        
                        {expandedThemes.has(themeId) && themeEvidence.length > 0 && (
                          <div className="px-3 pb-3 pt-1 border-t border-neutral-100">
                            <div className="text-[10px] text-neutral-500 mb-1.5 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              <span>Evidence:</span>
                            </div>
                            {themeEvidence.map((evidence, j) => (
                              <p key={j} className="text-xs text-neutral-600 italic bg-amber-50/50 rounded-md p-2 border-l-2 border-amber-300">
                                "{evidence}"
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  };

  return (
    <div className="flex gap-4">
      {/* Main content */}
      <div className="flex-1 space-y-4">
        
        {/* Trend Categories - 2 categories now */}
        <div className="space-y-3">
          
          {renderTrendCategory(
            "digital",
            "Digital Growth & Product Strategy",
            <TrendingUp className="w-5 h-5" />,
            "text-blue-600",
            trends.trends.digital_growth_product_strategy || trends.trends.digital_growth_product
          )}
          
          {renderTrendCategory(
            "visual",
            "Visual Content & Creative Production",
            <Image className="w-5 h-5" />,
            "text-purple-600",
            trends.trends.visual_content_creative_production || trends.trends.visual_content_creative
          )}
        </div>

      </div>

      {/* Right sidebar - Trends Summary */}
      <div className="w-80 space-y-3">
        <div className="border border-neutral-200 rounded-lg p-4 sticky top-6 bg-white shadow-sm">
          {/* Signal Strength Badge */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-violet-600" />
              <span className="text-sm font-semibold text-neutral-900">Overall Signal</span>
            </div>
            <Badge className={`${getSignalStrengthColor(trends.overall_signal_strength)} border font-semibold`}>
              {trends.overall_signal_strength}/10
            </Badge>
          </div>
          
          {/* Quick Summary */}
          <div className="text-xs text-neutral-700 bg-violet-50 rounded-md p-3 mb-3">
            {trends.overall_summary.split('.')[0]}.
          </div>

          {/* Analysis Period */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-neutral-600">
              <Calendar className="w-3.5 h-3.5" />
              <span>
                {new Date(trends.analysis_period.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - {new Date(trends.analysis_period.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-600">
              <Target className="w-3.5 h-3.5" />
              <span>{trends.analysis_period.total_jobs} jobs analyzed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

