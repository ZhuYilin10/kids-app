import React, { useState } from 'react';
import HomeScreen from './src/screens/HomeScreen';
import ChatScreen from './src/screens/ChatScreen';
import { Persona } from './src/services/AiService';

export default function App() {
  const [currentPersona, setCurrentPersona] = useState<Persona | null>(null);

  // Fake navigation objects to keep existing screen code working
  const navigation = {
    navigate: (screen: string, params: { persona: Persona }) => {
      if (screen === 'Chat') setCurrentPersona(params.persona);
      if (screen === 'Home') setCurrentPersona(null);
    },
    goBack: () => setCurrentPersona(null)
  };

  const route = {
    params: { persona: currentPersona! }
  };

  if (currentPersona) {
    return <ChatScreen route={route} navigation={navigation} />;
  }

  return <HomeScreen navigation={navigation} />;
}
