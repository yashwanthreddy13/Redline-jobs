import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, IndianRupee, Clock, Briefcase, Bookmark, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  experience: string;
  postedTime: string;
  source: string;
  logoUrl?: string;
}

interface JobCardProps {
  job: Job;
  index: number;
}

const JobCard: React.FC<JobCardProps> = ({ job, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.01 }}
      className="card p-6 border-redline-darkgray hover:border-redline-racing transition-colors group"
    >
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded bg-redline-black border border-redline-darkgray flex items-center justify-center shrink-0 group-hover:border-redline-dark transition-colors overflow-hidden">
            {job.logoUrl ? (
              <img src={job.logoUrl} alt={job.company} className="w-full h-full object-cover" />
            ) : (
              <span className="text-xl font-bold text-gray-500">{job.company.charAt(0)}</span>
            )}
          </div>
          <div>
            <Link to={`/app/jobs/${job.id}`} className="hover:text-redline-racing transition-colors">
              <h3 className="text-xl font-bold text-white mb-1">{job.title}</h3>
            </Link>
            <p className="text-redline-racing font-medium mb-3">{job.company}</p>
            
            <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <IndianRupee className="w-4 h-4" />
                <span>{job.salary}</span>
              </div>
              <div className="flex items-center gap-1">
                <Briefcase className="w-4 h-4" />
                <span>{job.type}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{job.experience}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex md:flex-col justify-between items-end gap-4 border-t border-redline-darkgray md:border-t-0 md:border-l md:pl-4 pt-4 md:pt-0 mt-2 md:mt-0">
          <div className="text-xs text-gray-500 text-right w-full">
            <p>Source: {job.source}</p>
            <p>{job.postedTime}</p>
          </div>
          
          <div className="flex gap-2">
            <button className="p-2 border border-redline-darkgray rounded bg-redline-black hover:text-redline-racing hover:border-redline-racing transition-colors" title="Save Job">
              <Bookmark className="w-4 h-4" />
            </button>
            <Link to={`/app/jobs/${job.id}`} className="flex items-center gap-2 px-4 py-2 bg-redline-charcoal border border-redline-darkgray rounded hover:bg-redline-racing hover:border-redline-racing transition-colors text-sm font-medium">
              View <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default JobCard;
