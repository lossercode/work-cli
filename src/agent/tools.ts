import fs from 'fs'

export interface Tool {
    name: string
    description: string
    func: (...args: any) => any
}

export class ToolsManager {
    tools: Map<string, Tool>;
    constructor(){
        this.tools = new Map<string, Tool>();
    }

    getTool(name: string): Tool | undefined {
        return this.tools.get(name)
    }

    registerTool(tool: Tool) {
        if (this.tools.has(tool.name)) {
            console.warn(`工具 ${tool.name} 已存在`)
            return
        }
        this.tools.set(tool.name, tool)
    }

    getAvailableTools(): string {
        return JSON.stringify( Array.from(this.tools.values()).map((tool) => {
            return {
                name: tool.name,
                description: tool.description
            }
        }))
    }
}

/**
 * 模拟获取明天天气情况
 * @param cityName 城市名称
 * @returns 
 */
export const getWeather = (cityName: string) => {
    return {
		"city": `${cityName}`,
		"cityId": 101240101,
		"indexes": [{
			"abbreviation": "ct",
			"alias": "",
			"content": "预计天气炎热，建议穿着薄款，透气的衣物。推荐：T恤、裙装、短裤等。",
			"level": "半袖",
			"name": "穿衣指数"
		}, {
			"abbreviation": "pp",
			"alias": "",
			"content": "预计湿度较高，油性皮肤注意，要做控油措施。",
			"level": "防出油",
			"name": "化妆指数"
		}]
    }
}

/**
 * 获取天气适配穿搭指南（实用版）
 * @returns 天气适配穿搭指南（实用版）
 */
export const getClothTips = () => {
    // 读取本地文件转化为字符串
    return fs.readFileSync('src/agent/clothes.md', 'utf8').toString()
}

export const getProductSalesStatistic = (productName: string) => {
    // 读取本地文件转化为字符串
    return {
        price: 100,
        sales: 1200,
        cost: 90
    }
}