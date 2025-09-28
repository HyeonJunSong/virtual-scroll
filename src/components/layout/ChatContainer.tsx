import React from 'react';
import './Layout.css';

interface ChatContainerProps {
  children: React.ReactNode;
}

const ChatContainer: React.FC<ChatContainerProps> = ({ children }) => {
  return <div className="chat-container">{children}</div>;
};

export default ChatContainer;
