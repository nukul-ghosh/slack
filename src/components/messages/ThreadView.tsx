import React from 'react';
import type { Message } from '../../types';
import { MessageItem } from './MessageItem';
import { MessageComposer } from './MessageComposer';

interface ThreadViewProps {
  message: Message;
  channelId: string;
  onClose: () => void;
}

export const ThreadView: React.FC<ThreadViewProps> = ({ message, channelId, onClose }) => {
  const threadMessages = message.threadMessages || [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-end z-50">
      <div className="w-full max-w-2xl h-full bg-white shadow-2xl flex flex-col">
        {/* Thread Header */}
        <div className="h-16 border-b border-gray-200 px-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slack-text">Thread</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Thread Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {/* Original Message */}
          <div className="pb-4 border-b border-gray-200 mb-4">
            <MessageItem message={message} channelId={channelId} isThreadReply={false} />
          </div>

          {/* Replies */}
          <div className="space-y-4">
            {threadMessages.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No replies yet</p>
            ) : (
              threadMessages.map((reply) => (
                <MessageItem
                  key={reply.id}
                  message={reply}
                  channelId={channelId}
                  isThreadReply={true}
                />
              ))
            )}
          </div>
        </div>

        {/* Thread Reply Composer */}
        <div className="border-t border-gray-200">
          <MessageComposer channelId={channelId} parentMessageId={message.id} />
        </div>
      </div>
    </div>
  );
};
