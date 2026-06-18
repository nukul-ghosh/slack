import React from 'react';
import type { Channel } from '../../types';
import { ChannelHeader } from './ChannelHeader';
import { MessageList } from '../messages/MessageList';
import { MessageComposer } from '../messages/MessageComposer';

interface ChannelViewProps {
  channel: Channel;
}

export const ChannelView: React.FC<ChannelViewProps> = ({ channel }) => {
  return (
    <div className="flex flex-col h-full">
      <ChannelHeader channel={channel} />
      <MessageList channelId={channel.id} />
      <MessageComposer channelId={channel.id} />
    </div>
  );
};
