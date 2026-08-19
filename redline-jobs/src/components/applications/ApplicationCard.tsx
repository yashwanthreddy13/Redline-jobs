import React from 'react';
import { Application, ApplicationStage } from '../../types';
import { motion } from 'framer-motion';
import {
  MapPin,
  Calendar,
  MoreVertical,
  ChevronRight,
  ChevronLeft,
  Trash2,
  Edit2,
  FileText,
  Sparkles,
} from 'lucide-react';

interface ApplicationCardProps {
  app: Application;
  onMoveStage: (id: string, stage: ApplicationStage) => void;
  onEdit: (app: Application) => void;
  onDelete: (id: string) => void;
}

const STAGES: ApplicationStage[] = ['SAVED', 'APPLIED', 'INTERVIEW', 'SELECTED', 'REJECTED'];

export const ApplicationCard: React.FC<ApplicationCardProps> = ({
  app,
  onMoveStage,
  onEdit,
  onDelete,
}) => {
  const currentStageIndex = STAGES.indexOf(app.stage);
  const prevStage = currentStageIndex > 0 ? STAGES[currentStageIndex - 1] : null;
  const nextStage =
    currentStageIndex < STAGES.length - 1 && app.stage !== 'REJECTED'
      ? STAGES[currentStageIndex + 1]
      : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className="group relative bg-[#121212] border border-[#292929] hover:border-[#B5121B]/50 rounded-xl p-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.8),0_0_15px_rgba(181,18,27,0.12)] space-y-3"
    >
      {/* Top Accent line */}
      <div
        className={`absolute top-0 left-0 bottom-0 w-1 rounded-l ${
          app.stage === 'SELECTED'
            ? 'bg-[#35C759]'
            : app.stage === 'INTERVIEW'
            ? 'bg-[#FFB020]'
            : app.stage === 'REJECTED'
            ? 'bg-[#929292]'
            : 'bg-[#B5121B]'
        }`}
      />

      <div className="pl-1.5 flex items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-[#F5F5F5] group-hover:text-white transition-colors leading-snug">
            {app.jobTitle}
          </h4>
          <p className="text-xs font-semibold text-[#929292] mt-0.5">{app.company}</p>
        </div>

        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
          <button
            onClick={() => onEdit(app)}
            className="p-1 rounded text-[#929292] hover:text-[#F5F5F5] hover:bg-[#181818]"
            title="Edit Application"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(app.id)}
            className="p-1 rounded text-[#929292] hover:text-[#B5121B] hover:bg-[#181818]"
            title="Delete Application"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Meta tags */}
      <div className="pl-1.5 grid grid-cols-2 gap-1.5 text-[11px] text-[#929292]">
        <span className="truncate flex items-center gap-1">
          <MapPin className="w-3 h-3 text-[#B5121B]" /> {app.location}
        </span>
        <span className="text-right font-mono text-[#F5F5F5] font-semibold">{app.salary}</span>
      </div>

      {/* Notes / Next Step Box */}
      {app.notes && (
        <div className="pl-1.5">
          <p className="text-[11px] text-[#929292] bg-[#080808] border border-[#292929]/70 rounded-lg p-2 leading-relaxed line-clamp-2">
            {app.notes}
          </p>
        </div>
      )}

      {/* Footer & Stage Shift Buttons */}
      <div className="pl-1.5 pt-2 border-t border-[#292929]/70 flex items-center justify-between text-[10px] text-[#929292] font-mono">
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" /> {app.appliedDate}
        </span>

        {/* Stage Shift Controls */}
        <div className="flex items-center gap-1">
          {prevStage && (
            <button
              onClick={() => onMoveStage(app.id, prevStage)}
              className="p-1 rounded bg-[#181818] border border-[#292929] text-[#929292] hover:text-white flex items-center"
              title={`Move back to ${prevStage}`}
            >
              <ChevronLeft className="w-3 h-3" />
            </button>
          )}

          {nextStage && (
            <button
              onClick={() => onMoveStage(app.id, nextStage)}
              className="px-2 py-1 rounded bg-[#181818] hover:bg-[#B5121B] hover:text-white border border-[#292929] hover:border-[#B5121B] text-[#F5F5F5] flex items-center gap-0.5 transition-colors font-sans font-semibold text-[10px]"
              title={`Advance to ${nextStage}`}
            >
              Advance <ChevronRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
