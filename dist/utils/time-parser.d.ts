/**
 * SRT time format parsing and manipulation utilities
 */
import { SRTTime } from '../types/srt.js';
/**
 * Parse SRT time format (HH:MM:SS,mmm) to SRTTime object
 */
export declare function parseSRTTime(timeString: string): SRTTime;
/**
 * Convert SRTTime object to SRT time format string
 */
export declare function formatSRTTime(time: SRTTime): string;
/**
 * Convert SRTTime to milliseconds for calculations
 */
export declare function timeToMilliseconds(time: SRTTime): number;
/**
 * Convert milliseconds to SRTTime
 */
export declare function millisecondsToTime(ms: number): SRTTime;
/**
 * Validate that end time is after start time
 */
export declare function validateTimeSequence(startTime: SRTTime, endTime: SRTTime): boolean;
/**
 * Calculate duration between two times
 */
export declare function calculateDuration(startTime: SRTTime, endTime: SRTTime): SRTTime;
/**
 * Add time offset to SRTTime
 */
export declare function addTimeOffset(time: SRTTime, offsetMs: number): SRTTime;
/**
 * Parse SRT time range (start --> end)
 */
export declare function parseSRTTimeRange(timeRange: string): {
    start: SRTTime;
    end: SRTTime;
};
/**
 * Format SRT time range
 */
export declare function formatSRTTimeRange(start: SRTTime, end: SRTTime): string;
//# sourceMappingURL=time-parser.d.ts.map