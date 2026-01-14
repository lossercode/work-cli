#! /usr/bin/env node

// ECMAScript (.mjs)
import { Command } from 'commander';
import { generateServiceFile, generateViewFile, generateCssFile, generateAllFiles } from './generateFile.js';
const program = new Command();

program
  .version('0.0.1')
  .description('A simple command-line interface for managing files')
  .option('-s, --service <pathName>', '生成 service 文件')
  .option('-v, --view <pathName>', '生成 view 文件')
  .option('-c, --css <pathName>', '生成 css 文件')
  .option('-f, --folder <pathName>', '生成所有文件')
  .parse(process.argv);

const main = () => {
  const options = program.opts();
  const { service, view, css, folder } = options || {};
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
}

main();

