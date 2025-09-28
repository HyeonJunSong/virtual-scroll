import React from 'react';
import './MessageBubble.css';

interface MessageBubbleProps {
  text: string;
  sender: 'me' | 'other';
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ text, sender }) => {
  const bubbleClass = sender === 'me' ? 'message-bubble me' : 'message-bubble other';

  return (
    <div className="message-bubble-container">
      <div className={bubbleClass}>
        {text}
      </div>
    </div>
  );
};

export default MessageBubble;
