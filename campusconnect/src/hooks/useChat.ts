import { useEffect, useRef, useState, useCallback } from 'react';
import { Client } from '@stomp/stompjs';
import type { IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { useAuth } from '../context/AuthContext';

interface Message {
  id?: number;
  senderId: number;
  recipientId: number;
  content: string;
  timestamp: string;
  taskId?: number;
}

export const useChat = () => {
  const { token, userName } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [connected, setConnected] = useState(false);
  const stompClient = useRef<Client | null>(null);

  useEffect(() => {
    if (!token) return;

    const socket = new SockJS('/ws');
    const client = new Client({
      webSocketFactory: () => socket,
      connectHeaders: {
          Authorization: `Bearer ${token}`
      },
      debug: (str) => console.log(str),
      onConnect: () => {
        setConnected(true);
        // Subscribe to personal queue
        client.subscribe(`/user/${userName}/queue/messages`, (message: IMessage) => {
          const msg = JSON.parse(message.body);
          setMessages((prev) => [...prev, msg]);
        });
      },
      onDisconnect: () => {
        setConnected(false);
      },
    });

    client.activate();
    stompClient.current = client;

    return () => {
      client.deactivate();
    };
  }, [token, userName]);

  const sendMessage = useCallback((recipientId: number, content: string, taskId?: number) => {
    if (stompClient.current && connected) {
      stompClient.current.publish({
        destination: '/app/chat.send',
        body: JSON.stringify({
          senderId: 0, // Backend identifies sender via Auth object usually, but passing for now
          recipientId,
          content,
          taskId
        }),
      });
    }
  }, [connected]);

  return { messages, connected, sendMessage, setMessages };
};
