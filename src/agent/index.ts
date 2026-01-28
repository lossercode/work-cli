import readline from 'readline';
import { chatLLM, Message, Role } from './model.js';
import { getClothTips, getProductSalesStatistic, getWeather, ToolsManager } from './tools.js';
import { ReactAgent } from './react.js';
import { logger } from './log.js';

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

        process.stdout.write('AI > ');

        const toolsManager = new ToolsManager()
        toolsManager.registerTool({
            name: 'getWeather',
            description: '获取指定城市的明天天气情况相关信息。当需要获取天气信息时，请调用此工具，参数为城市名称。',
            func: getWeather
        })
        toolsManager.registerTool({
            name: 'getClothTips',
            description: '获取天气适配穿搭指南（实用版）。当需要获取穿衣指南时，请调用此工具。',
            func: getClothTips
        })
        toolsManager.registerTool({
            name: 'getProductSalesStatistic',
            description: '获取指定产品销量统计信息。当需要获取产品销量信息时，请调用此工具，参数为产品名称。',
            func: getProductSalesStatistic
        })

        const reactAgent = new ReactAgent(5, toolsManager)
        reactAgent.run(input)

        // try {
        //     const stream = chatLLM(messages);
        //     for await (const chunk of stream) {
        //         process.stdout.write(chunk);
        //     }
        //     process.stdout.write('\n');
        // } catch (error) {
        //     console.error('\n[Error]: 无法获取 AI 响应');
        // }
        
        rl.prompt();
    }).on('close', () => {
        process.exit(0);
    });
}
