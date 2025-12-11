import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  accentColor?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, description }) => {
  return (
    <div className="bg-stone-900 border border-stone-800 rounded-lg p-5 shadow-lg relative overflow-hidden group hover:border-moss-700 transition-colors duration-300">
      <div className="flex justify-between items-start relative z-10">
        <div>
          <p className="text-stone-400 text-sm font-medium uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-bold text-stone-100 mt-1">{value}</h3>
          {description && (
            <p className="text-stone-500 text-xs mt-2">{description}</p>
          )}
        </div>
        <div className="p-2 bg-stone-800 rounded-md text-moss-500 group-hover:text-moss-400 group-hover:bg-stone-700 transition-colors">
          <Icon size={24} />
        </div>
      </div>
      {/* Decorative background glow */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-moss-900/20 rounded-full blur-2xl group-hover:bg-moss-800/30 transition-all"></div>
    </div>
  );
};

export default StatCard;