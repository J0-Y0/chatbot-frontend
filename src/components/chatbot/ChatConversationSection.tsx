import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from '@/components/ai/conversation';
import { Message, MessageContent } from '../ai/message';
import type { Chat } from '@/api-services/chat_service';
import { Response } from '../ai/response';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { CircleUser } from 'lucide-react';

const ChatConversationSection = ({
  chats,
}: {
  chats: Chat[];
  loading: boolean;
}) => {
  return (
    <div>
      <Conversation className="relative w-full" style={{ height: '630px' }}>
        <ConversationContent>
          {chats?.map((chat) => (
            <div key={chat.id}>
              <Message from={'user'}>
                {' '}
                <CircleUser className="h-8 w-8 text-primary" />
                <MessageContent className="rounded-bl-none">
                  {chat?.user_prompt}
                </MessageContent>
              </Message>
              {chat?.ai_response === 'loading' ? (
                <div className="flex gap-2 items-start py-2 px-4">
                  <Avatar>
                    <AvatarImage src="https://imgs.search.brave.com/c5Gi4lxLEeyCA7hnLA7DRAYAATSw1iYuJ8mu28TJhz8/rs:fit:200:200:1:0/g:ce/aHR0cHM6Ly9wbGF5/LWxoLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9XNnBPdndpMFhD/czhuTmpaemNuWjkx/dFhuMjlDQlBVbEx1/NGg4SlExUkNQUE5N/S3lFVnhZQ1BFdWM0/ZkNhTHR3MEE" />
                    <AvatarFallback>BOA</AvatarFallback>
                  </Avatar>

                  {/* Loading wave animation */}
                  <div className="flex space-x-1 pt-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  </div>
                </div>
              ) : (
                <Message from={'assistant'} className="">
                  <MessageContent className="rounded-bl-none ">
                    <Response>{chat?.ai_response}</Response>
                  </MessageContent>
                  <Avatar>
                    <AvatarImage src="https://imgs.search.brave.com/c5Gi4lxLEeyCA7hnLA7DRAYAATSw1iYuJ8mu28TJhz8/rs:fit:200:200:1:0/g:ce/aHR0cHM6Ly9wbGF5/LWxoLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9XNnBPdndpMFhD/czhuTmpaemNuWjkx/dFhuMjlDQlBVbEx1/NGg4SlExUkNQUE5N/S3lFVnhZQ1BFdWM0/ZkNhTHR3MEE" />
                    <AvatarFallback>BOA</AvatarFallback>
                  </Avatar>
                </Message>
              )}
            </div>
          ))}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
    </div>
  );
};

export default ChatConversationSection;
