import { useState, useEffect, useRef } from 'react';

function useWebSocket(url: string) {
  const [message, setMessage] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    ws.current = new WebSocket(url);

    ws.current.onopen = () => setIsOpen(true);
    ws.current.onclose = () => setIsOpen(false);

    ws.current.onmessage = (event: MessageEvent) => {
      setMessage(event.data);
    };

    return () => {
      ws.current?.close();
    };
  }, [url]);

  const sendMessage = (msg: string) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(msg);
    }
  };

  return { message, isOpen, sendMessage };
}

export default useWebSocket;
