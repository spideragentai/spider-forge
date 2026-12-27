import { describe, expect, it } from 'vitest';
import {
  err,
  flatMapResult,
  mapResult,
  ok,
  parseMajorVersion,
  runDoctor,
  runTasks,
  tryCatch,
  unwrapOr,
} from '../src/index.js';

describe('Result utilities', () => {
  it('maps and unwraps ok values', () => {
    const base = ok(21);
    const doubled = mapResult(base, (n) => n * 2);
    expect(doubled).toEqual({ ok: true, value: 42 });
    expect(unwrapOr(doubled, 0)).toBe(42);
  });

  it('short-circuits on err values', () => {
    const failure = err('boom');
    const chained = flatMapResult(failure, () => ok(10));
    expect(chained).toEqual({ ok: false, error: 'boom' });
    expect(unwrapOr(chained, 99)).toBe(99);
  });

  it('captures thrown errors in tryCatch', async () => {
    const passed = await tryCatch(async () => 'done');
    const failed = await tryCatch(async () => {
      throw new Error('async failure');
    });

    expect(passed).toEqual({ ok: true, value: 'done' });
    expect(failed.ok).toBe(false);
    if (!failed.ok) {
      expect(failed.error.message).toBe('async failure');
    }
  });
});

describe('runTasks', () => {
  it('executes tasks with bounded concurrency and aggregates results', async () => {
    const summary = await runTasks(
      [
        { name: 'one', run: () => 1 },
        {
          name: 'two',
          run: () => {
            throw new Error('task failed');
          },
        },
        { name: 'three', run: async () => 3 },
      ],
      2,
    );

    expect(summary.passed).toBe(2);
    expect(summary.failed).toBe(1);
    expect(summary.reports).toHaveLength(3);
    expect(summary.reports[0]?.result).toEqual({ ok: true, value: 1 });
    expect(summary.reports[1]?.result.ok).toBe(false);
    expect(summary.reports[2]?.result).toEqual({ ok: true, value: 3 });
  });
});

describe('doctor', () => {
  it('parses Node.js major versions safely', () => {
    expect(parseMajorVersion('v22.10.0')).toBe(22);
    expect(parseMajorVersion('20.0.0')).toBe(20);
    expect(parseMajorVersion('invalid')).toBe(0);
  });

  it('detects project health in repository root', () => {
    const report = runDoctor(process.cwd());
    expect(report.checks.length).toBeGreaterThanOrEqual(4);
    expect(report.healthy).toBe(true);
  });
});
