import { useState, useEffect, useRef } from 'react';

export function useWebSocket(url) {
  const [messages, setMessages] = useState([]);
  const ws = useRef(null);

  useEffect(() => {
    ws.current = new WebSocket(url);

    ws.current.onopen = () => {
      console.log("Connected to WebSocket Server:", url);
    };

    ws.current.onmessage = (event) => {
      const newMsg = {
        id: crypto.randomUUID(),
        text: event.data,
        sender: 'other', // Default to other since echo back isn't identifiable without complex payload
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, newMsg]);
    };

    ws.current.onerror = (error) => {
      console.error("WebSocket Error:", error);
    };

    return () => {
      if (ws.current) ws.current.close();
    };
  }, [url]);

  const sendMessage = (text) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN && text.trim()) {
      ws.current.send(text);
      
      // Optimistically add it to our UI as 'me'
      const newMsg = {
        id: crypto.randomUUID(),
        text: text,
        sender: 'me',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, newMsg]);
    }
  };

  return { messages, sendMessage };
}
