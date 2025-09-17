import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from '@/components/ai/conversation';
import { Message, MessageContent } from '../ai/message';
import type { Chat } from '@/api-services/chat_service';
const ChatConversationSection = ({ chats }: { chats: Chat[] }) => {
  return (
    <div>
      <Conversation className="relative w-full" style={{ height: '630px' }}>
        <ConversationContent>
          {chats?.map((chat) => (
            <div key={chat.parent}>
              <Message from={'user'}>
                <MessageContent>{chat?.prompt}</MessageContent>
              </Message>
              <Message from={'assistant'}>
                <MessageContent>{chat?.ai_response}</MessageContent>
              </Message>
            </div>
          ))}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
    </div>
  );
};

export default ChatConversationSection;
