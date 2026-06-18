import type { User } from '../types';

// Mock user database (in-memory for demo)
const users: User[] = [];

export const authService = {
  // Register/Login with username, email, and alias
  login: async (username: string, email: string, alias: string): Promise<User> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check if user exists
    let user = users.find(u => u.email === email);

    if (!user) {
      // Create new user
      user = {
        id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        username,
        email,
        alias,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=random`,
        status: 'online',
        createdAt: new Date(),
      };
      users.push(user);
    } else {
      // Update existing user info
      user.username = username;
      user.alias = alias;
      user.status = 'online';
    }

    // Store in localStorage
    localStorage.setItem('slackUser', JSON.stringify(user));
    return user;
  },

  // Logout
  logout: async (): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    localStorage.removeItem('slackUser');
  },

  // Get current user from localStorage
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('slackUser');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },

  // Update user status
  updateStatus: async (status: 'online' | 'away' | 'offline'): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const user = authService.getCurrentUser();
    if (user) {
      user.status = status;
      localStorage.setItem('slackUser', JSON.stringify(user));
    }
  },

  // Get all users (for demo purposes)
  getAllUsers: (): User[] => {
    return users;
  },
};
