import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { Login } from './components/auth/Login';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { MainLayout } from './components/layout/MainLayout';
import { useAppDispatch, useAppSelector } from './hooks/redux';
import { loginSuccess } from './store/authSlice';
import { setChannels } from './store/channelsSlice';
import { setUsers } from './store/usersSlice';
import { authService } from './services/authService';
import type { Channel } from './types';
import './index.css';

// Demo channels for initial setup
const DEMO_CHANNELS: Channel[] = [
  {
    id: 'general',
    name: 'general',
    description: 'General discussion',
    isPrivate: false,
    members: [],
    createdBy: 'system',
    createdAt: new Date(),
  },
  {
    id: 'random',
    name: 'random',
    description: 'Random stuff',
    isPrivate: false,
    members: [],
    createdBy: 'system',
    createdAt: new Date(),
  },
];

const AppContent: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Check for existing user session
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      dispatch(loginSuccess(currentUser));
    }

    // Initialize demo channels
    const channelsWithUser = DEMO_CHANNELS.map(channel => ({
      ...channel,
      members: currentUser ? [currentUser.id] : [],
    }));
    dispatch(setChannels(channelsWithUser));

    // Initialize users
    const allUsers = authService.getAllUsers();
    if (currentUser && !allUsers.find(u => u.id === currentUser.id)) {
      allUsers.push(currentUser);
    }
    dispatch(setUsers(allUsers));
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
