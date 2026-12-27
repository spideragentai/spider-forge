export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_WEIGHT: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const ANSI = {
  reset: '\x1b[0m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
} as const;

export interface LoggerOptions {
  readonly level?: LogLevel;
  readonly color?: boolean;
  readonly prefix?: string;
}

export class Logger {
  private readonly level: LogLevel;
  private readonly color: boolean;
  private readonly prefix: string;

  constructor(options: LoggerOptions = {}) {
    this.level = options.level ?? 'info';
    this.color = options.color ?? process.stdout.isTTY === true;
    this.prefix = options.prefix ?? 'forge';
  }

  private paint(code: string, text: string): string {
    return this.color ? `${code}${text}${ANSI.reset}` : text;
  }

  private shouldLog(level: LogLevel): boolean {
    return LEVEL_WEIGHT[level] >= LEVEL_WEIGHT[this.level];
  }

  private formatLine(badge: string, colorCode: string, message: string): string {
    const tag = this.paint(ANSI.dim, `[${this.prefix}]`);
    const label = this.paint(colorCode, badge);
    return `${tag} ${label} ${message}`;
  }

  debug(message: string): void {
    if (this.shouldLog('debug')) {
      console.debug(this.formatLine('DEBUG', ANSI.magenta, message));
    }
  }

  info(message: string): void {
    if (this.shouldLog('info')) {
      console.info(this.formatLine('INFO ', ANSI.cyan, message));
    }
  }

  success(message: string): void {
    if (this.shouldLog('info')) {
      console.info(this.formatLine('OK   ', ANSI.green, message));
    }
  }

  warn(message: string): void {
    if (this.shouldLog('warn')) {
      console.warn(this.formatLine('WARN ', ANSI.yellow, message));
    }
  }

  error(message: string): void {
    if (this.shouldLog('error')) {
      console.error(this.formatLine('ERROR', ANSI.red, message));
    }
  }
}
