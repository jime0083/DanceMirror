import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useLanguage } from '../contexts/LanguageContext';

interface VideoSourceSelectorProps {
  visible: boolean;
  onClose: () => void;
  onSelectUpload: (uri: string) => void;
  onSelectUrl: (url: string) => void;
  showUrlOption?: boolean;
  title: string;
}

export const VideoSourceSelector: React.FC<VideoSourceSelectorProps> = ({
  visible,
  onClose,
  onSelectUpload,
  onSelectUrl,
  showUrlOption = true,
  title,
}) => {
  const [urlInput, setUrlInput] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const { t } = useLanguage();

  const handlePickVideo = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(t('permissionError'), t('permissionMessage'));
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      onSelectUpload(result.assets[0].uri);
      onClose();
    }
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      onSelectUrl(urlInput.trim());
      setUrlInput('');
      setShowUrlInput(false);
      onClose();
    }
  };

  const handleClose = () => {
    setShowUrlInput(false);
    setUrlInput('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={handleClose}>
        <View style={styles.container}>
          <Text style={styles.title}>{title}</Text>

          {!showUrlInput ? (
            <View style={styles.options}>
              <TouchableOpacity style={styles.optionButton} onPress={handlePickVideo}>
                <Text style={styles.optionIcon}>📁</Text>
                <Text style={styles.optionText}>{t('selectFromLibrary')}</Text>
                <Text style={styles.optionSubtext}>{t('uploadFromDevice')}</Text>
              </TouchableOpacity>

              {showUrlOption && (
                <TouchableOpacity
                  style={styles.optionButton}
                  onPress={() => setShowUrlInput(true)}
                >
                  <Text style={styles.optionIcon}>🔗</Text>
                  <Text style={styles.optionText}>{t('enterUrl')}</Text>
                  <Text style={styles.optionSubtext}>{t('tiktokInstagramYoutube')}</Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            <View style={styles.urlInputContainer}>
              <TextInput
                style={styles.urlInput}
                placeholder={t('enterVideoUrl')}
                placeholderTextColor="#666"
                value={urlInput}
                onChangeText={setUrlInput}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="url"
              />
              <View style={styles.urlButtons}>
                <TouchableOpacity
                  style={styles.urlCancelButton}
                  onPress={() => setShowUrlInput(false)}
                >
                  <Text style={styles.urlCancelButtonText}>{t('back')}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.urlSubmitButton} onPress={handleUrlSubmit}>
                  <Text style={styles.urlSubmitButtonText}>{t('confirm')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <Text style={styles.closeButtonText}>{t('cancel')}</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 24,
    width: '80%',
    maxWidth: 400,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  options: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: '#2a2a3e',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  optionIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  optionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  optionSubtext: {
    color: '#888',
    fontSize: 11,
    marginTop: 4,
  },
  urlInputContainer: {
    gap: 12,
  },
  urlInput: {
    backgroundColor: '#2a2a3e',
    color: '#fff',
    padding: 14,
    borderRadius: 8,
    fontSize: 14,
  },
  urlButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  urlCancelButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#3a3a4e',
    alignItems: 'center',
  },
  urlCancelButtonText: {
    color: '#fff',
    fontSize: 14,
  },
  urlSubmitButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#6c5ce7',
    alignItems: 'center',
  },
  urlSubmitButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  closeButton: {
    marginTop: 16,
    padding: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#888',
    fontSize: 14,
  },
});
