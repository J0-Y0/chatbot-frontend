import { suggestion } from '@/data/suggestion';
import { Suggestions, Suggestion } from '../ai/suggestion';
import { Sparkles } from 'lucide-react';
import type { ChatRequest } from '@/api-services/chat_service';
interface Props {
  handleClick: ({ user_prompt }: ChatRequest) => void;
}
const Hero = ({ handleClick }: Props) => {
  return (
    <section className="w-full py-16">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Hero heading */}
          <h1 className="text-4xl md:text-3xl font-bold text-gray-900 mb-4">
            Welcome to <span className="text-primary">Bank of Abyssinia</span>
            's AI Assistant
          </h1>

          {/* Subheading */}
          <p className="text-gray-600 text-lg md:text-xl mb-6">
            Get instant answers, and explore banking services — all powered by
            BOA .
          </p>

          {/* Suggestions Section */}
          <div className="mt-10">
            <h2 className="text-md font-semibold text-gray-700 mb-4 flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-yellow-500" />
              Try asking...
            </h2>

            {/* <Suggestions className="flex flex-wrap justify-center gap-2 w-full"> */}
            <Suggestions className="flex ">
              {suggestion.map((s) => (
                <Suggestion
                  key={s}
                  suggestion={s}
                  onClick={() => handleClick({ user_prompt: s })}
                />
              ))}
            </Suggestions>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
