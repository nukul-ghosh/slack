import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ChannelsState, Channel } from '../types';

const initialState: ChannelsState = {
  channels: [],
  activeChannelId: null,
  loading: false,
  error: null,
};

const channelsSlice = createSlice({
  name: 'channels',
  initialState,
  reducers: {
    setChannels: (state, action: PayloadAction<Channel[]>) => {
      state.channels = action.payload;
      state.loading = false;
      state.error = null;
    },
    addChannel: (state, action: PayloadAction<Channel>) => {
      state.channels.push(action.payload);
    },
    updateChannel: (state, action: PayloadAction<Channel>) => {
      const index = state.channels.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.channels[index] = action.payload;
      }
    },
    deleteChannel: (state, action: PayloadAction<string>) => {
      state.channels = state.channels.filter(c => c.id !== action.payload);
      if (state.activeChannelId === action.payload) {
        state.activeChannelId = null;
      }
    },
    setActiveChannel: (state, action: PayloadAction<string | null>) => {
      state.activeChannelId = action.payload;
    },
    addMemberToChannel: (state, action: PayloadAction<{ channelId: string; userId: string }>) => {
      const channel = state.channels.find(c => c.id === action.payload.channelId);
      if (channel && !channel.members.includes(action.payload.userId)) {
        channel.members.push(action.payload.userId);
      }
    },
    removeMemberFromChannel: (state, action: PayloadAction<{ channelId: string; userId: string }>) => {
      const channel = state.channels.find(c => c.id === action.payload.channelId);
      if (channel) {
        channel.members = channel.members.filter(id => id !== action.payload.userId);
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
  setChannels,
  addChannel,
  updateChannel,
  deleteChannel,
  setActiveChannel,
  addMemberToChannel,
  removeMemberFromChannel,
  setLoading,
  setError,
} = channelsSlice.actions;

export default channelsSlice.reducer;
