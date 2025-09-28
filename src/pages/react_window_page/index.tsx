import React, {
  useEffect,
  useRef,
  useLayoutEffect,
  useCallback,
  useMemo,
} from "react";
import { VariableSizeList } from "react-window";
import { AutoSizer } from "react-virtualized";
import MessageMockList from "../../mocks/data";
import MessageBubble from "../../components/MessageBubble";
import ChatContainer from "../../components/layout/ChatContainer";
import ChatHeader from "../../components/layout/ChatHeader";
import { estimateHeight } from "../../utils/height";
import "./style.css";

const PADDING_BOTTOM = 12;

const Row = ({
  index,
  style,
  data,
}: {
  index: number;
  style: React.CSSProperties;
  data: {
    messages: typeof MessageMockList;
    setSize: (index: number, size: number) => void;
  };
}) => {
  const rowRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (rowRef.current) {
      data.setSize(index, rowRef.current.clientHeight);
    }
  }, [data, index]);

  const message = data.messages[index];
  return (
    <div style={style}>
      <div ref={rowRef} style={{ paddingBottom: `${PADDING_BOTTOM}px` }}>
        <MessageBubble text={message.text} sender={message.sender} />
      </div>
    </div>
  );
};

const ReactWindowPage: React.FC = () => {
  const listRef = useRef<VariableSizeList>(null);
  const sizeCache = useRef<{ [key: number]: number }>({});

  const setSize = useCallback((index: number, size: number) => {
    if (sizeCache.current[index] !== size) {
      sizeCache.current = { ...sizeCache.current, [index]: size };
      if (listRef.current) {
        listRef.current.resetAfterIndex(index);
      }
    }
  }, []);

  const itemData = useMemo(
    () => ({
      messages: MessageMockList,
      setSize,
    }),
    [setSize]
  );

  const getItemSize = (index: number) => {
    return (
      sizeCache.current[index] ||
      estimateHeight(itemData.messages[index].text) + PADDING_BOTTOM
    );
  };

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollToItem(MessageMockList.length - 1, "end");
    }
  }, []);

  return (
    <ChatContainer>
      <ChatHeader title="React-Window Page" />
      <div className="message-list-virtualized">
        <AutoSizer>
          {({ height, width }) => (
            <VariableSizeList
              ref={listRef}
              itemCount={MessageMockList.length}
              itemSize={getItemSize}
              itemData={itemData}
              height={height}
              width={width}
            >
              {Row}
            </VariableSizeList>
          )}
        </AutoSizer>
      </div>
    </ChatContainer>
  );
};

export default ReactWindowPage;