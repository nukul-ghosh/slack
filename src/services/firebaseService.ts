import { initializeApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import {
  getDatabase,
  ref,
  push,
  onValue,
  set,
  Database,
  onDisconnect,
} from 'firebase/database';
import type { Message, Channel, FirebaseConfig } from '../types';
import type { RealtimeService } from './realtimeService';

export class FirebaseRealtimeService implements RealtimeService {
  private app: FirebaseApp;
  private db: Database;
  private userId: string | null = null;

  constructor(config: FirebaseConfig) {
    this.app = initializeApp(config);
    this.db = getDatabase(this.app);
  }

  async connect(userId: string): Promise<void> {
    this.userId = userId;
    
    // Set user as online
    const userStatusRef = ref(this.db, `status/${userId}`);
    await set(userStatusRef, {
      state: 'online',
      lastChanged: Date.now(),
    });

    // Set up disconnect handler
    onDisconnect(userStatusRef).set({
      state: 'offline',
      lastChanged: Date.now(),
    });

    console.log('[Firebase] Connected user:', userId);
  }

  async disconnect(): Promise<void> {
    if (this.userId) {
      const userStatusRef = ref(this.db, `status/${this.userId}`);
      await set(userStatusRef, {
        state: 'offline',
        lastChanged: Date.now(),
      });
    }
    console.log('[Firebase] Disconnected');
  }

  async sendMessage(message: Message): Promise<void> {
    const messagesRef = ref(this.db, `messages/${message.channelId}`);
    await push(messagesRef, {
      ...message,
      timestamp: Date.now(),
    });
  }

  onMessageReceived(callback: (message: Message) => void): void {
    const messagesRef = ref(this.db, 'messages');
    onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        Object.values(data).forEach((channelMessages: any) => {
          Object.values(channelMessages).forEach((msg: any) => {
            callback(msg as Message);
          });
        });
      }
    });
  }

  async sendReaction(messageId: string, emoji: string, userId: string): Promise<void> {
    const reactionRef = ref(this.db, `reactions/${messageId}`);
    await push(reactionRef, {
      emoji,
      userId,
      timestamp: Date.now(),
    });
  }

  onReactionReceived(callback: (data: { messageId: string; emoji: string; userId: string }) => void): void {
    const reactionsRef = ref(this.db, 'reactions');
    onValue(reactionsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        Object.entries(data).forEach(([messageId, reactions]: [string, any]) => {
          Object.values(reactions).forEach((reaction: any) => {
            callback({
              messageId,
              emoji: reaction.emoji,
              userId: reaction.userId,
            });
          });
        });
      }
    });
  }

  async sendTyping(channelId: string, userId: string, isTyping: boolean): Promise<void> {
    const typingRef = ref(this.db, `typing/${channelId}/${userId}`);
    await set(typingRef, {
      isTyping,
      timestamp: Date.now(),
    });
  }

  onTypingChanged(callback: (data: { channelId: string; userId: string; isTyping: boolean }) => void): void {
    const typingRef = ref(this.db, 'typing');
    onValue(typingRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        Object.entries(data).forEach(([channelId, users]: [string, any]) => {
          Object.entries(users).forEach(([userId, info]: [string, any]) => {
            callback({
              channelId,
              userId,
              isTyping: info.isTyping,
            });
          });
        });
      }
    });
  }

  onUserPresenceChanged(callback: (data: { userId: string; isOnline: boolean }) => void): void {
    const statusRef = ref(this.db, 'status');
    onValue(statusRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        Object.entries(data).forEach(([userId, status]: [string, any]) => {
          callback({
            userId,
            isOnline: status.state === 'online',
          });
        });
      }
    });
  }

  onChannelCreated(callback: (channel: Channel) => void): void {
    const channelsRef = ref(this.db, 'channels');
    onValue(channelsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        Object.values(data).forEach((channel: any) => {
          callback(channel as Channel);
        });
      }
    });
  }

  onChannelUpdated(callback: (channel: Channel) => void): void {
    this.onChannelCreated(callback); // Firebase doesn't distinguish between created and updated
  }
}
