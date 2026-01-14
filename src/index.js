#! /usr/bin/env node

// ECMAScript (.mjs)
import { Command } from 'commander';
const program = new Command();

program
  .version('0.0.1')
  .description('A simple command-line interface for managing files')
  .parse(process.argv);
