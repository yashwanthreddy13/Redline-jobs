import React, { useState, useEffect } from 'react';
import { Application, ApplicationStage } from '../../types';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface AddAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (appData: Omit<Application, 'id' | 'appliedDate'> & { id?: string; appliedDate?: string }) => void;
  initialData?: Application | null;
}

const STAGES: ApplicationStage[] = ['SAVED', 'APPLIED', 'INTERVIEW', 'SELECTED', 'REJECTED'];

export const AddAppModal: React.FC<AddAppModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}) => {
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [stage, setStage] = useState<ApplicationStage>('APPLIED');
  const [source, setSource] = useState('TechBoards Global');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('High');

  useEffect(() => {
    if (initialData) {
      setJobTitle(initialData.jobTitle);
      setCompany(initialData.company);
      setLocation(initialData.location);
      setSalary(initialData.salary);
      setStage(initialData.stage);
      setSource(initialData.source);
      setNotes(initialData.notes);
      setPriority(initialData.priority || 'High');
    } else {
      setJobTitle('');
      setCompany('');
      setLocation('Bangalore / Remote');
      setSalary('₹25L - ₹35L');
      setStage('APPLIED');
      setSource('TechBoards Global');
      setNotes('');
      setPriority('High');
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle.trim() || !company.trim()) return;

    onSave({
      id: initialData?.id,
      jobTitle: jobTitle.trim(),
      company: company.trim(),
      location: location.trim(),
      salary: salary.trim(),
      stage,
      source,
      notes: notes.trim(),
      priority,
      appliedDate: initialData?.appliedDate || new Date().toISOString().split('T')[0],
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Tracked Application' : 'Log New Job Application'}
      subtitle="Track your acceleration funnel from submission to offer"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Job Title"
            required
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g. Senior Python Engineer"
          />
          <Input
            label="Company"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Apex Scale Labs"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Bangalore (Hybrid)"
          />
          <Input
            label="Salary Range / CTC"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="e.g. ₹28L - ₹38L"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#929292] mb-1.5 font-mono">
              Stage
            </label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value as ApplicationStage)}
              className="w-full bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-[#F5F5F5] text-xs rounded-xl px-3 py-2.5 outline-none font-semibold"
            >
              {STAGES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#929292] mb-1.5 font-mono">
              Source
            </label>
            <input
              type="text"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-[#F5F5F5] text-xs rounded-xl px-3 py-2.5 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#929292] mb-1.5 font-mono">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
              className="w-full bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-[#F5F5F5] text-xs rounded-xl px-3 py-2.5 outline-none font-semibold"
            >
              <option value="High">🔥 High</option>
              <option value="Medium">⚡ Medium</option>
              <option value="Low">💤 Low</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#929292] mb-1.5 font-mono">
            Notes & Next Steps
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Interview rounds, recruiter name, compensation breakdown, preparation notes..."
            className="w-full bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-[#F5F5F5] placeholder-[#929292]/50 text-xs rounded-xl p-3 outline-none focus:ring-1 focus:ring-[#B5121B] resize-none"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#292929]">
          <Button type="button" variant="ghost" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md">
            {initialData ? 'Update Application' : 'Save to Board'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
