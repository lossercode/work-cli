import OpenAI from 'openai';

const MODEL = 'iflow-rome-30ba3b'


console.warn('当前模型为：', process.env.API_KEY)

// 初始化 OpenAI 客户端
const openai = new OpenAI({
    apiKey: process.env.API_KEY,
    baseURL: 'https://apis.iflow.cn/v1'
});

export enum Role {
    user = 'user',
    assistant = 'assistant',
    system = 'system'
}

export interface Message {
    role: Role
    content: string
}

export async function* chatLLM(messages: Message[]) {
    try {
        const stream = await openai.chat.completions.create({
            model: MODEL,
            messages: messages as any,
            stream: true,
        });

        for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || '';
            if (content) {
                yield content;
            }
        }
    } catch (error) {
        console.error('OpenAI API Error:', error);
        throw error;
    }
}
