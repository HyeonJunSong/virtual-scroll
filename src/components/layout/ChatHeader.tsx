import React from 'react';
import './Layout.css';

interface ChatHeaderProps {
  title: string;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ title }) => {
  return <div className="chat-header">{title}</div>;
};

export default ChatHeader;
