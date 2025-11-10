import { PromptGenerator } from '@/components/prompt-generator';
import { Lightbulb } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-4xl">
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-2">
            <Lightbulb className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              PromptForge
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Transform your raw ideas into detailed, structured prompts for web application development.
          </p>
        </header>

        <PromptGenerator />
      </div>
    </main>
  );
}
