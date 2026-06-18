import React from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { setActiveChannel } from '../../store/channelsSlice';
import type { Channel } from '../../types';

interface ChannelListProps {
  channels: Channel[];
}

export const ChannelList: React.FC<ChannelListProps> = ({ channels }) => {
  const dispatch = useAppDispatch();
  const { activeChannelId } = useAppSelector((state) => state.channels);
  const { user } = useAppSelector((state) => state.auth);

  const handleChannelClick = (channelId: string) => {
    dispatch(setActiveChannel(channelId));
  };

  // Filter channels user is a member of
  const userChannels = channels.filter((channel) => 
    channel.members.includes(user?.id || '')
  );

  return (
    <div className="space-y-0.5">
      {userChannels.length === 0 ? (
        <p className="text-sm text-slate-500 px-2 italic">No channels yet</p>
      ) : (
        userChannels.map((channel) => (
          <button
            key={channel.id}
            onClick={() => handleChannelClick(channel.id)}
            className={`channel-item w-full text-left px-3 py-1.5 rounded transition-colors group ${
              activeChannelId === channel.id
                ? 'bg-indigo-600 text-white font-medium'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`}
          >
            <span className={`text-base transition-colors ${
              activeChannelId === channel.id ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
            }`}>
              {channel.isPrivate ? '🔒' : '#'}
            </span>
            <span className="ml-2 truncate text-sm">{channel.name}</span>
          </button>
        ))
      )}
    </div>
  );
};
