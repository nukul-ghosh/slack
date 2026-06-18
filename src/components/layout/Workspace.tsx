import React from 'react';
import { useAppSelector } from '../../hooks/redux';
import { ChannelView } from '../channels/ChannelView';

export const Workspace: React.FC = () => {
  const { activeChannelId, channels } = useAppSelector((state) => state.channels);
  const activeChannel = channels.find((c) => c.id === activeChannelId);

  return (
    <div className="flex-1 flex flex-col bg-slate-900">
      {activeChannel ? (
        <ChannelView channel={activeChannel} />
      ) : (
        <div className="flex-1 flex items-center justify-center bg-slate-900">
          <div className="text-center max-w-md px-6">
            {/* Illustration */}
            <div className="w-32 h-32 mx-auto mb-8 relative">
              <div className="absolute inset-0 bg-indigo-600/10 rounded-3xl rotate-6"></div>
              <div className="absolute inset-0 bg-emerald-500/10 rounded-3xl -rotate-6"></div>
              <div className="relative w-full h-full bg-slate-800 rounded-3xl shadow-xl flex items-center justify-center border border-slate-700">
                <span className="text-6xl">💬</span>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white mb-3">
              Welcome to Slack Clone
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Select a channel from the sidebar to start collaborating with your team
            </p>

            {/* Quick tips */}
            <div className="grid gap-4 text-left">
              <div className="flex items-start gap-3 p-4 bg-slate-800 rounded-lg border border-slate-700 hover:bg-slate-800/80 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-indigo-600/20 flex items-center justify-center shrink-0">
                  <span className="text-xl">#</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-100">Browse channels</h3>
                  <p className="text-sm text-slate-400">Click on any channel in the sidebar to view messages</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-slate-800 rounded-lg border border-slate-700 hover:bg-slate-800/80 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                  <span className="text-xl">+</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-100">Create a channel</h3>
                  <p className="text-sm text-slate-400">Click the + button to create a new channel for your team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
