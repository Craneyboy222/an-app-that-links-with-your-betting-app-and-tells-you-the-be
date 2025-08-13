import { useState } from 'react';

interface Notification {
  title: string;
  options?: NotificationOptions;
}

function useNotification() {
  const [permission, setPermission] = useState(Notification.permission);

  const requestPermission = async () => {
    const result = await Notification.requestPermission();
    setPermission(result);
  };

  const notify = ({ title, options }: Notification) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { permission, requestPermission, notify };
}

export default useNotification;
