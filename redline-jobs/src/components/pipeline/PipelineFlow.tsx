import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export const PipelineConnector: React.FC = () => {
  return (
    <div className="hidden lg:flex items-center justify-center -mx-2 z-10 select-none">
      <div className="relative flex items-center justify-center w-8">
        {/* Animated glowing red pulse bead */}
        <motion.div
          animate={{ x: [-8, 8, -8], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-2 h-2 rounded-full bg-[#B5121B] shadow-[0_0_8px_#B5121B]"
        />
        <ChevronRight className="w-4 h-4 text-[#B5121B]/60 absolute" />
      </div>
    </div>
  );
};
