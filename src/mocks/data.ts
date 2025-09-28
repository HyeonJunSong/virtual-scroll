import { type Message } from "../models/message";
import { MockMessageLength, Texts } from "./constants";

const MessageMockList: Message[] = [];

for (let i = 0; i < MockMessageLength; i++) {
  MessageMockList.push({
    id: i,
    sender: i % 2 === 0 ? "me" : "other",
    text: `${i} ${Texts[i % Texts.length]}`,
  });
}

export default MessageMockList;
