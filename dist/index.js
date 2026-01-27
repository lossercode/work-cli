#! /usr/bin/env node
import { Command } from 'commander';
import { generateServiceFile, generateViewFile, generateCssFile, generateAllFiles } from './generateFile.js';
import { startChat } from './agent/index.js';
const program = new Command();
program
    .version('0.0.1')
    .description('A simple command-line interface for managing files')
    .option('-s, --service <pathName>', '生成 service 文件')
    .option('-v, --view <pathName>', '生成 view 文件')
    .option('-c, --css <pathName>', '生成 css 文件')
    .option('-f, --folder <pathName>', '生成所有文件')
    .option('--chat', '开始 chat 对话')
    .parse(process.argv);
const main = () => {
    const options = program.opts();
    const { service, view, css, folder, chat } = options || {};
    if (service) {
        generateServiceFile(service);
    }
    if (view) {
        generateViewFile(view);
    }
    if (css) {
        generateCssFile(css);
    }
    if (folder) {
        generateAllFiles(folder);
    }
    if (chat) {
        startChat();
    }
};
main();
