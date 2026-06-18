import React from 'react';
import type { Channel } from '../../types';
import { useAppSelector } from '../../hooks/redux';

interface ChannelHeaderProps {
  channel: Channel;
}

export const ChannelHeader: React.FC<ChannelHeaderProps> = ({ channel }) => {
  const { users } = useAppSelector((state) => state.users);
  const memberCount = channel.members.length;

  return (
    <div className="h-16 border-b border-slate-700 px-6 flex items-center justify-between bg-slate-800">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{channel.isPrivate ? '🔒' : '#'}</span>
          <h2 className="text-lg font-bold text-white">
            {channel.name}
          </h2>
        </div>
        {channel.description && (
          <>
            <span className="text-slate-600">|</span>
            <span className="text-sm text-slate-400">
              {channel.description}
            </span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700 rounded-md transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="font-medium">{memberCount}</span>
        </button>
        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
};
