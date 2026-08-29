/**
 * Simple logger for the application.
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

const LOG_LEVELS: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 };
const currentLevel = LOG_LEVELS[(process.env.LOG_LEVEL as LogLevel) || 'info'] || LOG_LEVELS.info;

export const logger = {
  debug: (msg: string, meta?: Record<string, unknown>) => {
    if (LOG_LEVELS.debug >= currentLevel) {
      console.log(`[DEBUG] ${msg}`, meta || '');
    }
  },
  info: (msg: string, meta?: Record<string, unknown>) => {
    if (LOG_LEVELS.info >= currentLevel) {
      console.log(`[INFO] ${msg}`, meta || '');
    }
  },
  warn: (msg: string, meta?: Record<string, unknown>) => {
    if (LOG_LEVELS.warn >= currentLevel) {
      console.warn(`[WARN] ${msg}`, meta || '');
    }
  },
  error: (msg: string, meta?: Record<string, unknown>) => {
    if (LOG_LEVELS.error >= currentLevel) {
      console.error(`[ERROR] ${msg}`, meta || '');
    }
  },
};
