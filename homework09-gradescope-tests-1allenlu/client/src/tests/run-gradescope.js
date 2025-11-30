#!/usr/bin/env node

/**
 * Gradescope Vitest Runner
 * Run this script to execute tests and generate Gradescope-compatible results
 */

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Default output location for Gradescope
const outputPath = process.env.GRADESCOPE_OUTPUT || '/autograder/results/results.json';

console.log('Running Vitest tests for Gradescope autograder...\n');

// Get the reporter path
const reporterPath = join(__dirname, 'gradescope-reporter.js');

// Build vitest command with custom reporter
const args = [
  'vitest',
  'run',
  '--reporter', reporterPath,
  '--no-coverage', // Disable coverage by default
  ...process.argv.slice(2) // Pass through any additional arguments
];

// Set environment variable for output path
const env = {
  ...process.env,
  GRADESCOPE_OUTPUT: outputPath
};

// Run vitest
const vitestProcess = spawn('npx', args, {
  stdio: 'inherit',
  env
});

vitestProcess.on('error', (error) => {
  console.error('Error running Vitest:', error);
  process.exit(1);
});

vitestProcess.on('close', (code) => {
  // Vitest exits with non-zero if tests fail, but we still want to generate results
  console.log(`\nVitest process completed with code ${code}`);
  process.exit(0); // Always exit successfully so Gradescope can process results
});
