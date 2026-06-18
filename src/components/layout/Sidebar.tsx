import React, { useState } from 'react';
import { useAppSelector } from '../../hooks/redux';
import { useAuth } from '../../hooks/useAuth';
import { ChannelList } from '../channels/ChannelList';
import { CreateChannelModal } from '../channels/CreateChannelModal';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const { channels } = useAppSelector((state) => state.channels);
  const [showCreateChannel, setShowCreateChannel] = useState(false);

  return (
    <>
      <div className="w-72 bg-slate-950 border-r border-slate-800 text-white flex flex-col">
        {/* Workspace Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg">
              <span className="text-lg">💬</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-white">Workspace</h1>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs text-slate-400">Online</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowCreateChannel(true)}
            className="w-8 h-8 flex items-center justify-center rounded-md bg-slate-800 hover:bg-slate-700 transition-colors text-lg"
            title="Create Channel"
          >
            +
          </button>
        </div>

        {/* Channels Section */}
        <div className="flex-1 overflow-y-auto custom-scrollbar py-4">
          <div className="px-3 mb-4">
            <div className="flex items-center justify-between mb-2 px-2">
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Channels</h2>
              <button
                onClick={() => setShowCreateChannel(true)}
                className="text-slate-400 hover:text-white transition-colors text-sm"
              >
                ＋
              </button>
            </div>
            <ChannelList channels={channels} />
          </div>

          {/* Direct Messages placeholder */}
          <div className="px-3 mt-6">
            <div className="flex items-center justify-between mb-2 px-2">
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Direct Messages</h2>
            </div>
            <p className="text-sm text-slate-500 px-2 italic">Coming soon...</p>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-3 border-t border-slate-800 bg-slate-900/50">
          <div className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-sm font-bold shadow-md">
                  {user?.alias.charAt(0).toUpperCase()}
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950"></span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user?.alias}</p>
                <p className="text-xs text-slate-400 truncate">{user?.status || 'Active'}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-8 h-8 flex items-center justify-center rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Logout"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {showCreateChannel && (
        <CreateChannelModal onClose={() => setShowCreateChannel(false)} />
      )}
    </>
  );
};
