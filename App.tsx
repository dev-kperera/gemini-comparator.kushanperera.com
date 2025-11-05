
import React, { useState, useCallback } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { OutputDisplay } from './components/OutputDisplay';
import { generateContent } from './services/geminiService';
import type { ModelOutput } from './types';
import { fileToBase64 } from './utils/fileUtils';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [outputs, setOutputs] = useState<ModelOutput[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!file || !prompt || selectedModels.length === 0) {
      setError('Please upload a PDF, enter a prompt, and select at least one model.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setOutputs([]);

    try {
      const { base64Data, mimeType } = await fileToBase64(file);

      const promises = selectedModels.map(model =>
        generateContent(prompt, { base64Data, mimeType }, model)
      );

      const results = await Promise.allSettled(promises);

      const successfulOutputs: ModelOutput[] = [];
      let errors: string[] = [];

      results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          successfulOutputs.push({
            model: selectedModels[index],
            text: result.value,
          });
        } else {
          errors.push(`Model ${selectedModels[index]} failed: ${result.reason.message}`);
        }
      });

      setOutputs(successfulOutputs);

      if (errors.length > 0) {
        setError(errors.join('\n'));
      }

    } catch (err: any) {
      setError(`An unexpected error occurred: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [file, prompt, selectedModels]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-base-100 text-text-primary font-sans">
      <header className="lg:hidden p-4 bg-base-200 border-b border-base-300">
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">
            Gemini Model Comparator
          </span>
        </h1>
      </header>
      <ControlPanel
        file={file}
        setFile={setFile}
        prompt={prompt}
        setPrompt={setPrompt}
        selectedModels={selectedModels}
        setSelectedModels={setSelectedModels}
        isLoading={isLoading}
        onGenerate={handleGenerate}
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <OutputDisplay
          outputs={outputs}
          isLoading={isLoading}
          error={error}
        />
      </main>
    </div>
  );
};

export default App;
