export interface User {
  id: string;
  username: string;
  email: string;
  alias: string;
  avatar?: string;
  status: 'online' | 'away' | 'offline';
  createdAt: Date;
}

export interface Channel {
  id: string;
  name: string;
  description?: string;
  isPrivate: boolean;
  members: string[]; // User IDs
  createdBy: string;
  createdAt: Date;
}

export interface Message {
  id: string;
  channelId: string;
  userId: string;
  content: string;
  timestamp: Date;
  edited?: boolean;
  editedAt?: Date;
  reactions: Reaction[];
  threadMessages?: Message[];
  files?: FileAttachment[];
  parentMessageId?: string; // For threaded replies
}

export interface Reaction {
  emoji: string;
  users: string[]; // User IDs who reacted
  count: number;
}

export interface FileAttachment {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedBy: string;
  uploadedAt: Date;
}

export interface Workspace {
  id: string;
  name: string;
  channels: Channel[];
  members: User[];
}

export type RealtimeBackend = 'socketio' | 'firebase' | 'websocket' | 'mock';

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export interface RealtimeConfig {
  backend: RealtimeBackend;
  socketioUrl?: string;
  firebaseConfig?: FirebaseConfig;
  websocketUrl?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface ChannelsState {
  channels: Channel[];
  activeChannelId: string | null;
  loading: boolean;
  error: string | null;
}

export interface MessagesState {
  messages: { [channelId: string]: Message[] };
  loading: boolean;
  error: string | null;
}

export interface UsersState {
  users: { [userId: string]: User };
  onlineUsers: string[];
}
