import type { RealtimeConfig } from '../types';
import type { RealtimeService } from './realtimeService';
import { MockRealtimeService } from './realtimeService';
import { SocketIORealtimeService } from './socketIOService';
import { FirebaseRealtimeService } from './firebaseService';
import { WebSocketRealtimeService } from './websocketService';

export const createRealtimeService = (config: RealtimeConfig): RealtimeService => {
  switch (config.backend) {
    case 'socketio':
      if (!config.socketioUrl) {
        throw new Error('Socket.IO URL is required');
      }
      return new SocketIORealtimeService(config.socketioUrl);

    case 'firebase':
      if (!config.firebaseConfig) {
        throw new Error('Firebase config is required');
      }
      return new FirebaseRealtimeService(config.firebaseConfig);

    case 'websocket':
      if (!config.websocketUrl) {
        throw new Error('WebSocket URL is required');
      }
      return new WebSocketRealtimeService(config.websocketUrl);

    case 'mock':
    default:
      return new MockRealtimeService();
  }
};

// Get config from environment variables
export const getRealtimeConfig = (): RealtimeConfig => {
  const backend = (import.meta.env.VITE_REALTIME_BACKEND || 'mock') as RealtimeConfig['backend'];

  const config: RealtimeConfig = {
    backend,
  };

  if (backend === 'socketio') {
    config.socketioUrl = import.meta.env.VITE_SOCKETIO_URL;
  } else if (backend === 'firebase') {
    config.firebaseConfig = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
      appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
    };
  } else if (backend === 'websocket') {
    config.websocketUrl = import.meta.env.VITE_WEBSOCKET_URL;
  }

  return config;
};
