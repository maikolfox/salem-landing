#!/usr/bin/env node

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Lancer uniquement Vite sans le serveur Express
const viteProcess = spawn('npx', ['vite', '--host', '0.0.0.0'], {
  cwd: path.join(__dirname, ''),
  stdio: 'inherit',
  shell: true
});

viteProcess.on('error', (error) => {
  console.error(`Erreur lors du démarrage de Vite: ${error.message}`);
  process.exit(1);
});

// Gestion propre de la terminaison
process.on('SIGINT', () => {
  console.log('Arrêt du serveur Vite...');
  viteProcess.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('Arrêt du serveur Vite...');
  viteProcess.kill();
  process.exit(0);
});