import { logger } from "./log.js";
import { chatLLM, Message, Role } from "./model.js";
import { REACT_PROMPT } from "./prompt.js";
import { ToolsManager } from "./tools.js";

export class ReactAgent{
    maxSteps: number = 5;
    history: string[] = [];
    toolsManager: ToolsManager;

    constructor(steps: number, toolsManager: ToolsManager){
        this.maxSteps = steps
        this.toolsManager = toolsManager
    }

    async run(question: string){
        let currentStep = 0;
        while (currentStep < this.maxSteps) {
            console.log(`----------------------第 ${currentStep} 步--------------------`)
            const tools = this.toolsManager.getAvailableTools()
            const history = this.history.length > 0 ? this.history.join('\n') : '暂无'
            const prompt = REACT_PROMPT(tools, question, history)
            logger.log('模型输入：', prompt)

            const messages: Message[] = [{role: Role.user, content: prompt}]
            const stream = chatLLM(messages);
            let content = ''
            try {
                for await (const chunk of stream) {
                    content += chunk
                }
            } catch (error) {
                console.error('大模型输出问题有误', error);
            }
            logger.log('模型输出：', content)
            const {thought, action} = this.parseLLMOutput(content)
            logger.log('模型提取的东西', {thought, action})
            if (thought) {
                console.log('模型的思考🤔：', thought)
            }
            if (!action) {
                console.log('模型未能给出动作😭，流程终止')
                return;
            }
            // 如果模型是finish结尾
            if (action.startsWith('Finish[')) {
                // 匹配最终答案
                const match = action.match(/Finish\[(.*)\]/)
                if (match) {
                    console.log('模型给出最终答案😊：', match[1])
                    return;
                }
            }
            // 如果调用工具
            const {toolName, toolInput} = this.parseAction(action)
            let observation = ''
            if (toolName) {
                console.log('模型调用工具🔧：', toolName)
                const tool = this.toolsManager.getTool(toolName)
                if (tool) {
                    observation = tool.func(toolInput)
                }
            }
            this.history.push(`Action: ${action}`, `Observation: ${observation}`)
            currentStep++;

            // 每次都把日志保存到文件中
            logger.saveToFile()
        }
    }

    parseLLMOutput(output: string){
        // 提取Thought 和 Action
        const regex = /Thought: (.*)\nAction: (.*)/s
        const match = output.match(regex)
        if (!match) {
            return {
                thought: '',
                action: ''
            }
        }
        return {
            thought: match[1],
            action: match[2]
        }
    }

    parseAction(action: string){
        // {{tool_name}}[{{tool_input}}]:调用一个可用工具
        const regex = /{{(.*)}}\[{{(.*)}}\]:/
        const match = action.match(regex)
        if (!match) {
            return {
                toolName: '',
                toolInput: ''
            }
        }
        return {
            toolName: match[1],
            toolInput: match[2]
        }
    }
}