import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { ChatMessage } from '../types';

interface ChatScreenProps {
  onGoBack: () => void;
}

const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
);

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
    </svg>
);

const LoadingSpinner = () => (
    <div className="flex items-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-amber-700 animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 rounded-full bg-amber-700 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 rounded-full bg-amber-700 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
    </div>
);

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.role === 'user';
    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
            <div
                className={`max-w-xs md:max-w-md lg:max-w-2xl px-5 py-3 rounded-2xl whitespace-pre-wrap ${isUser ? 'bg-amber-800 text-white rounded-br-none' : 'bg-white text-amber-900 rounded-bl-none border border-amber-200'
                    }`}
            >
                {message.text}
            </div>
        </div>
    );
};

const ChatScreen: React.FC<ChatScreenProps> = ({ onGoBack }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: 'model', text: 'Welcome! Ask me anything about the legends of Karnataka classical music.' },
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initChat = async () => {
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                chatRef.current = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: "You are a knowledgeable and enthusiastic expert on Karnataka's classical music legends. Your goal is to answer questions about their lives, compositions, instruments, and their impact on Carnatic music. Be polite, informative, and stay strictly on topic. If asked about something unrelated, gently guide the conversation back to Karnataka's classical music.",
                    },
                });
            } catch (error) {
                console.error('Failed to initialize chat:', error);
                setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I am having trouble connecting right now. Please try again later.' }]);
            }
        };
        initChat();
    }, []);

    useEffect(() => {
        chatContainerRef.current?.scrollTo({
            top: chatContainerRef.current.scrollHeight,
            behavior: 'smooth',
        });
    }, [messages]);

    const handleSendMessage = useCallback(async () => {
        if (!inputValue.trim() || isLoading || !chatRef.current) return;

        const userMessage: ChatMessage = { role: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const result = await chatRef.current.sendMessage({ message: inputValue });
            const modelResponse: ChatMessage = { role: 'model', text: result.text };
            setMessages(prev => [...prev, modelResponse]);
        } catch (error) {
            console.error('Gemini API error:', error);
            const errorMessage: ChatMessage = { role: 'model', text: 'I encountered an error. Could you please rephrase your question?' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [inputValue, isLoading]);

    return (
        <div className="flex flex-col h-screen max-w-4xl mx-auto bg-amber-50 shadow-2xl rounded-lg">
            <header className="flex items-center p-4 bg-amber-800 text-white shadow-md rounded-t-lg">
                <button onClick={onGoBack} className="p-2 rounded-full hover:bg-amber-700 transition-colors" aria-label="Go Back">
                    <BackIcon />
                </button>
                <h2 className="text-xl font-semibold ml-4">Music Legends Chat</h2>
            </header>

            <div ref={chatContainerRef} className="flex-1 p-6 space-y-6 overflow-y-auto">
                {messages.map((msg, index) => (
                    <ChatBubble key={index} message={msg} />
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="px-5 py-3 rounded-2xl bg-white text-amber-900 border border-amber-200 rounded-bl-none">
                            <LoadingSpinner />
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 bg-white border-t border-amber-200 rounded-b-lg">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Ask about a musician or composition..."
                        className="flex-1 w-full px-4 py-3 bg-amber-100 border border-amber-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder-amber-600 text-amber-900"
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={isLoading || !inputValue.trim()}
                        className="p-3 bg-amber-800 text-white rounded-full disabled:bg-amber-400 disabled:cursor-not-allowed hover:bg-amber-900 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500"
                        aria-label="Send Message"
                    >
                        <SendIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatScreen;
