import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';

let io: SocketIOServer | null = null;

// Map of userId -> Set<socketId>
const userSockets = new Map<string, Set<string>>();

export function initSocketServer(httpServer: HTTPServer) {
  io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    transports: ['websocket', 'polling'],
  });

  io.on('connection', (socket: Socket) => {
    const userId = socket.handshake.auth.userId as string;
    if (!userId) {
      socket.disconnect();
      return;
    }

    // Track user's sockets
    if (!userSockets.has(userId)) userSockets.set(userId, new Set());
    userSockets.get(userId)!.add(socket.id);

    console.log(`User ${userId} connected (socket: ${socket.id})`);

    // Join personal room
    socket.join(`user:${userId}`);

    // Broadcast online status
    socket.broadcast.emit('user:online', { userId });

    // ─── Messaging ───

    socket.on('message:send', async (data: { conversationId: string; content: string; recipientId: string }) => {
      const { conversationId, content, recipientId } = data;
      const message = {
        id: `msg_${Date.now()}`,
        conversationId,
        senderId: userId,
        content,
        createdAt: new Date().toISOString(),
      };

      // Send to recipient
      io?.to(`user:${recipientId}`).emit('message:received', message);
      // Confirm to sender
      socket.emit('message:sent', message);
    });

    socket.on('message:typing', (data: { conversationId: string; recipientId: string }) => {
      io?.to(`user:${data.recipientId}`).emit('message:typing', {
        conversationId: data.conversationId,
        userId,
      });
    });

    socket.on('message:stop-typing', (data: { conversationId: string; recipientId: string }) => {
      io?.to(`user:${data.recipientId}`).emit('message:stop-typing', {
        conversationId: data.conversationId,
        userId,
      });
    });

    // ─── Notifications ───

    socket.on('notification:read', (notificationId: string) => {
      // Mark as read in DB — handled by API route
    });

    // ─── Disconnect ───

    socket.on('disconnect', () => {
      const sockets = userSockets.get(userId);
      if (sockets) {
        sockets.delete(socket.id);
        if (sockets.size === 0) {
          userSockets.delete(userId);
          socket.broadcast.emit('user:offline', { userId });
        }
      }
      console.log(`User ${userId} disconnected (socket: ${socket.id})`);
    });
  });

  return io;
}

export function getIO(): SocketIOServer {
  if (!io) throw new Error('Socket.io not initialized');
  return io;
}

export function sendToUser(userId: string, event: string, data: unknown) {
  io?.to(`user:${userId}`).emit(event, data);
}

export function sendNotification(userId: string, notification: { type: string; title: string; message: string; link?: string }) {
  sendToUser(userId, 'notification:new', {
    ...notification,
    id: `notif_${Date.now()}`,
    createdAt: new Date().toISOString(),
    read: false,
  });
}

export function isUserOnline(userId: string): boolean {
  return userSockets.has(userId) && userSockets.get(userId)!.size > 0;
}
