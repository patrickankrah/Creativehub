'use client';

import { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from '@/lib/hooks';

let socket: Socket | null = null;

export function getSocket(): Socket | null {
  return socket;
}

export function useSocket() {
  const { session } = useAuth();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!session?.user?.id) return;

    if (!socket) {
      socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || '', {
        auth: { userId: session.user.id },
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });
    }

    socketRef.current = socket;

    return () => {
      // Don't disconnect on unmount — keep alive across pages
    };
  }, [session?.user?.id]);

  const on = useCallback((event: string, handler: (...args: any[]) => void) => {
    socket?.on(event, handler);
    return () => { socket?.off(event, handler); };
  }, []);

  const emit = useCallback((event: string, data?: unknown) => {
    socket?.emit(event, data);
  }, []);

  return { socket: socketRef.current, on, emit, connected: socket?.connected ?? false };
}

export function useSocketEvent(event: string, handler: (...args: any[]) => void) {
  const { on } = useSocket();

  useEffect(() => {
    const cleanup = on(event, handler);
    return cleanup;
  }, [event, handler, on]);
}
