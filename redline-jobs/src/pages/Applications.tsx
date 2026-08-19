import React, { useState, useEffect } from 'react';
import { Application, ApplicationStage } from '../types';
import { applicationsService } from '../services/applications';
import { KanbanBoard } from '../components/applications/KanbanBoard';
import { Button } from '../components/ui/Button';
import { useToast } from '../context/ToastContext';
import { FileSpreadsheet, RotateCcw, Sparkles } from 'lucide-react';

export const Applications: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { addToast } = useToast();

  const loadApplications = async () => {
    setIsLoading(true);
    try {
      const data = await applicationsService.getApplications();
      setApplications(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleMoveStage = async (id: string, stage: ApplicationStage) => {
    const updated = await applicationsService.moveStage(id, stage);
    if (updated) {
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, stage } : a))
      );
      addToast({
        title: `Advanced to ${stage}`,
        message: `${updated.jobTitle} at ${updated.company} moved to ${stage}.`,
        type: 'info',
      });
    }
  };

  const handleSaveApp = async (
    appData: Omit<Application, 'id' | 'appliedDate'> & { id?: string; appliedDate?: string }
  ) => {
    if (appData.id) {
      // Edit
      const updated = await applicationsService.updateApplication(appData.id, appData);
      if (updated) {
        setApplications((prev) =>
          prev.map((a) => (a.id === appData.id ? { ...a, ...appData } : a))
        );
        addToast({
          title: 'Application Updated',
          message: 'Changes saved to your board.',
          type: 'success',
        });
      }
    } else {
      // Add new
      const created = await applicationsService.addApplication(appData);
      setApplications((prev) => [created, ...prev]);
      addToast({
        title: 'Application Logged',
        message: `${created.jobTitle} added to tracker.`,
        type: 'success',
      });
    }
  };

  const handleDeleteApp = async (id: string) => {
    await applicationsService.deleteApplication(id);
    setApplications((prev) => prev.filter((a) => a.id !== id));
    addToast({
      title: 'Application Removed',
      message: 'Card deleted from board.',
      type: 'info',
    });
  };

  const handleResetDefaults = async () => {
    const resetData = await applicationsService.resetToDefaults();
    setApplications(resetData);
    addToast({
      title: 'Board Reset to Demo Defaults',
      type: 'info',
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileSpreadsheet className="w-4 h-4 text-[#B5121B]" />
            <span className="text-xs font-mono font-bold text-[#929292] uppercase tracking-wider">
              CAREER ACCELERATOR FUNNEL
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight">
            Application Tracker
          </h1>
          <p className="text-sm text-[#929292] mt-0.5">
            Monitor and manage your active interviews, offers, and submitted positions.
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleResetDefaults}
          className="text-xs text-[#929292] hover:text-[#F5F5F5]"
          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
        >
          Reset Demo Data
        </Button>
      </div>

      {/* Kanban Board */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 animate-pulse">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-96 bg-[#121212] border border-[#292929] rounded-2xl" />
          ))}
        </div>
      ) : (
        <KanbanBoard
          applications={applications}
          onMoveStage={handleMoveStage}
          onSaveApp={handleSaveApp}
          onDeleteApp={handleDeleteApp}
        />
      )}
    </div>
  );
};

export default Applications;
