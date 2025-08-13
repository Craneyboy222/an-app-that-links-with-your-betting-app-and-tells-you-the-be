import React from 'react';
import { notification } from 'antd';

function showNotification(type: 'success' | 'error', message: string, description: string) {
  notification[type]({
    message,
    description,
  });
}

export { showNotification };