import OpenAI from 'openai';
const MODEL = 'iflow-rome-30ba3b';
// 初始化 OpenAI 客户端
const openai = new OpenAI({
    apiKey: 'sk-a94d1422a172dc84bf2a700b6add7948',
    baseURL: 'https://apis.iflow.cn/v1'
});
export var Role;
(function (Role) {
    Role["user"] = "user";
    Role["assistant"] = "assistant";
    Role["system"] = "system";
})(Role || (Role = {}));
export async function* chatLLM(messages) {
    try {
        const stream = await openai.chat.completions.create({
            model: MODEL,
            messages: messages,
            stream: true,
        });
        for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || '';
            if (content) {
                yield content;
            }
        }
    }
    catch (error) {
        console.error('OpenAI API Error:', error);
        throw error;
    }
}
