import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { MessagesState, Message } from '../types';

const initialState: MessagesState = {
  messages: {},
  loading: false,
  error: null,
};

const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    setMessages: (state, action: PayloadAction<{ channelId: string; messages: Message[] }>) => {
      state.messages[action.payload.channelId] = action.payload.messages;
      state.loading = false;
      state.error = null;
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      const { channelId } = action.payload;
      if (!state.messages[channelId]) {
        state.messages[channelId] = [];
      }
      
      // If it's a thread reply, add it to the parent message's thread
      if (action.payload.parentMessageId) {
        const parentMessage = state.messages[channelId].find(
          m => m.id === action.payload.parentMessageId
        );
        if (parentMessage) {
          if (!parentMessage.threadMessages) {
            parentMessage.threadMessages = [];
          }
          parentMessage.threadMessages.push(action.payload);
        }
      } else {
        state.messages[channelId].push(action.payload);
      }
    },
    updateMessage: (state, action: PayloadAction<Message>) => {
      const { channelId, id, parentMessageId } = action.payload;
      
      if (state.messages[channelId]) {
        if (parentMessageId) {
          // Update thread message
          const parentMessage = state.messages[channelId].find(m => m.id === parentMessageId);
          if (parentMessage?.threadMessages) {
            const index = parentMessage.threadMessages.findIndex(m => m.id === id);
            if (index !== -1) {
              parentMessage.threadMessages[index] = action.payload;
            }
          }
        } else {
          // Update main message
          const index = state.messages[channelId].findIndex(m => m.id === id);
          if (index !== -1) {
            state.messages[channelId][index] = action.payload;
          }
        }
      }
    },
    deleteMessage: (state, action: PayloadAction<{ channelId: string; messageId: string; parentMessageId?: string }>) => {
      const { channelId, messageId, parentMessageId } = action.payload;
      
      if (state.messages[channelId]) {
        if (parentMessageId) {
          // Delete thread message
          const parentMessage = state.messages[channelId].find(m => m.id === parentMessageId);
          if (parentMessage?.threadMessages) {
            parentMessage.threadMessages = parentMessage.threadMessages.filter(m => m.id !== messageId);
          }
        } else {
          // Delete main message
          state.messages[channelId] = state.messages[channelId].filter(m => m.id !== messageId);
        }
      }
    },
    addReaction: (state, action: PayloadAction<{ channelId: string; messageId: string; emoji: string; userId: string; parentMessageId?: string }>) => {
      const { channelId, messageId, emoji, userId, parentMessageId } = action.payload;
      
      if (state.messages[channelId]) {
        let message: Message | undefined;
        
        if (parentMessageId) {
          const parentMessage = state.messages[channelId].find(m => m.id === parentMessageId);
          message = parentMessage?.threadMessages?.find(m => m.id === messageId);
        } else {
          message = state.messages[channelId].find(m => m.id === messageId);
        }
        
        if (message) {
          const existingReaction = message.reactions.find(r => r.emoji === emoji);
          
          if (existingReaction) {
            if (!existingReaction.users.includes(userId)) {
              existingReaction.users.push(userId);
              existingReaction.count++;
            }
          } else {
            message.reactions.push({
              emoji,
              users: [userId],
              count: 1,
            });
          }
        }
      }
    },
    removeReaction: (state, action: PayloadAction<{ channelId: string; messageId: string; emoji: string; userId: string; parentMessageId?: string }>) => {
      const { channelId, messageId, emoji, userId, parentMessageId } = action.payload;
      
      if (state.messages[channelId]) {
        let message: Message | undefined;
        
        if (parentMessageId) {
          const parentMessage = state.messages[channelId].find(m => m.id === parentMessageId);
          message = parentMessage?.threadMessages?.find(m => m.id === messageId);
        } else {
          message = state.messages[channelId].find(m => m.id === messageId);
        }
        
        if (message) {
          const reaction = message.reactions.find(r => r.emoji === emoji);
          
          if (reaction) {
            reaction.users = reaction.users.filter(id => id !== userId);
            reaction.count--;
            
            if (reaction.count === 0) {
              message.reactions = message.reactions.filter(r => r.emoji !== emoji);
            }
          }
        }
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setMessages,
  addMessage,
  updateMessage,
  deleteMessage,
  addReaction,
  removeReaction,
  setLoading,
  setError,
} = messagesSlice.actions;

export default messagesSlice.reducer;
