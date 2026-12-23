/**
 * Kart Racer — Top-down arcade kart racing game
 * Competition: best-kart-racer-game-20261222-1600
 * 
 * Run: node main.ts (Node.js 22)
 * Opens game/index.html in default browser for interactive play.
 * For screenshot generation, run: node gen_screenshots.js
 */

import { execSync } from 'child_process';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const GAME_HTML = join(__dirname, 'game', 'index.html');
const SCREENSHOTS_DIR = join(__dirname, 'screenshots');
const DOSSIER_PATH = join(SCREENSHOTS_DIR, 'dossier.json');

interface GameConfig {
  title: string;
  description: string;
  version: string;
  screenshotGen: string;
  repo: string;
}

const CONFIG: GameConfig = {
  title: 'Kart Racer',
  description: 'Top-down arcade kart racer with 4 karts (1 player + 3 AI) on a circular track.',
  version: '1.0.0',
  screenshotGen: 'Node.js canvas package (pure JS PNG generation)',
  repo: 'https://github.com/lucky-badger-17-6576/kart-racer',
};

function openGame(): void {
  try {
    const opener = process.platform === 'win32' ? 'start' 
      : process.platform === 'darwin' ? 'open' 
      : 'xdg-open';
    execSync(`${opener} ${GAME_HTML}`, { stdio: 'ignore' });
    console.log(`✅ Opened ${GAME_HTML} in browser`);
  } catch {
    console.log(`📁 Game file: ${GAME_HTML}`);
    console.log(`📸 Screenshots: ${SCREENSHOTS_DIR}/`);
  }
}

function showInfo(): void {
  console.log('╔══════════════════════════════════════════════╗');
  console.log('║         🏁  KART RACER v' + CONFIG.version + '          ║');
  console.log('╠══════════════════════════════════════════════╣');
  console.log('║  Competition: best-kart-racer-game-20261222-1600  ║');
  console.log('║  Description: ' + CONFIG.description + ' ║');
  console.log('║  Controls: Arrow Keys (Up/Down/Left/Right)       ║');
  console.log('║  Kart count: 4 (1 player + 3 AI rivals)           ║');
  console.log('║  Track: Circular, 180px radius, 80px wide         ║');
  console.log('║  Win: First to 3 laps                              ║');
  console.log('╚══════════════════════════════════════════════╝');
  console.log('\n📁 Files:');
  console.log(`   Game:       ${GAME_HTML}`);
  console.log(`   Screenshots: ${SCREENSHOTS_DIR}/`);
  console.log(`   Dossier:    ${DOSSIER_PATH}`);
  console.log('\n🚀 Run: node main.ts  →  opens game in browser');
  console.log('📸 Generate screenshots: node gen_screenshots.js');
}

// Entry point
showInfo();
openGame();

export { CONFIG, GAME_HTML, SCREENSHOTS_DIR, DOSSIER_PATH };
