import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './redux';
import { loginStart, loginSuccess, loginFailure, logout as logoutAction, updateUserStatus } from '../store/authSlice';
import { authService } from '../services/authService';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, loading, error } = useAppSelector((state) => state.auth);

  const login = useCallback(
    async (username: string, email: string, alias: string) => {
      try {
        dispatch(loginStart());
        const user = await authService.login(username, email, alias);
        dispatch(loginSuccess(user));
        return { success: true };
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Login failed';
        dispatch(loginFailure(message));
        return { success: false, error: message };
      }
    },
    [dispatch]
  );

  const logout = useCallback(async () => {
    await authService.logout();
    dispatch(logoutAction());
  }, [dispatch]);

  const updateStatus = useCallback(
    async (status: 'online' | 'away' | 'offline') => {
      await authService.updateStatus(status);
      dispatch(updateUserStatus(status));
    },
    [dispatch]
  );

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logout,
    updateStatus,
  };
};
