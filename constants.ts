export interface Model {
    id: string;
    name: string;
    available: boolean;
}

export interface ModelProvider {
    provider: string;
    models: Model[];
}

export const MODEL_PROVIDERS: ModelProvider[] = [
    {
        provider: 'Google',
        models: [
            { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', available: true },
            { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', available: true },
            { id: 'gemini-1.5-pro-latest', name: 'Gemini 1.5 Pro', available: true },
            { id: 'gemini-1.5-flash-latest', name: 'Gemini 1.5 Flash', available: true },
            { id: 'gemini-pro-vision', name: 'Gemini Pro Vision', available: true },
        ]
    },
    {
        provider: 'Anthropic',
        models: [
            { id: 'claude-3-opus', name: 'Claude 3 Opus', available: false },
            { id: 'claude-3.5-sonnet', name: 'Claude 3.5 Sonnet', available: false },
        ]
    },
    {
        provider: 'OpenAI',
        models: [
            { id: 'gpt-4o', name: 'GPT-4o', available: false },
            { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', available: false },
        ]
    }
];