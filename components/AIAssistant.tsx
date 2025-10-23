
import React, { useState, useRef, useEffect } from 'react';
import { FinancialData } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import { GenerateContentResponse } from '@google/genai';

interface AIAssistantProps {
    financialData: FinancialData;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ financialData }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [response, setResponse] = useState('');
    const [error, setError] = useState('');
    const chatBoxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatBoxRef.current) {
            chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
    }, [response, isLoading]);
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setIsLoading(true);
        setResponse('');
        setError('');

        try {
            const stream = await getFinancialAdvice(financialData, prompt);
            setPrompt('');

            for await (const chunk of stream) {
                const chunkText = (chunk as GenerateContentResponse).text;
                setResponse(prev => prev + chunkText);
            }

        } catch (err) {
            setError('Desculpe, não foi possível obter uma resposta do assistente. Verifique sua chave de API e tente novamente.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-110"
                aria-label="Assistente IA"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                </svg>
            </button>
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-full max-w-md bg-white rounded-lg shadow-2xl flex flex-col h-[60vh] z-40">
                    <header className="p-4 bg-blue-600 text-white rounded-t-lg">
                        <h3 className="font-semibold">Assistente Financeiro IA</h3>
                    </header>
                    <div ref={chatBoxRef} className="flex-1 p-4 overflow-y-auto">
                        <div className="space-y-4">
                            <div className="text-gray-700 bg-gray-100 p-3 rounded-lg max-w-xs">
                                Olá! Como posso ajudar com suas finanças hoje?
                            </div>
                            {response && (
                                <div className="text-gray-700 bg-gray-100 p-3 rounded-lg prose prose-sm max-w-full" dangerouslySetInnerHTML={{ __html: response.replace(/\n/g, '<br />') }}>
                                </div>
                            )}
                            {isLoading && !response && <div className="text-sm text-gray-500">Analisando seus dados...</div>}
                            {error && <div className="text-red-500 text-sm">{error}</div>}
                        </div>
                    </div>
                    <form onSubmit={handleSubmit} className="p-4 border-t">
                        <div className="flex items-center space-x-2">
                            <input
                                type="text"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Pergunte algo..."
                                className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                                disabled={isLoading}
                            />
                            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300" disabled={isLoading}>
                                Enviar
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
};

export default AIAssistant;
