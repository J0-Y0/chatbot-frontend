import { useEffect, useState } from "react";
import ChatService, { type Chat } from "./api-services/chat_service";

function App() {
  const [chats, setChats] = useState<Chat[]>([]);

  useEffect(() => {
    const { response, cancel } = ChatService.getAllChats();

    response
      .then((res) => {
        setChats(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    return () => cancel();
  }, []);

  return chats.map((chat) => (
    <div key={chat.chat_id}>
      <p>{chat.prompt}</p>
      <p>{chat.ai_response}</p>
    </div>
  ));
}

export default App;
