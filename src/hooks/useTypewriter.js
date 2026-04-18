import { useEffect, useState } from 'react';

export function useTypewriter(text, speed = 65) {
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let index = 0;
    setTypedText('');

    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(timer);
      }
    }, speed);

    return () => window.clearInterval(timer);
  }, [text, speed]);

  return typedText;
}