import { PromptGenerator } from '@/components/prompt-generator';
import { Cpu } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-4xl">
        <header className="flex flex-col items-center justify-center text-center mb-12">
          <div className="relative mb-4 animate-float">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-fuchsia-500 rounded-lg blur opacity-75"></div>
            <div className="relative p-3 bg-background border border-primary/50 rounded-lg">
              <Cpu className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-2">
            PromptForge
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Engineer the future of applications. Your idea, our AI-powered blueprint.
          </p>
        </header>

        <PromptGenerator />
      </div>
    </main>
  );
}
