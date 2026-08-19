import React, { useState } from 'react';
import { Application, ApplicationStage } from '../../types';
import { ApplicationCard } from './ApplicationCard';
import { AddAppModal } from './AddAppModal';
import { Button } from '../ui/Button';
import { Plus, Search, Layers } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

interface KanbanBoardProps {
  applications: Application[];
  onMoveStage: (id: string, stage: ApplicationStage) => void;
  onSaveApp: (app: Omit<Application, 'id' | 'appliedDate'> & { id?: string; appliedDate?: string }) => void;
  onDeleteApp: (id: string) => void;
}

interface ColumnConfig {
  stage: ApplicationStage;
  label: string;
  dotColor: string;
  borderColor: string;
}

const COLUMNS: ColumnConfig[] = [
  { stage: 'SAVED', label: 'Saved', dotColor: 'bg-[#929292]', borderColor: 'border-[#929292]/30' },
  { stage: 'APPLIED', label: 'Applied', dotColor: 'bg-[#3182CE]', borderColor: 'border-[#3182CE]/30' },
  { stage: 'INTERVIEW', label: 'Interview', dotColor: 'bg-[#FFB020]', borderColor: 'border-[#FFB020]/30' },
  { stage: 'SELECTED', label: 'Selected / Offer', dotColor: 'bg-[#35C759]', borderColor: 'border-[#35C759]/30' },
  { stage: 'REJECTED', label: 'Archived / Rejected', dotColor: 'bg-[#780A10]', borderColor: 'border-[#780A10]/30' },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  applications,
  onMoveStage,
  onSaveApp,
  onDeleteApp,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);

  const filteredApps = applications.filter(
    (a) =>
      a.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.notes.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingApp(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (app: Application) => {
    setEditingApp(app);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#121212] border border-[#292929] rounded-2xl p-4">
        {/* Search inside board */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#929292] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tracked applications..."
            className="w-full bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-xs text-[#F5F5F5] placeholder-[#929292]/60 rounded-xl pl-9 pr-4 py-2.5 outline-none focus:ring-1 focus:ring-[#B5121B]"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[#929292] font-mono hidden sm:inline">
            Total: <strong className="text-white">{applications.length}</strong> active
          </span>
          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenAdd}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Application
          </Button>
        </div>
      </div>

      {/* 5-Column Kanban Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-6">
        {COLUMNS.map((col) => {
          const colApps = filteredApps.filter((a) => a.stage === col.stage);

          return (
            <div
              key={col.stage}
              className="bg-[#0e0e0e] border border-[#292929] rounded-2xl p-3 flex flex-col min-h-[500px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#292929] px-1">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${col.dotColor}`} />
                  <h3 className="font-bold text-xs text-[#F5F5F5] uppercase tracking-wider font-mono">
                    {col.label}
                  </h3>
                </div>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#181818] border border-[#292929] text-[#929292]">
                  {colApps.length}
                </span>
              </div>

              {/* Cards Container */}
              <div className="flex-1 space-y-3 overflow-y-auto">
                <AnimatePresence>
                  {colApps.map((app) => (
                    <ApplicationCard
                      key={app.id}
                      app={app}
                      onMoveStage={onMoveStage}
                      onEdit={handleOpenEdit}
                      onDelete={onDeleteApp}
                    />
                  ))}
                </AnimatePresence>

                {colApps.length === 0 && (
                  <div className="h-32 border border-dashed border-[#292929] rounded-xl flex flex-col items-center justify-center text-center p-3 text-[#929292] text-xs">
                    <Layers className="w-5 h-5 mb-1 opacity-40 text-[#B5121B]" />
                    <span>No applications in this stage</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      <AddAppModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onSaveApp}
        initialData={editingApp}
      />
    </div>
  );
};
