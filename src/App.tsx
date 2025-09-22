import UserInputSection from './components/chatbot/UserInputSection';
import ChatConversationSection from './components/chatbot/ChatConversationSection';
import Hero from './components/chatbot/Hero';
import { useState } from 'react';
import type { Chat, ChatRequest } from './api-services/chat_service';
import chat_service from './api-services/chat_service';

const App = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(false);

  const handleUpdateChat = (data: ChatRequest) => {
    setLoading(true);
    const temp = { ...data, ai_response: 'loading' };
    setChats((prev) => [...prev, temp]);
    chat_service
      .setChat(data)
      .then((res) => {
        setLoading(false);
        setChats((prev) => prev.filter((chat) => chat !== temp));
        setChats((prev) => [...prev, res.data]);
      })
      .catch(() => {
        setLoading(false);

        setChats((prev) => prev.filter((chat) => chat !== temp));
        setChats((prev) => [
          ...prev,
          {
            ...temp,
            ai_response: ' Sorry dear, something went wrong.',
          },
        ]);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-scree bg-amber-500/4 min-h-screen">
      <div className="sm:max-w-[60%] pt-4 w-full">
        {chats.length > 0 ? (
          <ChatConversationSection chats={chats} loading={loading} />
        ) : (
          <Hero handleClick={handleUpdateChat} />
        )}
        <UserInputSection onSend={handleUpdateChat} />
      </div>
    </div>
  );
};

export default App;
