export { runDoctor, parseMajorVersion } from './core/doctor.js';
export type { DiagnosticCheck, DoctorReport } from './core/doctor.js';
export { Logger } from './core/logger.js';
export type { LogLevel, LoggerOptions } from './core/logger.js';
export { err, flatMapResult, mapResult, ok, tryCatch, unwrapOr } from './core/result.js';
export type { Result } from './core/result.js';
export { runTasks } from './core/runner.js';
export type { PipelineSummary, TaskDefinition, TaskReport } from './core/runner.js';
