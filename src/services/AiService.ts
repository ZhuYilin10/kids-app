import { CONFIG } from '../constants/Config';

export interface Persona {
  id: string;
  name: string;
  role: string;
  description: string;
  color: string;
  icon: string;
  voiceType?: string;
}

export interface Message {
  id: number;
  text: string;
  isAi: boolean;
}

const MINIMAX_ANTHROPIC_URL = 'https://api.minimaxi.com/anthropic/v1/messages';
const DOUBAO_URL = `${CONFIG.DOUBAO_BASE_URL}/chat/completions`;

export const AiService = {
  /**
   * Domestic AI Text Completion
   * We now have two engines: MiniMax (for Vision/Chat) and Doubao (for reliable logic)
   */
  async chat(messages: Message[], persona: Persona, imageBase64: string | null = null): Promise<string> {
    // If it's the Science Doctor or specific complex request, use Doubao.
    // Otherwise, default to MiniMax.
    if (persona.id === 'doctor' && !imageBase64) {
      return this.callDoubao(messages, persona);
    }
    return this.callMiniMax(messages, persona, imageBase64);
  },

  async callMiniMax(messages: Message[], persona: Persona, imageBase64: string | null): Promise<string> {
    const systemPrompt = `你现在是${persona.name}，一个专门为小朋友设计的${persona.role}。性格设定：${persona.description}。
    【核心规则】
    1. 必须全程使用【中文】与小朋友交流，绝对不要说英文。
    2. 语气亲切、活泼，多用叠词（如“好哒”、“看一看”）。
    3. 使用简单的词汇，保证小朋友能听懂。
    4. 回复要短小精悍，适合语音朗读（控制在3句以内）。`;
    
    const formattedMessages: any[] = messages.map(msg => ({
      role: msg.isAi ? 'assistant' : 'user',
      content: msg.text,
    }));

    if (imageBase64 && formattedMessages.length > 0) {
      const lastMsg = formattedMessages[formattedMessages.length - 1];
      lastMsg.content = [
        { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: imageBase64 } },
        { type: 'text', text: lastMsg.content || '请看看这是什么？' }
      ];
    }

    try {
      const response = await fetch(MINIMAX_ANTHROPIC_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': CONFIG.MINIMAX_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'MiniMax-M2.1',
          system: systemPrompt,
          messages: formattedMessages,
          max_tokens: 500,
        }),
      });
      const data = await response.json();
      return data.content?.[0]?.text || '哎呀，信号不好。';
    } catch (e) {
      return '休息一会儿再聊吧。';
    }
  },

  async callDoubao(messages: Message[], persona: Persona): Promise<string> {
    const systemPrompt = `你现在是${persona.name}，一个专门为小朋友设计的${persona.role}。性格设定：${persona.description}。
    【核心规则】
    1. 必须全程使用【中文】与小朋友交流，绝对不要说英文。
    2. 请用简单、充满童趣的话回答。
    3. 每次回复控制在3句以内。`;
    const formattedMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.map(msg => ({
        role: msg.isAi ? 'assistant' : 'user',
        content: msg.text,
      }))
    ];

    try {
      const response = await fetch(DOUBAO_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${CONFIG.DOUBAO_API_KEY}`,
        },
        body: JSON.stringify({
          model: CONFIG.DOUBAO_ENDPOINT_ID,
          messages: formattedMessages,
        }),
      });
      const data = await response.json();
      return data.choices?.[0]?.message?.content || '豆包在思考呢...';
    } catch (e) {
      console.error('Doubao Error:', e);
      return '哎呀，我的豆包大脑卡住了。';
    }
  }
};
