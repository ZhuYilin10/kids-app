import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, TextInput, KeyboardAvoidingView, Platform, Modal } from 'react-native';
import * as Speech from 'expo-speech';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { LucideArrowLeft, LucideMic, LucideSend, LucideCamera, LucideStopCircle, LucideX } from 'lucide-react-native';
import { AiService, Persona, Message } from '../services/AiService';
import { TtsService } from '../services/TtsService';

interface ChatScreenProps {
  route: {
    params: {
      persona: Persona;
    };
  };
  navigation: {
    goBack: () => void;
  };
}

export default function ChatScreen({ route, navigation }: ChatScreenProps) {
  const { persona } = route.params;
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: `你好呀！我是${persona.name}，今天你想聊点什么呢？`, isAi: true }
  ]);
  const [inputText, setInputText] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  
  const scrollViewRef = useRef<ScrollView>(null);
  const cameraRef = useRef<any>(null);

  useEffect(() => {
    speak(messages[0].text);
    return () => {
      Speech.stop();
    };
  }, []);

  const speak = async (text: string) => {
    // Try Premium Domestic TTS first
    const success = await TtsService.speak(text, persona.voiceType || 'bv001_v2_streaming');
    
    // Fallback to system speech if premium fails
    if (!success) {
      Speech.speak(text, {
        language: 'zh-CN',
        pitch: 1.2,
        rate: 1.0,
      });
    }
  };

  const handleSend = async (textOverride: string | null = null, imageBase64: string | null = null) => {
    const text = textOverride || inputText;
    if (!text.trim() && !imageBase64) return;

    const userMsg: Message = { id: Date.now(), text: text, isAi: false };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputText('');
    setIsAiLoading(true);
    
    try {
      // Calling DOMESTIC AI (MiniMax)
      const aiResponse = await AiService.chat(newMessages, persona, imageBase64);
      const aiMsg: Message = { 
        id: Date.now() + 1, 
        text: aiResponse, 
        isAi: true 
      };
      setMessages(prev => [...prev, aiMsg]);
      speak(aiMsg.text);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAiLoading(false);
    }
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({ base64: true, quality: 0.5 });
        setShowCamera(false);
        // Send to domestic AI for vision recognition
        handleSend('请看看这张照片里是什么？', photo.base64);
      } catch (e) {
        console.error('拍照失败:', e);
      }
    }
  };

  const openCamera = async () => {
    if (!permission || !permission.granted) {
      const { granted } = await requestPermission();
      if (!granted) return;
    }
    setShowCamera(true);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: persona.color + '20' }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: persona.color }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <LucideArrowLeft color="#fff" size={28} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerEmoji}>{persona.icon}</Text>
          <Text style={styles.headerTitle}>{persona.name}</Text>
        </View>
        <View style={{ width: 40 }} /> 
      </View>

      {/* Messages */}
      <ScrollView 
        ref={scrollViewRef}
        style={styles.chatArea}
        contentContainerStyle={{ padding: 20 }}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map(m => (
          <View key={m.id} style={[styles.msgWrapper, m.isAi ? styles.aiWrapper : styles.userWrapper]}>
            <View style={[styles.msgBubble, m.isAi ? [styles.aiBubble, { borderColor: persona.color }] : styles.userBubble]}>
              <Text style={[styles.msgText, m.isAi ? styles.aiText : styles.userText]}>{m.text}</Text>
            </View>
          </View>
        ))}
        {isAiLoading && (
          <View style={styles.aiWrapper}>
            <View style={[styles.msgBubble, styles.aiBubble, { borderColor: persona.color, opacity: 0.6 }]}>
              <Text style={styles.aiText}>正在思考中...</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Input Area */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
        {persona.id === 'seeker' && (
          <TouchableOpacity style={styles.actionButton} onPress={openCamera}>
            <LucideCamera color="#666" size={28} />
          </TouchableOpacity>
        )}
        
        <View style={styles.inputWrapper}>
          <TextInput 
            style={styles.input}
            placeholder="和我说点什么吧..."
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
        </View>

        {inputText.length > 0 ? (
          <TouchableOpacity style={[styles.sendButton, { backgroundColor: persona.color }]} onPress={() => handleSend()}>
            <LucideSend color="#fff" size={24} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={[styles.micButton, isRecording && styles.recordingActive]} 
            onPressIn={() => setIsRecording(true)}
            onPressOut={() => setIsRecording(false)}
          >
            {isRecording ? <LucideStopCircle color="#fff" size={32} /> : <LucideMic color="#fff" size={32} />}
          </TouchableOpacity>
        )}
      </KeyboardAvoidingView>

      {/* Camera Modal */}
      <Modal visible={showCamera} animationType="slide">
        <View style={styles.cameraContainer}>
          <CameraView ref={cameraRef} style={styles.camera} facing="back">
            <View style={styles.cameraControls}>
              <TouchableOpacity onPress={() => setShowCamera(false)} style={styles.closeCameraButton}>
                <LucideX color="#fff" size={32} />
              </TouchableOpacity>
              <TouchableOpacity onPress={takePicture} style={styles.captureButton}>
                <View style={styles.captureInner} />
              </TouchableOpacity>
            </View>
          </CameraView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerEmoji: {
    fontSize: 30,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  iconButton: {
    padding: 5,
  },
  chatArea: {
    flex: 1,
  },
  msgWrapper: {
    marginVertical: 10,
    flexDirection: 'row',
    width: '100%',
  },
  aiWrapper: {
    justifyContent: 'flex-start',
  },
  userWrapper: {
    justifyContent: 'flex-end',
  },
  msgBubble: {
    maxWidth: '80%',
    padding: 15,
    borderRadius: 25,
    borderWidth: 2,
  },
  aiBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 5,
  },
  userBubble: {
    backgroundColor: '#333',
    borderColor: '#333',
    borderBottomRightRadius: 5,
  },
  msgText: {
    fontSize: 18,
    lineHeight: 24,
  },
  aiText: {
    color: '#333',
  },
  userText: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 10,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: '#F0F2F5',
    borderRadius: 25,
    marginHorizontal: 10,
    paddingHorizontal: 15,
    minHeight: 50,
    justifyContent: 'center',
  },
  input: {
    fontSize: 16,
    color: '#333',
  },
  actionButton: {
    padding: 10,
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  micButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FF4500',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordingActive: {
    backgroundColor: '#FF0000',
    transform: [{ scale: 1.1 }],
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  cameraControls: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingBottom: 50,
  },
  closeCameraButton: {
    position: 'absolute',
    top: 50,
    right: 30,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 25,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
  },
});
