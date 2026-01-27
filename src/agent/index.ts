import readline from 'readline';
import { chatLLM, Message, Role } from './model.js';

export const startChat = () => {
    console.log('欢迎使用 work-cli 聊天助手！(输入 "exit" 或 "quit" 退出)');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'You > '
    });

    rl.prompt();

    rl.on('line', async (line) => {
        const input = line.trim();
        
        if (!input) {
            rl.prompt();
            return;
        }

        if (input.toLowerCase() === 'exit' || input.toLowerCase() === 'quit') {
            console.log('再 goodbye！');
            rl.close();
            return;
        }

        const messages: Message[] = [
            { role: Role.user, content: input }
        ];

        process.stdout.write('AI > ');

        try {
            const stream = chatLLM(messages);
            for await (const chunk of stream) {
                process.stdout.write(chunk);
            }
            process.stdout.write('\n');
        } catch (error) {
            console.error('\n[Error]: 无法获取 AI 响应');
        }
        
        rl.prompt();
    }).on('close', () => {
        process.exit(0);
    });
}
