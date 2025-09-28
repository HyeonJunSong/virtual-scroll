import React, { ReactNode } from 'react';
import './Layout.css';

interface MessageListProps {
  children: ReactNode;
}

const MessageList: React.FC<MessageListProps> = ({ children }) => {
  return <div className="message-list">{children}</div>;
};

export default MessageList;
