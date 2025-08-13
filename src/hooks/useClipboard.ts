import { useState } from 'react';

function useClipboard() {
  const [copied, setCopied] = useState<boolean>(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (err) {
      setCopied(false);
      console.error('Failed to copy: ', err);
    }
  };

  return { copied, copy };
}

export default useClipboard;
