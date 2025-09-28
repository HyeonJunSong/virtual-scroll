import React, { useRef } from 'react';
import { List, AutoSizer, CellMeasurer, CellMeasurerCache } from 'react-virtualized';
import MessageMockList from '../../mocks/data';
import MessageBubble from '../../components/MessageBubble';
import ChatContainer from '../../components/layout/ChatContainer';
import ChatHeader from '../../components/layout/ChatHeader';
import './style.css';
import 'react-virtualized/styles.css'; // 라이브러리 기본 스타일을 꼭 추가해야 합니다.

const ReactVirtualizedPage: React.FC = () => {
  // 각 셀의 높이를 캐싱하기 위한 Cache 객체
  const cache = useRef(
    new CellMeasurerCache({
      fixedWidth: true,
      defaultHeight: 100, // 렌더링 전의 기본 높이
    }),
  );

  // 각 행을 렌더링하는 함수
  const rowRenderer = ({ key, index, style, parent }: any) => {
    const message = MessageMockList[index];

    return (
      <CellMeasurer
        key={key}
        cache={cache.current}
        parent={parent}
        columnIndex={0}
        rowIndex={index}
      >
        <div style={style}>
          <MessageBubble text={message.text} sender={message.sender} />
        </div>
      </CellMeasurer>
    );
  };

  return (
    <ChatContainer>
      <ChatHeader title="React-Virtualized Page" />
      <div className="message-list-rv">
        <AutoSizer>
          {({ width, height }) => (
            <List
              width={width}
              height={height}
              rowCount={MessageMockList.length}
              rowHeight={cache.current.rowHeight} // Cache 객체로부터 높이를 동적으로 가져옴
              rowRenderer={rowRenderer}
              deferredMeasurementCache={cache.current}
              overscanRowCount={3}
            />
          )}
        </AutoSizer>
      </div>
    </ChatContainer>
  );
};

export default ReactVirtualizedPage;
