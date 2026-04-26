import fs from 'fs';
import path from 'path';

const LOG_FILE = path.join(process.cwd(), 'debug.log');

export function logError(error: any) {
  const message = `${new Date().toISOString()} - ${error.stack || error.message || error}\n`;
  try {
    fs.appendFileSync(LOG_FILE, message);
  } catch (e) {
    console.error("Failed to write to debug.log", e);
  }
}
