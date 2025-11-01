import React, { useState, useCallback } from 'react';
import IntroScreen from './components/IntroScreen';
import ChatScreen from './components/ChatScreen';

type Screen = 'intro' | 'chat';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('intro');

  const showChatScreen = useCallback(() => {
    setCurrentScreen('chat');
  }, []);

  const showIntroScreen = useCallback(() => {
    setCurrentScreen('intro');
  }, []);

  return (
    <div className="w-full min-h-screen bg-amber-100 text-gray-800 font-sans">
      {currentScreen === 'intro' && <IntroScreen onStartChat={showChatScreen} />}
      {currentScreen === 'chat' && <ChatScreen onGoBack={showIntroScreen} />}
    </div>
  );
};

export default App;
