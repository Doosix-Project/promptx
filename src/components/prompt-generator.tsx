'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { handleGeneratePrompt } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Copy, Check, Wand2 } from 'lucide-react';

const formSchema = z.object({
  concept: z.string()
    .min(10, { message: 'Please describe your concept in at least 10 characters.' })
    .max(500, { message: 'Concept must be 500 characters or less.' }),
});

export function PromptGenerator() {
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      concept: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedPrompt('');
    try {
      const result = await handleGeneratePrompt(values.concept);
      setGeneratedPrompt(result);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopy = () => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt);
    setIsCopied(true);
    toast({ title: 'Copied to clipboard!' });
    setTimeout(() => setIsCopied(false), 3000);
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-md border-border/50">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="concept"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold text-foreground">Your App Concept</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., A to-do list app that gamifies tasks by awarding points and achievements."
                        className="min-h-[120px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end">
                <Button type="submit" disabled={isLoading} size="lg" className="shadow-sm">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-5 w-5" />
                  )}
                  {isLoading ? 'Generating...' : 'Generate Prompt'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {(isLoading || generatedPrompt) && (
        <Card className="shadow-md border-border/50 animate-in fade-in-50 duration-500">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Generated Prompt</CardTitle>
            {generatedPrompt && !isLoading && (
              <Button variant="ghost" size="icon" onClick={handleCopy} aria-label="Copy prompt">
                {isCopied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3 p-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ) : (
              <pre className="whitespace-pre-wrap font-sans text-sm text-foreground bg-secondary p-4 rounded-md border">
                {generatedPrompt}
              </pre>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
