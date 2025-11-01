import React from 'react';

interface IntroScreenProps {
  onStartChat: () => void;
}

const ChatbotIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-12 md:w-12 text-amber-100" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.839 8.839 0 01-4.082-.978L4 17.632V13.5A8.003 8.003 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM4.415 12.164A6.002 6.002 0 0010 15a6.002 6.002 0 005.585-2.836A6.976 6.976 0 0010 11a6.976 6.976 0 00-5.585 1.164z" clipRule="evenodd" />
    </svg>
);

const IntroScreen: React.FC<IntroScreenProps> = ({ onStartChat }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-100 p-6 text-center relative overflow-hidden">
        <div 
            className="absolute inset-0 bg-no-repeat bg-center opacity-10"
            style={{ backgroundImage: `url('https://picsum.photos/seed/music/1200/800')`, backgroundSize: 'cover' }}
        ></div>
        <div className="relative z-10 max-w-2xl bg-amber-100/70 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-amber-300">
            <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4 tracking-tight">
                Karnataka Classical Music Legends
            </h1>
            <p className="text-lg md:text-xl text-amber-800 mb-8 leading-relaxed">
                Explore the world of Karnataka’s classical music through an interactive chatbot. Learn about legends, their compositions, and their influence on Carnatic music.
            </p>
            <button
                onClick={onStartChat}
                className="group flex items-center justify-center gap-3 px-8 py-4 bg-amber-800 text-white font-bold text-lg rounded-full shadow-lg hover:bg-amber-900 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-500"
                aria-label="Start Chat"
            >
                <ChatbotIcon />
                <span>Begin Your Musical Journey</span>
            </button>
        </div>
        <footer className="absolute bottom-4 text-sm text-amber-700/80 z-10">
            Powered by Gemini
        </footer>
    </div>
  );
};

export default IntroScreen;
