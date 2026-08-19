import React from 'react';

export const JobCardSkeleton: React.FC = () => {
  return (
    <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 animate-pulse">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-12 h-12 rounded-xl bg-[#181818]" />
          <div className="space-y-2 flex-1">
            <div className="h-5 bg-[#181818] rounded w-1/3" />
            <div className="h-4 bg-[#181818] rounded w-1/4" />
          </div>
        </div>
        <div className="w-8 h-8 rounded-lg bg-[#181818]" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
        <div className="h-8 bg-[#181818] rounded-lg" />
        <div className="h-8 bg-[#181818] rounded-lg" />
        <div className="h-8 bg-[#181818] rounded-lg" />
        <div className="h-8 bg-[#181818] rounded-lg" />
      </div>

      <div className="flex gap-2 mb-5">
        <div className="h-6 bg-[#181818] rounded-full w-16" />
        <div className="h-6 bg-[#181818] rounded-full w-20" />
        <div className="h-6 bg-[#181818] rounded-full w-14" />
      </div>

      <div className="pt-4 border-t border-[#292929] flex justify-between items-center">
        <div className="h-4 bg-[#181818] rounded w-24" />
        <div className="h-9 bg-[#181818] rounded-lg w-28" />
      </div>
    </div>
  );
};

export const DashboardStatsSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-[#121212] border border-[#292929] rounded-2xl p-6 animate-pulse">
          <div className="flex justify-between items-start mb-4">
            <div className="h-4 bg-[#181818] rounded w-20" />
            <div className="w-10 h-10 bg-[#181818] rounded-xl" />
          </div>
          <div className="h-8 bg-[#181818] rounded w-32 mb-4" />
          <div className="h-3 bg-[#181818] rounded w-24" />
        </div>
      ))}
    </div>
  );
};
