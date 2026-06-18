import type { Message, Channel } from '../types';
import type { RealtimeService } from './realtimeService';

export class WebSocketRealtimeService implements RealtimeService {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  
  private messageCallbacks: Array<(message: Message) => void> = [];
  private reactionCallbacks: Array<(data: { messageId: string; emoji: string; userId: string }) => void> = [];
  private typingCallbacks: Array<(data: { channelId: string; userId: string; isTyping: boolean }) => void> = [];
  private presenceCallbacks: Array<(data: { userId: string; isOnline: boolean }) => void> = [];
  private channelCreatedCallbacks: Array<(channel: Channel) => void> = [];
  private channelUpdatedCallbacks: Array<(channel: Channel) => void> = [];

  constructor(url: string) {
    this.url = url;
  }

  async connect(userId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => {
          console.log('[WebSocket] Connected');
          this.reconnectAttempts = 0;
          
          // Send authentication
          this.send({ type: 'auth', userId });
          resolve();
        };

        this.ws.onmessage = (event) => {
          this.handleMessage(event.data);
        };

        this.ws.onerror = (error) => {
          console.error('[WebSocket] Error:', error);
          reject(error);
        };

        this.ws.onclose = () => {
          console.log('[WebSocket] Connection closed');
          this.attemptReconnect(userId);
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  private attemptReconnect(userId: string): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`[WebSocket] Reconnecting (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
      setTimeout(() => {
        this.connect(userId).catch(console.error);
      }, this.reconnectDelay * this.reconnectAttempts);
    }
  }

  private send(data: any): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }

  private handleMessage(data: string): void {
    try {
      const message = JSON.parse(data);

      switch (message.type) {
        case 'message':
          this.messageCallbacks.forEach(cb => cb(message.data));
          break;
        case 'reaction':
          this.reactionCallbacks.forEach(cb => cb(message.data));
          break;
        case 'typing':
          this.typingCallbacks.forEach(cb => cb(message.data));
          break;
        case 'presence':
          this.presenceCallbacks.forEach(cb => cb(message.data));
          break;
        case 'channel_created':
          this.channelCreatedCallbacks.forEach(cb => cb(message.data));
          break;
        case 'channel_updated':
          this.channelUpdatedCallbacks.forEach(cb => cb(message.data));
          break;
      }
    } catch (error) {
      console.error('[WebSocket] Failed to parse message:', error);
    }
  }

  async disconnect(): Promise<void> {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  async sendMessage(message: Message): Promise<void> {
    this.send({ type: 'message', data: message });
  }

  onMessageReceived(callback: (message: Message) => void): void {
    this.messageCallbacks.push(callback);
  }

  async sendReaction(messageId: string, emoji: string, userId: string): Promise<void> {
    this.send({ type: 'reaction', data: { messageId, emoji, userId } });
  }

  onReactionReceived(callback: (data: { messageId: string; emoji: string; userId: string }) => void): void {
    this.reactionCallbacks.push(callback);
  }

  async sendTyping(channelId: string, userId: string, isTyping: boolean): Promise<void> {
    this.send({ type: 'typing', data: { channelId, userId, isTyping } });
  }

  onTypingChanged(callback: (data: { channelId: string; userId: string; isTyping: boolean }) => void): void {
    this.typingCallbacks.push(callback);
  }

  onUserPresenceChanged(callback: (data: { userId: string; isOnline: boolean }) => void): void {
    this.presenceCallbacks.push(callback);
  }

  onChannelCreated(callback: (channel: Channel) => void): void {
    this.channelCreatedCallbacks.push(callback);
  }

  onChannelUpdated(callback: (channel: Channel) => void): void {
    this.channelUpdatedCallbacks.push(callback);
  }
}
