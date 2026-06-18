# Slack Clone - Real-time Chat Application

A full-featured Slack clone built with React.js, TypeScript, Redux, and Tailwind CSS. This application supports real-time messaging, channels, threads, reactions, file sharing, and multiple backend options (Socket.io, Firebase, WebSocket, or Mock).

![Slack Clone](https://img.shields.io/badge/React-19.2-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue) ![Redux](https://img.shields.io/badge/Redux-Toolkit-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-cyan)

## ✨ Features

### Core Features
- 🔐 **Mock Authentication** - Username, email, and alias-based login
- 💬 **Real-time Messaging** - Send and receive messages instantly
- 📁 **Channels** - Create and join channels for organized conversations
- 🧵 **Thread Replies** - Reply to messages in dedicated threads
- 😊 **Emoji Reactions** - React to messages with emojis
- 📎 **File Sharing** - Upload and share files with size validation
- ✏️ **Message Editing** - Edit your own messages
- 🗑️ **Message Deletion** - Delete your own messages
- 👤 **User Profiles** - Display name (alias), username, and email
- 🟢 **User Presence** - See who's online (infrastructure ready)

### Technical Features
- 🔄 **Multiple Real-time Backends** - Switch between Socket.io, Firebase, WebSocket, or Mock via environment variables
- 🎨 **Slack-like UI** - Beautiful, responsive design matching Slack's aesthetic
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🧪 **Testing Setup** - Vitest and React Testing Library configured
- 🔒 **Protected Routes** - Authentication-based routing
- 💾 **Redux State Management** - Centralized state with Redux Toolkit
- 🎯 **TypeScript** - Full type safety across the application

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (if not already cloned)

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

The `.env` file is already configured with mock backend. To use a different backend, edit `.env`:

```env
# Choose one: 'socketio', 'firebase', 'websocket', or 'mock'
VITE_REALTIME_BACKEND=mock

# Socket.io Configuration (if using socketio)
VITE_SOCKETIO_URL=http://localhost:3001

# Firebase Configuration (if using firebase)
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# WebSocket Configuration (if using websocket)
VITE_WEBSOCKET_URL=ws://localhost:3001
```

4. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🎮 Usage

### First Time Setup

1. Navigate to the login page
2. Enter your:
   - **Username** - Your unique username
   - **Email** - Your email address
   - **Alias** - Your display name (what others will see)
3. Click "Sign In" to create your account and log in

### Using the Application

#### Creating Channels
1. Click the "+" button in the sidebar
2. Enter channel name, description (optional)
3. Choose if the channel should be private
4. Click "Create Channel"

#### Sending Messages
1. Select a channel from the sidebar
2. Type your message in the composer at the bottom
3. Press Enter to send (Shift+Enter for new line)

#### Attaching Files
1. Click the 📎 icon in the message composer
2. Select one or more files
3. Send the message

#### Reacting to Messages
1. Hover over a message
2. Click the 😀 button
3. Select an emoji from the picker

#### Replying in Threads
1. Hover over a message
2. Click the 💬 button
3. A thread panel will open on the right
4. Type and send your reply

#### Editing Messages
1. Hover over your own message
2. Click the ✏️ button
3. Edit the content
4. Click "Save"

#### Deleting Messages
1. Hover over your own message
2. Click the 🗑️ button
3. Confirm deletion

## 🔧 Configuration

### Real-time Backend Options

The application supports four different real-time backend options. Configure via `VITE_REALTIME_BACKEND` in `.env`:

#### 1. Mock Mode (Default)
- No external dependencies
- Perfect for development and testing
- Messages are only visible to the current user

```env
VITE_REALTIME_BACKEND=mock
```

#### 2. Socket.io
- Requires a Socket.io server
- Best for real production use
- Full bidirectional communication

```env
VITE_REALTIME_BACKEND=socketio
VITE_SOCKETIO_URL=http://localhost:3001
```

**Socket.io Server Events:**
- `message:send` / `message:received`
- `reaction:send` / `reaction:received`
- `typing:send` / `typing:changed`
- `presence:changed`
- `channel:created` / `channel:updated`

#### 3. Firebase Realtime Database
- Uses Firebase for real-time sync
- Automatic persistence
- Built-in authentication support

```env
VITE_REALTIME_BACKEND=firebase
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

#### 4. WebSocket
- Custom WebSocket implementation
- Lightweight protocol
- Full control over message format

```env
VITE_REALTIME_BACKEND=websocket
VITE_WEBSOCKET_URL=ws://localhost:3001
```

**WebSocket Message Format:**
```json
{
  "type": "message" | "reaction" | "typing" | "presence" | "channel_created" | "channel_updated",
  "data": { ...payload }
}
```

## 🏗️ Project Structure

```
slack/
├── src/
│   ├── components/
│   │   ├── auth/              # Authentication components
│   │   │   ├── Login.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── channels/          # Channel-related components
│   │   │   ├── ChannelHeader.tsx
│   │   │   ├── ChannelList.tsx
│   │   │   ├── ChannelView.tsx
│   │   │   └── CreateChannelModal.tsx
│   │   ├── common/            # Reusable components
│   │   │   ├── EmojiPicker.tsx
│   │   │   └── FilePreview.tsx
│   │   ├── layout/            # Layout components
│   │   │   ├── MainLayout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Workspace.tsx
│   │   └── messages/          # Message components
│   │       ├── MessageComposer.tsx
│   │       ├── MessageItem.tsx
│   │       ├── MessageList.tsx
│   │       └── ThreadView.tsx
│   ├── hooks/                 # Custom React hooks
│   │   ├── redux.ts
│   │   └── useAuth.ts
│   ├── services/              # Service layer
│   │   ├── authService.ts
│   │   ├── firebaseService.ts
│   │   ├── realtimeFactory.ts
│   │   ├── realtimeService.ts
│   │   ├── socketIOService.ts
│   │   └── websocketService.ts
│   ├── store/                 # Redux store
│   │   ├── authSlice.ts
│   │   ├── channelsSlice.ts
│   │   ├── messagesSlice.ts
│   │   ├── usersSlice.ts
│   │   └── index.ts
│   ├── test/                  # Test configuration
│   │   └── setup.ts
│   ├── types/                 # TypeScript types
│   │   └── index.ts
│   ├── App.tsx                # Main App component
│   ├── main.tsx               # Entry point
│   └── index.css              # Global styles
├── public/                    # Static assets
├── .env                       # Environment variables (local)
├── .env.example               # Environment variables template
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
├── vitest.config.ts           # Vitest configuration
└── package.json               # Dependencies and scripts
```

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Run Tests with UI
```bash
npm run test:ui
```

### Generate Coverage Report
```bash
npm run test:coverage
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Generate coverage report

## 🎨 Customization

### Tailwind Theme

The Slack color scheme is defined in `tailwind.config.js`:

```javascript
colors: {
  slack: {
    dark: '#1a1d21',
    darker: '#0d0e0f',
    sidebar: '#3f0e40',
    sidebarHover: '#350d36',
    purple: '#4a154b',
    green: '#2bac76',
    text: '#1d1c1d',
    textLight: '#616061',
    border: '#e0e0e0',
    hover: '#f8f8f8',
    active: '#1164a3',
  }
}
```

Modify these colors to match your brand.

## 📦 Building for Production

1. **Build the application**
```bash
npm run build
```

2. **Preview the build**
```bash
npm run preview
```

3. **Deploy**

The `dist` folder contains your production-ready application. Deploy to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

## 🔌 Backend Server Examples

### Socket.io Server Example

Create a simple Socket.io server (Node.js):

```javascript
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: { origin: '*' }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.handshake.auth.userId);

  socket.on('message:send', (message) => {
    io.emit('message:received', message);
  });

  socket.on('reaction:send', (data) => {
    io.emit('reaction:received', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

server.listen(3001, () => {
  console.log('Socket.io server running on port 3001');
});
```

### WebSocket Server Example

```javascript
const WebSocket = require('ws');
const server = new WebSocket.Server({ port: 3001 });

server.on('connection', (ws) => {
  ws.on('message', (data) => {
    const message = JSON.parse(data);
    // Broadcast to all clients
    server.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  });
});

console.log('WebSocket server running on port 3001');
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by [Slack](https://slack.com)
- Built with [React](https://reactjs.org/)
- State management by [Redux Toolkit](https://redux-toolkit.js.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from Unicode Emoji

## 🚧 Roadmap

Future enhancements:
- [ ] Video/Voice calling
- [ ] Screen sharing
- [ ] Rich text editor
- [ ] Search functionality
- [ ] User mentions (@username)
- [ ] Channel mentions (#channel)
- [ ] Slash commands
- [ ] Bot integrations
- [ ] Dark mode
- [ ] Mobile app (React Native)

---

**Built with ❤️ using React, TypeScript, and Redux**
