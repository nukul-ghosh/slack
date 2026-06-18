import type { Message, Channel } from '../types';

export interface RealtimeService {
  connect(userId: string): Promise<void>;
  disconnect(): Promise<void>;
  
  // Messages
  sendMessage(message: Message): Promise<void>;
  onMessageReceived(callback: (message: Message) => void): void;
  
  // Reactions
  sendReaction(messageId: string, emoji: string, userId: string): Promise<void>;
  onReactionReceived(callback: (data: { messageId: string; emoji: string; userId: string }) => void): void;
  
  // Typing indicators
  sendTyping(channelId: string, userId: string, isTyping: boolean): Promise<void>;
  onTypingChanged(callback: (data: { channelId: string; userId: string; isTyping: boolean }) => void): void;
  
  // User presence
  onUserPresenceChanged(callback: (data: { userId: string; isOnline: boolean }) => void): void;
  
  // Channels
  onChannelCreated(callback: (channel: Channel) => void): void;
  onChannelUpdated(callback: (channel: Channel) => void): void;
}

export class MockRealtimeService implements RealtimeService {
  private messageCallbacks: Array<(message: Message) => void> = [];
  private reactionCallbacks: Array<(data: { messageId: string; emoji: string; userId: string }) => void> = [];
  private typingCallbacks: Array<(data: { channelId: string; userId: string; isTyping: boolean }) => void> = [];
  private presenceCallbacks: Array<(data: { userId: string; isOnline: boolean }) => void> = [];
  private channelCreatedCallbacks: Array<(channel: Channel) => void> = [];
  private channelUpdatedCallbacks: Array<(channel: Channel) => void> = [];

  async connect(userId: string): Promise<void> {
    console.log('[Mock] Connected user:', userId);
  }

  async disconnect(): Promise<void> {
    console.log('[Mock] Disconnected');
  }

  async sendMessage(message: Message): Promise<void> {
    console.log('[Mock] Sending message:', message);
    // Simulate receiving the message after a short delay
    setTimeout(() => {
      this.messageCallbacks.forEach(cb => cb(message));
    }, 100);
  }

  onMessageReceived(callback: (message: Message) => void): void {
    this.messageCallbacks.push(callback);
  }

  async sendReaction(messageId: string, emoji: string, userId: string): Promise<void> {
    console.log('[Mock] Sending reaction:', { messageId, emoji, userId });
    setTimeout(() => {
      this.reactionCallbacks.forEach(cb => cb({ messageId, emoji, userId }));
    }, 100);
  }

  onReactionReceived(callback: (data: { messageId: string; emoji: string; userId: string }) => void): void {
    this.reactionCallbacks.push(callback);
  }

  async sendTyping(channelId: string, userId: string, isTyping: boolean): Promise<void> {
    this.typingCallbacks.forEach(cb => cb({ channelId, userId, isTyping }));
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
