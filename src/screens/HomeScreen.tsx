import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { Persona } from '../services/AiService';

const PERSONAS: Persona[] = [
  { id: 'joy', name: '小佳', role: '你的好朋友', color: '#FFD700', icon: '🤖', description: '我会陪你聊天，回答你的各种问题哦！', voiceType: 'bv001_v2_streaming' },
  { id: 'bard', name: '故事大王', role: '讲好听的故事', color: '#FF69B4', icon: '📖', description: '想听白雪公主还是外星冒险？找我就对啦！', voiceType: 'bv001_v2_streaming' },
  { id: 'doctor', name: '科学博士', role: '探索科学奥秘', color: '#1E90FF', icon: '🧪', description: '为什么天空是蓝色的？我会告诉你答案！', voiceType: 'bv002_v2_streaming' },
  { id: 'seeker', name: '识物专家', role: '带你认识世界', color: '#32CD32', icon: '📷', description: '拍张照片，我能告诉你这是什么宝贝。', voiceType: 'bv001_v2_streaming' },
];

interface HomeScreenProps {
  navigation: {
    navigate: (screen: string, params: { persona: Persona }) => void;
  };
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>🌈</Text>
        <Text style={styles.title}>小朋友，你想和谁聊天？</Text>
        <TouchableOpacity 
          onPress={() => alert('测试点击')}
          style={{ marginTop: 10, padding: 10, backgroundColor: '#ddd', borderRadius: 10 }}
        >
          <Text>测试按钮</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.grid}>
        {PERSONAS.map((p) => (
          <TouchableOpacity
            key={p.id}
            activeOpacity={0.7}
            style={[styles.card, { backgroundColor: p.color }]}
            onPress={() => {
              console.log('点击了角色:', p.name);
              navigation.navigate('Chat', { persona: p });
            }}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.cardIcon}>{p.icon}</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardName}>{p.name}</Text>
              <Text style={styles.cardRole}>{p.role}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{p.description}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFF',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
  },
  headerEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#2C3E50',
    textAlign: 'center',
  },
  grid: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    flexDirection: 'row',
    width: '100%',
    height: 140,
    borderRadius: 30,
    marginBottom: 20,
    padding: 20,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  cardIcon: {
    fontSize: 45,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  cardName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  cardRole: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    lineHeight: 18,
  },
});
