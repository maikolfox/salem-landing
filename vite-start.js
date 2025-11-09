#!/usr/bin/env node

// Ce script lance uniquement Vite pour une landing page statique
// sans dépendances au backend ou à la base de données

import { spawn } from 'child_process';

console.log("Démarrage de Vite en mode standalone pour une landing page...");

// Lancer Vite directement sur le port 3000
const viteProcess = spawn('npx', ['vite', '--port', '3000', '--host', '0.0.0.0'], {
  stdio: 'inherit',
  shell: true
});

viteProcess.on('error', (error) => {
  console.error(`Erreur lors du démarrage de Vite: ${error.message}`);
  process.exit(1);
});

// Gestion de l'arrêt propre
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