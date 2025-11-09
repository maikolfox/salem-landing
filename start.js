#!/usr/bin/env node

import { spawn } from 'child_process';
import process from 'process';

// Démarrer Vite directement pour la landing page
const viteProcess = spawn('npx', ['vite', '--host', '0.0.0.0'], {
  stdio: 'inherit',
  shell: true
});

viteProcess.on('error', (error) => {
  console.error(`Erreur lors du démarrage de Vite: ${error.message}`);
  process.exit(1);
});

// Gestion de l'arrêt propre
process.on('SIGINT', () => {
  console.log('Arrêt du serveur de développement...');
  viteProcess.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('Arrêt du serveur de développement...');
  viteProcess.kill();
  process.exit(0);
});