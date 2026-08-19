import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Job } from '../types';
import { jobsService } from '../services/jobs';
import { useSavedJobs } from '../context/SavedJobsContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ApplyModal } from '../components/jobs/ApplyModal';
import { JobCard } from '../components/jobs/JobCard';
import {
  MapPin,
  IndianRupee,
  Briefcase,
  Clock,
  Bookmark,
  ExternalLink,
  ChevronLeft,
  CheckCircle2,
  Building2,
  Globe,
  Sparkles,
  Layers,
  Flame,
} from 'lucide-react';

export const JobDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useSavedJobs();

  const [job, setJob] = useState<Job | null>(null);
  const [similarJobs, setSimilarJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  const saved = job ? isSaved(job.id) : false;

  useEffect(() => {
    const loadJob = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const found = await jobsService.getJobById(id);
        setJob(found);
        if (found) {
          const similar = await jobsService.getSimilarJobs(found.id, 3);
          setSimilarJobs(similar);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    loadJob();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (isLoading) {
    return (
      <div className="space-y-6 pb-12 animate-pulse">
        <div className="h-6 w-32 bg-[#181818] rounded" />
        <div className="h-64 bg-[#121212] border border-[#292929] rounded-2xl" />
        <div className="h-96 bg-[#121212] border border-[#292929] rounded-2xl" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="bg-[#121212] border border-[#292929] rounded-2xl p-12 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#F5F5F5]">Position Not Found</h2>
        <p className="text-sm text-[#929292]">The requested job listing may have been filled or expired.</p>
        <Button variant="primary" size="md" onClick={() => navigate('/jobs')}>
          Back to Find Jobs
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      {/* Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#929292] hover:text-[#F5F5F5] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to listings
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-[#929292]">
          <span>ID: {job.id}</span>
          <span>•</span>
          <span className="text-[#35C759] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#35C759] animate-pulse" /> Verified Stream
          </span>
        </div>
      </div>

      {/* Main Job Hero Header Card */}
      <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B5121B] via-[#780A10] to-[#292929]" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-16 h-16 rounded-2xl bg-[#181818] border border-[#292929] flex items-center justify-center text-2xl font-extrabold text-[#F5F5F5] shadow-inner shrink-0">
              {job.company.charAt(0)}
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] tracking-tight">
                  {job.title}
                </h1>
                {job.matchScore && (
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#35C759]/15 text-[#35C759] border border-[#35C759]/30">
                    {job.matchScore}% MATCH
                  </span>
                )}
              </div>
              <p className="text-base font-semibold text-[#929292]">{job.company}</p>
            </div>
          </div>

          {/* Sticky Quick Actions in Header */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => toggleSave(job.id, job.title)}
              className="flex-1 md:flex-initial"
              leftIcon={<Bookmark className={`w-4 h-4 ${saved ? 'fill-[#B5121B] text-[#B5121B]' : ''}`} />}
            >
              {saved ? 'Saved' : 'Save Job'}
            </Button>

            <Button
              variant="primary"
              size="lg"
              onClick={() => setIsApplyOpen(true)}
              className="flex-1 md:flex-initial font-bold uppercase tracking-wider font-mono text-sm px-8"
              rightIcon={<CheckCircle2 className="w-4 h-4" />}
            >
              APPLY NOW
            </Button>
          </div>
        </div>

        {/* Specifications Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#292929] text-xs font-mono">
          <div className="space-y-1">
            <span className="text-[#929292] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#B5121B]" /> LOCATION
            </span>
            <p className="text-sm font-sans font-semibold text-[#F5F5F5]">{job.location}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[#929292] flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-[#35C759]" /> COMPENSATION
            </span>
            <p className="text-sm font-sans font-bold text-[#F5F5F5]">{job.salary}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[#929292] flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#929292]" /> WORK TYPE
            </span>
            <p className="text-sm font-sans font-semibold text-[#F5F5F5]">{job.jobType}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[#929292] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#929292]" /> EXPERIENCE
            </span>
            <p className="text-sm font-sans font-semibold text-[#F5F5F5]">{job.experience}</p>
          </div>
        </div>
      </div>

      {/* Main Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Overview */}
          <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold text-[#F5F5F5] flex items-center gap-2 font-mono">
              <Flame className="w-4 h-4 text-[#B5121B]" /> Role Overview
            </h3>
            <p className="text-sm text-[#929292] leading-relaxed font-sans">{job.description}</p>
          </div>

          {/* Key Responsibilities */}
          {job.responsibilities && job.responsibilities.length > 0 && (
            <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-[#F5F5F5] flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 text-[#35C759]" /> Key Responsibilities
              </h3>
              <ul className="space-y-3 text-sm text-[#929292] leading-relaxed">
                {job.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B5121B] mt-2 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Requirements & Qualifications */}
          {job.requirements && job.requirements.length > 0 && (
            <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-[#F5F5F5] flex items-center gap-2 font-mono">
                <Sparkles className="w-4 h-4 text-[#B5121B]" /> Requirements & Qualifications
              </h3>
              <ul className="space-y-3 text-sm text-[#929292] leading-relaxed">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#35C759] mt-2 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits */}
          {job.benefits && job.benefits.length > 0 && (
            <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-[#F5F5F5] flex items-center gap-2 font-mono">
                <Building2 className="w-4 h-4 text-[#FFB020]" /> Perks & Benefits
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {job.benefits.map((b, i) => (
                  <div
                    key={i}
                    className="p-3 bg-[#080808] border border-[#292929] rounded-xl text-xs text-[#F5F5F5] flex items-center gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#35C759]" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Col: Skills Tags + About Company */}
        <div className="space-y-6">
          <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-[#F5F5F5] uppercase tracking-wider font-mono">
              Required Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <Badge key={skill} variant="red" size="md">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-[#F5F5F5] uppercase tracking-wider font-mono">
              About {job.company}
            </h3>
            <p className="text-xs text-[#929292] leading-relaxed">
              {job.aboutCompany?.overview || `${job.company} is an active technology leader hiring top tier engineering talent.`}
            </p>

            <div className="space-y-2.5 pt-3 border-t border-[#292929] text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-[#929292]">INDUSTRY</span>
                <span className="text-[#F5F5F5] font-sans font-semibold">
                  {job.aboutCompany?.industry || 'Technology'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#929292]">COMPANY SIZE</span>
                <span className="text-[#F5F5F5] font-sans">
                  {job.aboutCompany?.size || '100 - 500'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#929292]">FOUNDED</span>
                <span className="text-[#F5F5F5] font-sans">
                  {job.aboutCompany?.founded || '2020'}
                </span>
              </div>
            </div>

            {job.aboutCompany?.website && (
              <a
                href={job.aboutCompany.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-2 inline-flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#181818] border border-[#292929] text-xs font-semibold text-[#F5F5F5] hover:border-[#B5121B] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" /> Visit Company Website
              </a>
            )}
          </div>

          <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 space-y-3 text-xs">
            <div className="flex items-center gap-2 text-[#929292] font-mono">
              <Layers className="w-4 h-4 text-[#B5121B]" />
              <span className="uppercase font-bold">Source Telemetry</span>
            </div>
            <p className="text-[#929292]">
              Collected from <strong className="text-[#F5F5F5]">{job.source}</strong>. Verified and
              scraped {job.postedAt}.
            </p>
            <a
              href={job.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B5121B] hover:underline flex items-center gap-1 font-semibold"
            >
              Inspect Raw Public Feed <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Similar Jobs Carousel */}
      {similarJobs.length > 0 && (
        <div className="pt-8 border-t border-[#292929] space-y-4">
          <h2 className="text-xl font-bold text-[#F5F5F5] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#B5121B]" /> Similar High-Performance Positions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {similarJobs.map((simJob, idx) => (
              <JobCard key={simJob.id} job={simJob} index={idx} />
            ))}
          </div>
        </div>
      )}

      {/* Interactive Apply Modal */}
      <ApplyModal
        job={job}
        isOpen={isApplyOpen}
        onClose={() => setIsApplyOpen(false)}
      />
    </div>
  );
};

export default JobDetails;
