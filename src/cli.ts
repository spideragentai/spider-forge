#!/usr/bin/env node
import { runDoctor } from './core/doctor.js';
import { Logger } from './core/logger.js';
import { runTasks } from './core/runner.js';

const VERSION = '1.0.0';

function printBanner(subtitle: string): void {
  const line = '─'.repeat(48);
  const title = `  ⚡ spider-forge v${VERSION} · ${subtitle}`.padEnd(48, ' ');
  console.log(`\x1b[35m╭${line}╮\x1b[0m`);
  console.log(`\x1b[35m│\x1b[0m\x1b[1m${title}\x1b[0m\x1b[35m│\x1b[0m`);
  console.log(`\x1b[35m╰${line}╯\x1b[0m`);
}

function printHelp(): void {
  printBanner('CLI Toolkit');
  console.log(`
Usage:
  spider-forge <command>

Commands:
  doctor   Run environment & repository health checks
  bench    Run a sample concurrent task pipeline benchmark
  info     Display runtime and toolkit metadata
  help     Show this help message
`);
}

async function handleDoctor(logger: Logger): Promise<number> {
  printBanner('Environment Doctor');
  const report = runDoctor();
  logger.info(`Runtime: Node ${report.nodeVersion} (${report.platform})`);

  for (const check of report.checks) {
    if (check.ok) {
      logger.success(`${check.name} -> ${check.detail}`);
    } else {
      logger.error(`${check.name} -> missing or unsupported (${check.detail})`);
    }
  }

  return report.healthy ? 0 : 1;
}

async function handleBench(logger: Logger): Promise<number> {
  logger.info('Running concurrent task pipeline benchmark...');
  const summary = await runTasks(
    [
      {
        name: 'config-validation',
        run: async () => {
          await new Promise((resolve) => setTimeout(resolve, 15));
          return 'valid';
        },
      },
      {
        name: 'ast-scan',
        run: async () => {
          await new Promise((resolve) => setTimeout(resolve, 25));
          return 'clean';
        },
      },
      {
        name: 'cache-warm',
        run: async () => {
          await new Promise((resolve) => setTimeout(resolve, 10));
          return 'ready';
        },
      },
    ],
    2,
  );

  for (const report of summary.reports) {
    if (report.result.ok) {
      logger.success(`${report.name} completed in ${report.durationMs}ms`);
    } else {
      logger.error(`${report.name} failed: ${report.result.error.message}`);
    }
  }

  logger.info(
    `Done: ${summary.passed} passed, ${summary.failed} failed (${summary.totalDurationMs}ms total)`,
  );
  return summary.failed === 0 ? 0 : 1;
}

function handleInfo(logger: Logger): number {
  logger.info(`spider-forge v${VERSION}`);
  logger.info(`Node.js ${process.version} on ${process.platform}/${process.arch}`);
  logger.info(`Working directory: ${process.cwd()}`);
  return 0;
}

async function main(): Promise<void> {
  const logger = new Logger({ prefix: 'spider-forge' });
  const command = process.argv[2] ?? 'help';

  let exitCode = 0;
  switch (command) {
    case 'doctor':
      exitCode = await handleDoctor(logger);
      break;
    case 'bench':
      exitCode = await handleBench(logger);
      break;
    case 'info':
      exitCode = handleInfo(logger);
      break;
    case 'help':
    case '--help':
    case '-h':
      printHelp();
      break;
    default:
      logger.error(`Unknown command: ${command}`);
      printHelp();
      exitCode = 1;
      break;
  }

  process.exitCode = exitCode;
}

await main();
