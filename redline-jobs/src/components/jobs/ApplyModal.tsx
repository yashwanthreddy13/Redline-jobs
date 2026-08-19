import React, { useState } from 'react';
import { Job } from '../../types';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { applicationsService } from '../../services/applications';
import { CheckCircle2, FileText, Upload, Sparkles, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ApplyModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({ job, isOpen, onClose }) => {
  const { profile } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [coverNote, setCoverNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!job) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate API call & auto-create entry in Application Tracker
    await new Promise((res) => setTimeout(res, 800));

    await applicationsService.addApplication({
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      location: job.location,
      salary: job.salary,
      stage: 'APPLIED',
      notes: coverNote || `Applied directly via Redline Jobs on ${new Date().toLocaleDateString()}.`,
      source: job.source,
      priority: 'High',
      matchScore: job.matchScore || 95,
      nextStep: 'Awaiting Recruiter Response',
    });

    setSubmitting(false);
    setIsSuccess(true);

    addToast({
      title: 'Application Dispatched!',
      message: `Your profile for ${job.title} at ${job.company} was submitted and tracked.`,
      type: 'success',
    });
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setCoverNote('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleResetAndClose}
      title={isSuccess ? undefined : `Apply to ${job.company}`}
      subtitle={isSuccess ? undefined : job.title}
      maxWidth="lg"
    >
      {isSuccess ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#35C759]/20 border border-[#35C759] mx-auto flex items-center justify-center text-[#35C759] shadow-[0_0_20px_rgba(53,199,89,0.3)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#F5F5F5]">
              Application Dispatched at Full Throttle!
            </h3>
            <p className="text-sm text-[#929292] mt-1 max-w-sm mx-auto">
              Your application has been logged and synced with your{' '}
              <strong className="text-white">Application Tracker</strong> under the "Applied" stage.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080808] border border-[#292929] max-w-sm mx-auto text-left text-xs space-y-1.5 font-mono">
            <div className="text-[#929292]">
              Job: <span className="text-[#F5F5F5] font-sans">{job.title}</span>
            </div>
            <div className="text-[#929292]">
              Company: <span className="text-[#F5F5F5] font-sans">{job.company}</span>
            </div>
            <div className="text-[#929292]">
              Candidate: <span className="text-[#35C759]">{profile.fullName}</span>
            </div>
            <div className="text-[#929292]">
              Source: <span className="text-[#B5121B]">{job.source}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                handleResetAndClose();
                navigate('/applications');
              }}
            >
              View in Application Tracker
            </Button>
            <Button variant="primary" size="md" onClick={handleResetAndClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Full Name"
              defaultValue={profile.fullName}
              disabled
              className="opacity-80"
            />
            <Input
              label="Email Address"
              defaultValue={profile.email}
              disabled
              className="opacity-80"
            />
          </div>

          {/* Attached Resume */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#929292] mb-1.5 font-mono">
              Attached Resume
            </label>
            <div className="p-3 bg-[#080808] border border-[#292929] rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#181818] border border-[#292929] flex items-center justify-center text-[#B5121B]">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F5F5F5]">
                    {profile.resumeFileName || 'Default_Resume.pdf'}
                  </p>
                  <p className="text-[10px] text-[#929292] font-mono">
                    {profile.resumeFileSize || '284 KB'} • Synced from Profile
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-[#35C759] bg-[#35C759]/10 px-2 py-0.5 rounded border border-[#35C759]/30">
                READY
              </span>
            </div>
          </div>

          {/* Cover Note */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#929292] mb-1.5 font-mono">
              Quick Note / Cover Pitch (Optional)
            </label>
            <textarea
              rows={3}
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              placeholder="Highlight why your skills and speed make you the ideal candidate for this role..."
              className="w-full bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-[#F5F5F5] placeholder-[#929292]/50 text-xs rounded-xl p-3 outline-none focus:ring-1 focus:ring-[#B5121B] transition-all resize-none"
            />
          </div>

          {/* Original Source Notice */}
          <div className="p-3 bg-[#181818] border border-[#292929] rounded-xl flex items-center justify-between text-xs text-[#929292]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B5121B]" />
              <span>
                Verified listing aggregated from <strong className="text-white">{job.source}</strong>
              </span>
            </div>
            <a
              href={job.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B5121B] hover:underline flex items-center gap-1 font-semibold"
            >
              Source Link <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#292929]">
            <Button type="button" variant="ghost" size="md" onClick={handleResetAndClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={submitting}
              rightIcon={<CheckCircle2 className="w-4 h-4" />}
            >
              Submit Application
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
