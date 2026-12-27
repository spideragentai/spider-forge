import { existsSync } from 'node:fs';
import { join } from 'node:path';

export interface DiagnosticCheck {
  readonly name: string;
  readonly ok: boolean;
  readonly detail: string;
}

export interface DoctorReport {
  readonly nodeVersion: string;
  readonly platform: string;
  readonly cwd: string;
  readonly checks: readonly DiagnosticCheck[];
  readonly healthy: boolean;
}

export function parseMajorVersion(version: string): number {
  const cleaned = version.startsWith('v') ? version.slice(1) : version;
  const major = Number.parseInt(cleaned.split('.')[0] ?? '0', 10);
  return Number.isNaN(major) ? 0 : major;
}

export function runDoctor(cwd = process.cwd()): DoctorReport {
  const nodeVersion = process.version;
  const major = parseMajorVersion(nodeVersion);

  const checks: DiagnosticCheck[] = [
    {
      name: 'Node.js >= 20',
      ok: major >= 20,
      detail: nodeVersion,
    },
    {
      name: 'package.json present',
      ok: existsSync(join(cwd, 'package.json')),
      detail: join(cwd, 'package.json'),
    },
    {
      name: 'tsconfig.json present',
      ok: existsSync(join(cwd, 'tsconfig.json')),
      detail: join(cwd, 'tsconfig.json'),
    },
    {
      name: 'biome.json present',
      ok: existsSync(join(cwd, 'biome.json')),
      detail: join(cwd, 'biome.json'),
    },
  ];

  return {
    nodeVersion,
    platform: `${process.platform}/${process.arch}`,
    cwd,
    checks,
    healthy: checks.every((check) => check.ok),
  };
}
