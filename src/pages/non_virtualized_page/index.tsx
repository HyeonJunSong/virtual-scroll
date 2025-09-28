import React from 'react';
import MessageMockList from '../../mocks/data';
import MessageBubble from '../../components/MessageBubble';
import ChatContainer from '../../components/layout/ChatContainer';
import ChatHeader from '../../components/layout/ChatHeader';
import MessageList from '../../components/layout/MessageList';

const NonVirtualizedPage: React.FC = () => {
  return (
    <ChatContainer>
      <ChatHeader title="Non-Virtualized Chat (1000 Messages)" />
      <MessageList>
        {MessageMockList.map(message => (
          <MessageBubble
            key={message.id}
            text={message.text}
            sender={message.sender}
          />
        ))}
      </MessageList>
    </ChatContainer>
  );
};

export default NonVirtualizedPage;