import React, { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import MessageMockList from '../../mocks/data';
import MessageBubble from '../../components/MessageBubble';
import ChatContainer from '../../components/layout/ChatContainer';
import ChatHeader from '../../components/layout/ChatHeader';
import './style.css';

const TanstackVirtualPage: React.FC = () => {
  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: MessageMockList.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 150, // 초기 추정 높이
  });

  return (
    <ChatContainer>
      <ChatHeader title="@tanstack/react-virtual Page" />
      <div ref={parentRef} className="message-list-tanstack">
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: '100%',
            position: 'relative',
          }}
        >
          {rowVirtualizer.getVirtualItems().map(virtualItem => {
            const message = MessageMockList[virtualItem.index];
            return (
              <div
                key={virtualItem.key}
                ref={rowVirtualizer.measureElement}
                data-index={virtualItem.index}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  transform: `translateY(${virtualItem.start}px)`,
                }}
              >
                <MessageBubble text={message.text} sender={message.sender} />
              </div>
            );
          })}
        </div>
      </div>
    </ChatContainer>
  );
};

export default TanstackVirtualPage;
