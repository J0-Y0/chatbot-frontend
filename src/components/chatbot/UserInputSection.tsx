import type { ChatRequest } from '@/api-services/chat_service';
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputSubmit,
  PromptInputButton,
} from '@/components/ai/prompt-input';
import { MicIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';

// import { Suggestions, Suggestion } from '@/components/ai/suggestion';

interface Props {
  onSend: ({ user_prompt }: ChatRequest) => void;
}

const UserInputSection = ({ onSend }: Props) => {
  const { register, handleSubmit, reset } = useForm();
  return (
    <div>
      <PromptInput
        onSubmit={handleSubmit((data) => {
          onSend({
            user_prompt: data.input,
          });
          reset();
        })}
      >
        <PromptInputTextarea
          autoFocus
          {...register('input')}
          placeholder="Type your message..."
        />
        <PromptInputToolbar>
          <PromptInputButton>
            <MicIcon size={16} />
            <span>Voice</span>
          </PromptInputButton>
          <PromptInputSubmit disabled={false} />
        </PromptInputToolbar>
      </PromptInput>
    </div>
  );
};

export default UserInputSection;
