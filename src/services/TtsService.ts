import { CONFIG } from '../constants/Config';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';

const VOLC_TTS_URL = 'https://openspeech.bytedance.com/api/v1/tts';

export const TtsService = {
  /**
   * Domestic Premium TTS (Volcengine/Doubao)
   */
  async speak(text: string, voiceType: string = 'bv001_streaming'): Promise<boolean> {
    if (!CONFIG.VOLC_APP_ID || !CONFIG.VOLC_ACCESS_TOKEN) {
      console.warn('Volcengine TTS credentials missing, falling back to system speech.');
      return false;
    }

    const payload = {
      app: {
        appid: CONFIG.VOLC_APP_ID,
        token: CONFIG.VOLC_ACCESS_TOKEN,
        cluster: 'volcano_tts',
      },
      user: { uid: 'kids_app_user' },
      audio: {
        voice_type: voiceType,
        encoding: 'mp3',
        speed_ratio: 1.0,
        volume_ratio: 1.0,
        pitch_ratio: 1.0,
      },
      request: {
        reqid: Math.random().toString(36).substring(7),
        text: text,
        text_type: 'plain',
        operation: 'query',
      },
    };

    try {
      const response = await fetch(VOLC_TTS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer; ${CONFIG.VOLC_ACCESS_TOKEN}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (data.data) {
        // Volcengine returns base64 in 'data' field for 'query' operation
        const filePath = `${FileSystem.cacheDirectory}voice_${Date.now()}.mp3`;
        await FileSystem.writeAsStringAsync(filePath, data.data, {
          encoding: FileSystem.EncodingType.Base64,
        });

        const { sound } = await Audio.Sound.createAsync({ uri: filePath });
        await sound.playAsync();
        return true;
      }
      throw new Error(data.message || 'TTS Failed');
    } catch (error) {
      console.error('TtsService Error:', error);
      return false;
    }
  },
};
