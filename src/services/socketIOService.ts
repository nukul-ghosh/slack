import { io, Socket } from 'socket.io-client';
import type { Message, Channel } from '../types';
import type { RealtimeService } from './realtimeService';

export class SocketIORealtimeService implements RealtimeService {
  private socket: Socket | null = null;
  private url: string;

  constructor(url: string) {
    this.url = url;
  }

  async connect(userId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.socket = io(this.url, {
        auth: { userId },
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
      });

      this.socket.on('connect', () => {
        console.log('[Socket.IO] Connected');
        resolve();
      });

      this.socket.on('connect_error', (error) => {
        console.error('[Socket.IO] Connection error:', error);
        reject(error);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('[Socket.IO] Disconnected:', reason);
      });
    });
  }

  async disconnect(): Promise<void> {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  async sendMessage(message: Message): Promise<void> {
    if (!this.socket) throw new Error('Socket not connected');
    this.socket.emit('message:send', message);
  }

  onMessageReceived(callback: (message: Message) => void): void {
    if (!this.socket) return;
    this.socket.on('message:received', callback);
  }

  async sendReaction(messageId: string, emoji: string, userId: string): Promise<void> {
    if (!this.socket) throw new Error('Socket not connected');
    this.socket.emit('reaction:send', { messageId, emoji, userId });
  }

  onReactionReceived(callback: (data: { messageId: string; emoji: string; userId: string }) => void): void {
    if (!this.socket) return;
    this.socket.on('reaction:received', callback);
  }

  async sendTyping(channelId: string, userId: string, isTyping: boolean): Promise<void> {
    if (!this.socket) throw new Error('Socket not connected');
    this.socket.emit('typing:send', { channelId, userId, isTyping });
  }

  onTypingChanged(callback: (data: { channelId: string; userId: string; isTyping: boolean }) => void): void {
    if (!this.socket) return;
    this.socket.on('typing:changed', callback);
  }

  onUserPresenceChanged(callback: (data: { userId: string; isOnline: boolean }) => void): void {
    if (!this.socket) return;
    this.socket.on('presence:changed', callback);
  }

  onChannelCreated(callback: (channel: Channel) => void): void {
    if (!this.socket) return;
    this.socket.on('channel:created', callback);
  }

  onChannelUpdated(callback: (channel: Channel) => void): void {
    if (!this.socket) return;
    this.socket.on('channel:updated', callback);
  }
}
