import fs from 'fs';
import path from 'path';

export interface LogEntry {
    timestamp: string;
    level: 'info' | 'warn' | 'error';
    message: string;
    data?: any;
}

class Logger {
    private logs: LogEntry[] = [];

    /**
     * 添加一条日志到内存数组
     */
    log(message: string, data?: any, level: LogEntry['level'] = 'info') {
        const entry: LogEntry = {
            timestamp: new Date().toISOString(),
            level,
            message,
            data
        };
        this.logs.push(entry);
    }

    /**
     * 将当前所有日志写入到当前目录下的 log.json 文件中，如果有则追加
     */
    saveToFile(fileName: string = 'log.json') {
        const filePath = path.join(process.cwd(), fileName);
        let existingLogs: LogEntry[] = [];

        try {
            if (fs.existsSync(filePath)) {
                const fileContent = fs.readFileSync(filePath, 'utf-8');
                existingLogs = JSON.parse(fileContent);
            }
            
            const allLogs = [...existingLogs, ...this.logs];
            fs.writeFileSync(filePath, JSON.stringify(allLogs, null, 2), 'utf-8');
            
            this.clear();
        } catch (error) {
            console.error('保存或追加日志文件失败:', error);
        }
    }

    /**
     * 获取所有日志
     */
    getLogs() {
        return this.logs;
    }

    /**
     * 清空日志
     */
    clear() {
        this.logs = [];
    }
}

// 导出全局单例
export const logger = new Logger();
