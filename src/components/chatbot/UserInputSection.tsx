import type { Chat } from '@/api-services/chat_service';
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
  onSend: (data: any) => void;
}

const UserInputSection = ({ onSend }: Props) => {
  const { register, handleSubmit, reset } = useForm();
  return (
    <div>
      <PromptInput
        onSubmit={handleSubmit((data) => {
          onSend({
            prompt: data.input,
            ai_response: data.input, // Normally this would come from the AI API, this is a placeholder
          });
          reset();
        })}
      >
        <PromptInputTextarea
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
