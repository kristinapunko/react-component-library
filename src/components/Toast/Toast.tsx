import { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import './Toast.css';

export interface ToastProps {
  message: string;
  type?: 'info' | 'success' | 'error' | 'warning';
  duration?: number;
  closable?: boolean;
}

export const Toast = ({
  message,
  type = 'info',
  duration = 3000,
  closable = true,
}: ToastProps) => {

  const [visible, setVisible] = useState(true);     
  const [closing, setClosing] = useState(false);   

  function onClose() {
    setClosing(true); 
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  function handleAnimationEnd() {
    if (closing) {
      setVisible(false);
    }
  }

  if (!visible) return null;

  return (
    <div
      className={`toast ${[type]} ${closing ? "closing" : "open"}`}
      onAnimationEnd={handleAnimationEnd}
    >
      <span className="message">{message}</span>
      {closable && <button className="close" onClick={onClose}>
        <FaTimes />
      </button>
    }
    </div>
  );
};
