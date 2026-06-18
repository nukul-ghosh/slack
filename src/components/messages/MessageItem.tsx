import React, { useState } from 'react';
import type { Message } from '../../types';
import { useAppSelector, useAppDispatch } from '../../hooks/redux';
import { addReaction, removeReaction, updateMessage, deleteMessage } from '../../store/messagesSlice';
import { formatDistanceToNow } from 'date-fns';
import { EmojiPicker } from '../common/EmojiPicker';
import { FilePreview } from '../common/FilePreview';
import { ThreadView } from './ThreadView';

interface MessageItemProps {
  message: Message;
  channelId: string;
  isThreadReply?: boolean;
}

export const MessageItem: React.FC<MessageItemProps> = ({ message, channelId, isThreadReply = false }) => {
  const dispatch = useAppDispatch();
  const { users } = useAppSelector((state) => state.users);
  const { user: currentUser } = useAppSelector((state) => state.auth);
  const sender = users[message.userId];
  
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showThread, setShowThread] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);

  const handleReaction = (emoji: string) => {
    if (!currentUser) return;
    
    const existingReaction = message.reactions.find(r => r.emoji === emoji);
    const userHasReacted = existingReaction?.users.includes(currentUser.id);

    if (userHasReacted) {
      dispatch(removeReaction({ channelId, messageId: message.id, emoji, userId: currentUser.id }));
    } else {
      dispatch(addReaction({ channelId, messageId: message.id, emoji, userId: currentUser.id }));
    }
    
    setShowEmojiPicker(false);
  };

  const handleEdit = () => {
    if (editContent.trim() && editContent !== message.content) {
      dispatch(updateMessage({
        ...message,
        content: editContent,
        edited: true,
        editedAt: new Date(),
      }));
    }
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this message?')) {
      dispatch(deleteMessage({ channelId, messageId: message.id }));
    }
  };

  const threadCount = message.threadMessages?.length || 0;
  const isOwnMessage = currentUser?.id === message.userId;

  // Generate avatar color based on user id
  const avatarColors = [
    'from-purple-500 to-purple-600',
    'from-blue-500 to-blue-600',
    'from-green-500 to-green-600',
    'from-yellow-500 to-orange-500',
    'from-pink-500 to-rose-500',
    'from-indigo-500 to-indigo-600',
    'from-teal-500 to-teal-600',
  ];
  const colorIndex = message.userId ? message.userId.charCodeAt(0) % avatarColors.length : 0;

  return (
    <>
      <div className={`message-container group relative hover:bg-slate-800/50 rounded-md px-4 py-3 transition-colors ${isThreadReply ? 'ml-12' : ''}`}>
        <div className="flex gap-3">
          {/* Avatar */}
          <div className="shrink-0">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${avatarColors[colorIndex]} flex items-center justify-center text-white font-bold shadow-md`}>
              {sender?.alias.charAt(0).toUpperCase() || '?'}
            </div>
          </div>

          {/* Message Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-slate-100 hover:underline cursor-pointer">{sender?.alias || 'Unknown'}</span>
              <span className="text-xs text-slate-500">
                {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
              </span>
              {message.edited && (
                <span className="text-xs text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">(edited)</span>
              )}
            </div>

            {/* Message Text */}
            {isEditing ? (
              <div className="mt-2">
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-md text-slate-100 placeholder-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows={3}
                  autoFocus
                />
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={handleEdit}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 text-sm"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setEditContent(message.content);
                    }}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-100 font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-900 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-1 text-slate-100 leading-relaxed">{message.content}</p>
            )}

            {/* File Attachments */}
            {message.files && message.files.length > 0 && (
              <div className="mt-3 space-y-2">
                {message.files.map((file) => (
                  <FilePreview key={file.id} file={file} />
                ))}
              </div>
            )}

            {/* Reactions */}
            {message.reactions.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {message.reactions.map((reaction) => {
                  const hasReacted = currentUser && reaction.users.includes(currentUser.id);
                  return (
                    <button
                      key={reaction.emoji}
                      onClick={() => handleReaction(reaction.emoji)}
                      className={`flex items-center gap-1.5 px-2 py-1 rounded-md transition-colors ${
                        hasReacted
                          ? 'bg-indigo-600/20 border border-indigo-500 text-white'
                          : 'bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <span className="text-base">{reaction.emoji}</span>
                      <span className="text-xs font-semibold">{reaction.count}</span>
                    </button>
                  );
                })}
                <button
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-slate-800 border border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <span>➕</span>
                </button>
              </div>
            )}

            {/* Thread Info */}
            {!isThreadReply && threadCount > 0 && (
              <button
                onClick={() => setShowThread(true)}
                className="mt-3 text-sm text-blue-400 hover:text-blue-300 flex items-center gap-2 font-medium group/thread"
              >
                <span className="flex -space-x-1">
                  {message.threadMessages?.slice(0, 3).map((tm, i) => (
                    <div key={i} className="w-5 h-5 rounded-md bg-indigo-600 text-white text-xs flex items-center justify-center border-2 border-slate-900">
                      {users[tm.userId]?.alias.charAt(0).toUpperCase() || '?'}
                    </div>
                  ))}
                </span>
                <span className="group-hover/thread:underline">{threadCount} {threadCount === 1 ? 'reply' : 'replies'}</span>
                <span className="text-slate-500">View thread →</span>
              </button>
            )}
          </div>
        </div>

        {/* Action Buttons (shown on hover) */}
        <div className="message-actions flex items-center gap-1 bg-slate-800 rounded-lg shadow-lg border border-slate-700 p-1">
          {!isThreadReply && (
            <button
              onClick={() => setShowThread(true)}
              className="p-2 hover:bg-slate-700 rounded-md transition-colors tooltip"
              data-tooltip="Reply in thread"
            >
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
          )}
          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="p-2 hover:bg-slate-700 rounded-md transition-colors tooltip"
            data-tooltip="Add reaction"
          >
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          {isOwnMessage && (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 hover:bg-slate-700 rounded-md transition-colors tooltip"
                data-tooltip="Edit"
              >
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={handleDelete}
                className="p-2 hover:bg-red-900/50 rounded-md transition-colors tooltip"
                data-tooltip="Delete"
              >
                <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Emoji Picker */}
        {showEmojiPicker && (
          <div className="ml-14 mt-2">
            <EmojiPicker onEmojiSelect={handleReaction} onClose={() => setShowEmojiPicker(false)} />
          </div>
        )}
      </div>

      {/* Thread Modal */}
      {showThread && !isThreadReply && (
        <ThreadView
          message={message}
          channelId={channelId}
          onClose={() => setShowThread(false)}
        />
      )}
    </>
  );
};
