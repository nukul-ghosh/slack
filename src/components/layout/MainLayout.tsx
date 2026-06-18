import React from 'react';
import { Sidebar } from './Sidebar';
import { Workspace } from './Workspace';

export const MainLayout: React.FC = () => {
  return (
    <div className="flex h-screen bg-slate-900 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Workspace />
      </div>
    </div>
  );
};
