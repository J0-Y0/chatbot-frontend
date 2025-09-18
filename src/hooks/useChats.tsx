import { apiClient } from '@/api-services/api_client';
import type { Chat } from '@/api-services/chat_service';
import chat_service from '@/api-services/chat_service';
import React, { useEffect, useState } from 'react';

const useChats = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const { response, cancel } = chat_service.getAllChats();
    setLoading(true);

    response
      .then((res) => {
        setChats(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
    return () => {
      cancel();
    };
  }, []);

  return { chats, loading, error, setChats };
};

export default useChats;
