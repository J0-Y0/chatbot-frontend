import UserInputSection from './components/chatbot/UserInputSection';
import ChatConversationSection from './components/chatbot/ChatConversationSection';
import Hero from './components/chatbot/Hero';
import { useState } from 'react';
import type { Chat } from './api-services/chat_service';
import chat_service from './api-services/chat_service';

const App = () => {
  const demo_chats = [
    {
      user_prompt: 'what is the capital city of addis ababa',
      ai_response:
        "Addis Ababa is actually a city, not a country, so it doesn't have a capital city. Addis Ababa is the capital city of Ethiopia.",
      session_id: 5,
    },
    {
      user_prompt: 'what is the capital city of Kenya',
      ai_response: 'The capital city of Kenya is Nairobi.',
      session_id: 4,
    },
    {
      user_prompt: 'what is the capital city of ethiopia',
      ai_response: 'The capital city of Ethiopia is Addis Ababa.',
      session_id: 3,
    },
    {
      user_prompt: '999999999999999',
      ai_response:
        "Thank you for your message. I'm here to help with any questions you might have.",
      session_id: 1,
    },
    {
      user_prompt: '888888888888888888888',
      ai_response:
        "Thank you for your message. I'm here to help with any questions you might have.",
      session_id: 1,
    },
    {
      user_prompt: 'what is your name===',
      ai_response:
        "Thank you for your message. I'm here to help with any questions you might have.",
      session_id: 2,
    },
    {
      user_prompt: 'string===',
      ai_response:
        "Thank you for your message. I'm here to help with any questions you might have.",
      session_id: 1,
    },
  ];
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-scree bg-amber-500/4 min-h-screen">
      <div className="sm:max-w-[60%] pt-4 w-full">
        {chats.length > 0 ? (
          <ChatConversationSection chats={chats} loading={loading} />
        ) : (
          <Hero />
        )}
        <UserInputSection
          onSend={(data) => {
            setLoading(true);
            const temp = { ...data, ai_response: 'loading' };
            setChats((prev) => [...prev, temp]);
            chat_service.setChat(data).then((res) => {
              setLoading(false);
              setChats((prev) => prev.filter((chat) => chat !== temp));
              setChats((prev) => [...prev, res.data]);
            });

            // setChats((prev) => [...prev, data]);
          }}
        />
      </div>
    </div>
  );
};

export default App;
