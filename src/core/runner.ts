import { performance } from 'node:perf_hooks';
import { type Result, err, ok } from './result.js';

export interface TaskDefinition<T> {
  readonly name: string;
  readonly run: () => Promise<T> | T;
}

export interface TaskReport<T> {
  readonly name: string;
  readonly durationMs: number;
  readonly result: Result<T, Error>;
}

export interface PipelineSummary<T> {
  readonly reports: readonly TaskReport<T>[];
  readonly totalDurationMs: number;
  readonly passed: number;
  readonly failed: number;
}

export async function runTasks<T>(
  tasks: readonly TaskDefinition<T>[],
  concurrency = 4,
): Promise<PipelineSummary<T>> {
  const safeConcurrency = Math.max(1, Math.floor(concurrency));
  const reports: TaskReport<T>[] = new Array(tasks.length);
  let cursor = 0;

  const pipelineStart = performance.now();

  async function worker(): Promise<void> {
    while (cursor < tasks.length) {
      const index = cursor;
      cursor += 1;
      const task = tasks[index];
      if (!task) {
        continue;
      }

      const start = performance.now();
      let result: Result<T, Error>;
      try {
        const value = await task.run();
        result = ok(value);
      } catch (error) {
        result = err(error instanceof Error ? error : new Error(String(error)));
      }
      const durationMs = Math.round((performance.now() - start) * 100) / 100;

      reports[index] = {
        name: task.name,
        durationMs,
        result,
      };
    }
  }

  const workerCount = Math.min(safeConcurrency, Math.max(1, tasks.length));
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  const totalDurationMs = Math.round((performance.now() - pipelineStart) * 100) / 100;
  let passed = 0;
  let failed = 0;

  for (const report of reports) {
    if (report.result.ok) {
      passed += 1;
    } else {
      failed += 1;
    }
  }

  return {
    reports,
    totalDurationMs,
    passed,
    failed,
  };
}
