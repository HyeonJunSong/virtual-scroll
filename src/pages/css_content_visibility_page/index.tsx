import React from 'react';
import MessageMockList from '../../mocks/data';
import MessageBubble from '../../components/MessageBubble';
import ChatContainer from '../../components/layout/ChatContainer';
import ChatHeader from '../../components/layout/ChatHeader';
import MessageList from '../../components/layout/MessageList';
import './style.css';

const CssContentVisibilityPage: React.FC = () => {
  return (
    <ChatContainer>
      <ChatHeader title="CSS Content-Visibility Page (Simple)" />
      <MessageList>
        {MessageMockList.map(message => (
          <div key={message.id} className="virtual-item">
            <MessageBubble
              text={message.text}
              sender={message.sender}
            />
          </div>
        ))}
      </MessageList>
    </ChatContainer>
  );
};

export default CssContentVisibilityPage;
