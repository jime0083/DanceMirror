import React, { useState } from 'react';
import { Modal } from 'react-native';
import { VideoProvider } from './contexts/VideoContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { MainScreen } from './screens/MainScreen';
import { SettingsScreen } from './screens/SettingsScreen';

export default function App() {
  const [settingsVisible, setSettingsVisible] = useState(false);

  return (
    <LanguageProvider>
      <SubscriptionProvider>
        <VideoProvider>
          <MainScreen onOpenSettings={() => setSettingsVisible(true)} />

          <Modal
            visible={settingsVisible}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={() => setSettingsVisible(false)}
          >
            <SettingsScreen onClose={() => setSettingsVisible(false)} />
          </Modal>
        </VideoProvider>
      </SubscriptionProvider>
    </LanguageProvider>
  );
}
