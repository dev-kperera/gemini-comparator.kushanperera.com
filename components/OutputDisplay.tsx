
import React from 'react';
import type { ModelOutput } from '../types';
import { Spinner } from './Spinner';

interface OutputDisplayProps {
  outputs: ModelOutput[];
  isLoading: boolean;
  error: string | null;
}

const OutputCard: React.FC<{ output: ModelOutput }> = ({ output }) => (
  <div className="bg-base-200 rounded-lg shadow-lg overflow-hidden flex flex-col h-full">
    <div className="p-4 bg-base-300 border-b border-brand-primary">
      <h3 className="font-bold text-lg text-text-primary">{output.model}</h3>
    </div>
    <div className="p-4 flex-grow overflow-y-auto">
      <p className="text-text-secondary whitespace-pre-wrap">{output.text}</p>
    </div>
  </div>
);

const WelcomeMessage: React.FC = () => (
    <div className="text-center text-text-secondary">
        <h2 className="text-2xl font-semibold mb-2">Welcome to the Gemini Comparator</h2>
        <p>Follow the steps on the left to compare model outputs.</p>
        <ol className="mt-4 text-left inline-block">
            <li className="mb-1">1. Upload a PDF document.</li>
            <li className="mb-1">2. Write a prompt for the models.</li>
            <li className="mb-1">3. Select up to two models to query.</li>
            <li>4. Click "Generate" to see the results here.</li>
        </ol>
    </div>
);

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ outputs, isLoading, error }) => {
  const hasOutputs = outputs.length > 0;

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center">
          <Spinner />
          <p className="mt-4 text-text-secondary">Generating responses, please wait...</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-md">
          <h3 className="font-bold mb-2">An Error Occurred</h3>
          <pre className="whitespace-pre-wrap">{error}</pre>
        </div>
      );
    }
    if (hasOutputs) {
      return (
        <div className={`grid grid-cols-1 ${outputs.length > 1 ? 'lg:grid-cols-2' : ''} gap-6 h-full`}>
          {outputs.map((output) => (
            <OutputCard key={output.model} output={output} />
          ))}
        </div>
      );
    }
    return <WelcomeMessage />;
  };

  return (
    <div className="flex items-center justify-center w-full h-full p-4 bg-base-100 rounded-lg">
      {renderContent()}
    </div>
  );
};
