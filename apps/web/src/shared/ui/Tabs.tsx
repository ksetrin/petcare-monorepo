import React from 'react';
import { cn } from '../lib/utils';

export interface TabsProps {
  tabs: string[];
  activeTab: string;
  onChange: (tab: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div className={cn("flex space-x-2 overflow-x-auto pb-2 scrollbar-hide", className)}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors",
              isActive 
                ? "bg-primary-600 text-white shadow-sm" 
                : "bg-white text-neutral-500 hover:bg-neutral-100 border border-neutral-200"
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
