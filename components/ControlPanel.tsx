import React from 'react';
import { MODEL_PROVIDERS } from '../constants';

interface ControlPanelProps {
  file: File | null;
  setFile: (file: File | null) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
  selectedModels: string[];
  setSelectedModels: (models: string[]) => void;
  isLoading: boolean;
  onGenerate: () => void;
}

const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);


export const ControlPanel: React.FC<ControlPanelProps> = ({
  file,
  setFile,
  prompt,
  setPrompt,
  selectedModels,
  setSelectedModels,
  isLoading,
  onGenerate,
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleModelToggle = (modelId: string) => {
    const currentIndex = selectedModels.indexOf(modelId);
    const newSelectedModels = [...selectedModels];

    if (currentIndex === -1) {
      if (selectedModels.length < 2) {
        newSelectedModels.push(modelId);
      }
    } else {
      newSelectedModels.splice(currentIndex, 1);
    }
    setSelectedModels(newSelectedModels);
  };

  const isGenerateDisabled = isLoading || !file || !prompt || selectedModels.length === 0;

  return (
    <aside className="w-full lg:w-96 flex-shrink-0 bg-base-200 p-6 lg:h-screen lg:sticky lg:top-0">
      <div className="flex flex-col h-full">
        <div className="hidden lg:block mb-8 flex-shrink-0">
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">
              Gemini Comparator
            </span>
          </h1>
          <p className="text-text-secondary mt-2">Compare model outputs for your PDF.</p>
        </div>

        <div className="flex-grow space-y-6 overflow-y-auto -mr-6 pr-6">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2" htmlFor="file-upload">
              1. Upload PDF
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-base-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <UploadIcon className="mx-auto h-12 w-12 text-text-secondary" />
                <div className="flex text-sm text-text-secondary">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-base-200 rounded-md font-medium text-brand-primary hover:text-brand-secondary focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-primary">
                    <span>Upload a file</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="application/pdf" onChange={handleFileChange} />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                {file ? (
                  <p className="text-xs text-green-400">{file.name}</p>
                ) : (
                  <p className="text-xs text-text-secondary">PDF up to 10MB</p>
                )}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-text-secondary">
              2. Enter Prompt
            </label>
            <textarea
              id="prompt"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="mt-2 block w-full bg-base-300 border-transparent rounded-md focus:ring-brand-primary focus:border-brand-primary transition"
              placeholder="e.g., Summarize the key findings from this research paper."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary">
              3. Select Models (up to 2)
            </label>
            <div className="mt-2">
              {MODEL_PROVIDERS.map((provider) => (
                <div key={provider.provider} className="mt-3">
                  <h4 className="px-1 text-sm font-semibold uppercase text-text-secondary tracking-widest">
                    {provider.provider}
                  </h4>
                  <div className="mt-2 space-y-2">
                    {provider.models.map((model) => {
                      const isSelected = selectedModels.includes(model.id);
                      const isSelectionLimitReached = !isSelected && selectedModels.length >= 2;

                      return (
                        <button
                          key={model.id}
                          onClick={() => model.available && handleModelToggle(model.id)}
                          className={`w-full flex items-center justify-between p-3 rounded-md transition-colors text-left ${isSelected
                            ? 'bg-brand-primary/20 border border-brand-primary'
                            : 'bg-base-300 border border-transparent'
                            } ${model.available && !isSelectionLimitReached
                              ? 'hover:bg-base-300/80'
                              : 'opacity-60 cursor-default'
                            }`}
                          disabled={!model.available || isSelectionLimitReached}
                        >
                          <div className="flex items-center">
                            <div className={`w-5 h-5 mr-3 rounded border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-brand-primary border-brand-primary' : 'border-text-secondary'}`}>
                              {isSelected && <CheckIcon className="w-3 h-3 text-white" />}
                            </div>
                            <span className={!model.available ? 'text-text-secondary' : ''}>{model.name}</span>
                          </div>
                          {!model.available && (
                            <span className="text-xs font-semibold bg-base-100 text-text-secondary px-2 py-1 rounded-full">
                              Coming Soon
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex-shrink-0">
          <button
            onClick={onGenerate}
            disabled={isGenerateDisabled}
            className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-4 rounded-md transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-brand-primary/50"
          >
            {isLoading ? 'Generating...' : 'Generate Comparison'}
          </button>
        </div>
      </div>
    </aside>
  );
};