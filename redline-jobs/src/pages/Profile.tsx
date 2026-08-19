import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import {
  User,
  MapPin,
  Briefcase,
  FileText,
  Upload,
  Plus,
  X,
  Sparkles,
  CheckCircle2,
  Phone,
  IndianRupee,
} from 'lucide-react';

export const Profile: React.FC = () => {
  const { profile, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({ ...profile });
  const [newSkill, setNewSkill] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingResume, setIsUploadingResume] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise((res) => setTimeout(res, 400));
    updateProfile(formData);
    setIsSaving(false);
    addToast({
      title: 'Profile Synchronized',
      message: 'Your candidate telemetry has been updated.',
      type: 'success',
    });
  };

  const handleAddSkill = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      const updated = [...formData.skills, newSkill.trim()];
      setFormData({ ...formData, skills: updated });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    const updated = formData.skills.filter((s) => s !== skillToRemove);
    setFormData({ ...formData, skills: updated });
  };

  const handleResumeSimulatedUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploadingResume(true);
      await new Promise((res) => setTimeout(res, 800));
      const updatedProfile = {
        ...formData,
        resumeFileName: file.name,
        resumeFileSize: `${(file.size / 1024).toFixed(0)} KB`,
        resumeUpdatedAt: 'Just now',
      };
      setFormData(updatedProfile);
      updateProfile(updatedProfile);
      setIsUploadingResume(false);
      addToast({
        title: 'Resume Uploaded & Parsed',
        message: `${file.name} attached and synchronized with your match index.`,
        type: 'success',
      });
    }
  };

  return (
    <div className="space-y-8 pb-16 max-w-5xl">
      {/* Header Banner with Metallic Aesthetic */}
      <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B5121B] via-[#780A10] to-[#292929]" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="relative group">
            <div className="w-24 h-24 rounded-2xl bg-[#181818] border-2 border-[#292929] overflow-hidden flex items-center justify-center text-3xl font-extrabold text-[#F5F5F5] shadow-inner">
              {formData.avatarUrl ? (
                <img src={formData.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                formData.fullName.charAt(0)
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#35C759] border-2 border-[#121212] flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            </div>
          </div>

          <div className="space-y-1 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] tracking-tight">
                {formData.fullName}
              </h1>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#B5121B]/20 text-[#B5121B] border border-[#B5121B]/40">
                PRO PILOT
              </span>
            </div>
            <p className="text-sm text-[#929292] font-medium">{formData.headline}</p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#929292] pt-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#B5121B]" /> {formData.location}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-[#35C759]" /> {formData.experienceYears} Years Exp
              </span>
              <span>•</span>
              <span className="text-[#F5F5F5] font-bold">Target: {formData.expectedSalary}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Profile Form */}
      <form onSubmit={handleSave} className="space-y-8">
        {/* Section 1: Basic Information */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-[#292929]">
            <User className="w-4 h-4 text-[#B5121B]" />
            <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
              Candidate Information
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
            <Input
              label="Email Address"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <Input
            label="Professional Headline"
            value={formData.headline}
            onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
            placeholder="e.g. Senior Full Stack & Distributed Systems Engineer"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              leftIcon={<Phone className="w-4 h-4" />}
            />
            <Input
              label="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              leftIcon={<MapPin className="w-4 h-4" />}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#929292] mb-1.5 font-mono">
              Professional Summary &amp; Bio
            </label>
            <textarea
              rows={4}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-[#F5F5F5] text-xs rounded-xl p-3 outline-none focus:ring-1 focus:ring-[#B5121B] resize-none leading-relaxed"
            />
          </div>
        </div>

        {/* Section 2: Technical Skills Tags Editor */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 pb-4 border-b border-[#292929]">
            <Sparkles className="w-4 h-4 text-[#B5121B]" />
            <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
              Core Skills &amp; Tech Stacks
            </h3>
          </div>

          {/* Add skill input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={handleAddSkill}
              placeholder="Add skill (e.g. Docker, Rust, Kafka, Tailwind) and press Enter"
              className="flex-1 bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-xs text-[#F5F5F5] placeholder-[#929292]/60 rounded-xl px-4 py-2.5 outline-none focus:ring-1 focus:ring-[#B5121B]"
            />
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handleAddSkill}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Add
            </Button>
          </div>

          {/* Skills Chips list */}
          <div className="flex flex-wrap gap-2 pt-2">
            {formData.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] border border-[#292929] text-xs text-[#F5F5F5] font-mono group"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="text-[#929292] hover:text-[#B5121B] p-0.5 rounded transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Section 3: Resume Upload UI */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 pb-4 border-b border-[#292929]">
            <FileText className="w-4 h-4 text-[#B5121B]" />
            <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
              Resume &amp; Application Documents
            </h3>
          </div>

          {/* Upload Dropzone */}
          <label className="border-2 border-dashed border-[#292929] hover:border-[#B5121B]/60 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all bg-[#080808]/50 hover:bg-[#080808]">
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleResumeSimulatedUpload}
              className="hidden"
            />
            <div className="w-14 h-14 rounded-2xl bg-[#181818] border border-[#292929] flex items-center justify-center text-[#B5121B] mb-3 shadow-inner">
              <Upload className={`w-6 h-6 ${isUploadingResume ? 'animate-bounce' : ''}`} />
            </div>
            <h4 className="text-sm font-bold text-[#F5F5F5]">
              {isUploadingResume ? 'Parsing Document...' : 'Upload New Resume PDF'}
            </h4>
            <p className="text-xs text-[#929292] mt-1">Drag &amp; drop or click to browse (PDF, DOCX up to 10MB)</p>
          </label>

          {/* Active Attached Resume Card */}
          {formData.resumeFileName && (
            <div className="p-4 rounded-xl bg-[#080808] border border-[#292929] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#181818] border border-[#292929] flex items-center justify-center text-[#B5121B]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#F5F5F5]">{formData.resumeFileName}</p>
                  <p className="text-[10px] text-[#929292] font-mono">
                    {formData.resumeFileSize} • Synced {formData.resumeUpdatedAt}
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-[#35C759] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> ACTIVE RESUME
              </span>
            </div>
          )}
        </div>

        {/* Section 4: Compensation & Preferences */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 pb-4 border-b border-[#292929]">
            <IndianRupee className="w-4 h-4 text-[#35C759]" />
            <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
              Compensation &amp; Availability
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Expected Salary"
              value={formData.expectedSalary}
              onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
              placeholder="e.g. ₹28L - ₹40L"
            />
            <Input
              label="Current Salary"
              value={formData.currentSalary || ''}
              onChange={(e) => setFormData({ ...formData, currentSalary: e.target.value })}
              placeholder="e.g. ₹22L"
            />
            <Input
              label="Notice Period"
              value={formData.noticePeriod}
              onChange={(e) => setFormData({ ...formData, noticePeriod: e.target.value })}
              placeholder="e.g. 30 Days"
            />
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex justify-end gap-3 pt-4 border-t border-[#292929]">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSaving}
            className="px-8 font-bold uppercase tracking-wider font-mono text-sm"
          >
            SAVE PROFILE CHANGES
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
