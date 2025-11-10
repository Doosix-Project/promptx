'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { handleGeneratePrompt, handleRefinePrompt } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Copy, Check, Wand2, RefreshCw, Sparkles, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const generateFormSchema = z.object({
  concept: z.string()
    .min(10, { message: 'Please describe your concept in at least 10 characters.' })
    .max(500, { message: 'Concept must be 500 characters or less.' }),
});

const refineFormSchema = z.object({
  instruction: z.string()
    .min(5, { message: 'Please provide at least 5 characters of instruction.' })
    .max(300, { message: 'Instruction must be 300 characters or less.' }),
});

const exampleConcepts = [
  'A recipe app that suggests meals based on ingredients I have at home.',
  'A fitness tracker that creates personalized workout plans.',
  'A language learning app that uses AI to have conversations with users.',
];

export function PromptGenerator() {
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const generateForm = useForm<z.infer<typeof generateFormSchema>>({
    resolver: zodResolver(generateFormSchema),
    defaultValues: {
      concept: '',
    },
  });

  const refineForm = useForm<z.infer<typeof refineFormSchema>>({
    resolver: zodResolver(refineFormSchema),
    defaultValues: {
      instruction: '',
    },
  });

  async function onGenerateSubmit(values: z.infer<typeof generateFormSchema>) {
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

  async function onRefineSubmit(values: z.infer<typeof refineFormSchema>) {
    setIsRefining(true);
    try {
      const result = await handleRefinePrompt({
        prompt: generatedPrompt,
        instruction: values.instruction,
      });
      setGeneratedPrompt(result);
      refineForm.reset();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        variant: 'destructive',
        title: 'An error occurred during refinement.',
        description: errorMessage,
      });
    } finally {
      setIsRefining(false);
    }
  }

  const handleCopy = () => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt);
    setIsCopied(true);
    toast({ title: 'Copied to clipboard!' });
    setTimeout(() => setIsCopied(false), 3000);
  };
  
  const handleExampleClick = (concept: string) => {
    generateForm.setValue('concept', concept);
  };
  
  const handleClear = () => {
    generateForm.reset();
    refineForm.reset();
    setGeneratedPrompt('');
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-6">
          <Form {...generateForm}>
            <form onSubmit={generateForm.handleSubmit(onGenerateSubmit)} className="space-y-6">
              <FormField
                control={generateForm.control}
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
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Or try an example:</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {exampleConcepts.map((concept, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="cursor-pointer hover:bg-primary/20"
                      onClick={() => handleExampleClick(concept)}
                    >
                      {concept}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2">
                 <Button type="button" variant="outline" onClick={handleClear} size="lg">
                    <X className="mr-2 h-5 w-5" />
                    Clear
                  </Button>
                <Button type="submit" disabled={isLoading} size="lg">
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
        <Card className="animate-in fade-in-50 duration-500">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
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
              <div className="relative">
                <pre
                  className={`whitespace-pre-wrap font-sans text-sm bg-muted/20 p-6 rounded-lg border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background transition-all duration-300 ${
                    isRefining ? 'blur-sm' : ''
                  }`}
                >
                  {generatedPrompt}
                </pre>
                {isRefining && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/20 rounded-lg">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                )}
              </div>
            )}
          </CardContent>
          {generatedPrompt && !isLoading && (
            <CardContent>
              <Form {...refineForm}>
                <form onSubmit={refineForm.handleSubmit(onRefineSubmit)} className="space-y-4">
                  <FormField
                    control={refineForm.control}
                    name="instruction"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-lg font-semibold text-foreground">Refine Prompt</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="e.g., Make it more focused on mobile users, add a social sharing feature."
                            className="min-h-[80px] resize-y"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end">
                    <Button type="submit" disabled={isRefining} size="lg">
                      {isRefining ? (
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      ) : (
                        <RefreshCw className="mr-2 h-5 w-5" />
                      )}
                      {isRefining ? 'Refining...' : 'Refine Prompt'}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          )}
        </Card>
      )}
    </div>
  );
}
