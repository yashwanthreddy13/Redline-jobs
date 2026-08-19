import React from 'react';
import { JobFilterState, JobType, ExperienceLevel } from '../../types';
import { Button } from '../ui/Button';
import { RotateCcw, Filter, Check } from 'lucide-react';

interface JobFiltersProps {
  filters: JobFilterState;
  onChange: (filters: JobFilterState) => void;
  onReset: () => void;
}

const JOB_TYPES: JobType[] = ['Full Time', 'Remote', 'Part Time', 'Contract', 'Internship'];

const EXP_LEVELS: ExperienceLevel[] = [
  'Fresher (0-1y)',
  'Junior (1-3y)',
  'Mid-Level (3-5y)',
  'Senior (5-8y)',
  'Lead / Staff (8+y)',
];

const SOURCES = ['TechBoards Global', 'DevHiring Hub', 'RemoteFoundry', 'AI/ML Registry', 'Public Job Board'];

export const JobFilters: React.FC<JobFiltersProps> = ({ filters, onChange, onReset }) => {
  const toggleJobType = (type: JobType) => {
    const current = filters.jobTypes || [];
    const updated = current.includes(type)
      ? current.filter((t) => t !== type)
      : [...current, type];
    onChange({ ...filters, jobTypes: updated });
  };

  const toggleExpLevel = (level: ExperienceLevel) => {
    const current = filters.experienceLevels || [];
    const updated = current.includes(level)
      ? current.filter((l) => l !== level)
      : [...current, level];
    onChange({ ...filters, experienceLevels: updated });
  };

  const toggleSource = (source: string) => {
    const current = filters.sources || [];
    const updated = current.includes(source)
      ? current.filter((s) => s !== source)
      : [...current, source];
    onChange({ ...filters, sources: updated });
  };

  return (
    <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-6">
      {/* Filters Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#292929]">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#B5121B]" />
          <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
            Filter Jobs
          </h3>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-[#929292] hover:text-[#B5121B] flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Remote Only Quick Switch */}
      <div>
        <label className="flex items-center justify-between cursor-pointer p-2.5 rounded-xl bg-[#181818] border border-[#292929] hover:border-[#B5121B]/40 transition-colors">
          <span className="text-xs font-semibold text-[#F5F5F5]">Remote Only</span>
          <input
            type="checkbox"
            checked={filters.isRemoteOnly}
            onChange={(e) => onChange({ ...filters, isRemoteOnly: e.target.checked })}
            className="w-4 h-4 accent-[#B5121B] rounded cursor-pointer"
          />
        </label>
      </div>

      {/* Job Types */}
      <div>
        <h4 className="text-xs font-bold text-[#929292] uppercase tracking-wider font-mono mb-3">
          Job Type
        </h4>
        <div className="space-y-2">
          {JOB_TYPES.map((type) => {
            const isChecked = filters.jobTypes?.includes(type);
            return (
              <label
                key={type}
                onClick={() => toggleJobType(type)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors border ${
                  isChecked
                    ? 'bg-[#B5121B]/15 border-[#B5121B]/50 text-[#F5F5F5]'
                    : 'bg-[#181818]/60 border-transparent text-[#929292] hover:text-[#F5F5F5]'
                }`}
              >
                <span>{type}</span>
                {isChecked && <Check className="w-3.5 h-3.5 text-[#B5121B]" />}
              </label>
            );
          })}
        </div>
      </div>

      {/* Experience Level */}
      <div>
        <h4 className="text-xs font-bold text-[#929292] uppercase tracking-wider font-mono mb-3">
          Experience Level
        </h4>
        <div className="space-y-2">
          {EXP_LEVELS.map((level) => {
            const isChecked = filters.experienceLevels?.includes(level);
            return (
              <label
                key={level}
                onClick={() => toggleExpLevel(level)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors border ${
                  isChecked
                    ? 'bg-[#B5121B]/15 border-[#B5121B]/50 text-[#F5F5F5]'
                    : 'bg-[#181818]/60 border-transparent text-[#929292] hover:text-[#F5F5F5]'
                }`}
              >
                <span>{level}</span>
                {isChecked && <Check className="w-3.5 h-3.5 text-[#B5121B]" />}
              </label>
            );
          })}
        </div>
      </div>

      {/* Salary Range (LPA Slider) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold text-[#929292] uppercase tracking-wider font-mono">
            Min Salary
          </h4>
          <span className="text-xs font-bold font-mono text-[#F5F5F5]">
            ₹{filters.salaryRange[0]}L+
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          step="2"
          value={filters.salaryRange[0]}
          onChange={(e) =>
            onChange({
              ...filters,
              salaryRange: [Number(e.target.value), filters.salaryRange[1]],
            })
          }
          className="w-full accent-[#B5121B] bg-[#181818] h-1.5 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-[#929292] font-mono mt-1">
          <span>₹0</span>
          <span>₹25L</span>
          <span>₹50L+</span>
        </div>
      </div>

      {/* Aggregator Source */}
      <div>
        <h4 className="text-xs font-bold text-[#929292] uppercase tracking-wider font-mono mb-3">
          Ingestion Source
        </h4>
        <div className="space-y-2">
          {SOURCES.map((source) => {
            const isChecked = filters.sources?.includes(source);
            return (
              <label
                key={source}
                onClick={() => toggleSource(source)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors border ${
                  isChecked
                    ? 'bg-[#B5121B]/15 border-[#B5121B]/50 text-[#F5F5F5]'
                    : 'bg-[#181818]/60 border-transparent text-[#929292] hover:text-[#F5F5F5]'
                }`}
              >
                <span className="truncate">{source}</span>
                {isChecked && <Check className="w-3.5 h-3.5 text-[#B5121B]" />}
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};
