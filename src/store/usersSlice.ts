import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { UsersState, User } from '../types';

const initialState: UsersState = {
  users: {},
  onlineUsers: [],
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      action.payload.forEach(user => {
        state.users[user.id] = user;
      });
    },
    addUser: (state, action: PayloadAction<User>) => {
      state.users[action.payload.id] = action.payload;
    },
    updateUser: (state, action: PayloadAction<User>) => {
      if (state.users[action.payload.id]) {
        state.users[action.payload.id] = action.payload;
      }
    },
    setUserOnlineStatus: (state, action: PayloadAction<{ userId: string; isOnline: boolean }>) => {
      const { userId, isOnline } = action.payload;
      
      if (isOnline) {
        if (!state.onlineUsers.includes(userId)) {
          state.onlineUsers.push(userId);
        }
        if (state.users[userId]) {
          state.users[userId].status = 'online';
        }
      } else {
        state.onlineUsers = state.onlineUsers.filter(id => id !== userId);
        if (state.users[userId]) {
          state.users[userId].status = 'offline';
        }
      }
    },
    setOnlineUsers: (state, action: PayloadAction<string[]>) => {
      state.onlineUsers = action.payload;
    },
  },
});

export const {
  setUsers,
  addUser,
  updateUser,
  setUserOnlineStatus,
  setOnlineUsers,
} = usersSlice.actions;

export default usersSlice.reducer;
