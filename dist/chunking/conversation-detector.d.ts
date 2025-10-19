/**
 * Advanced conversation detection and context analysis for SRT files
 * Implements multiple algorithms for robust conversation boundary detection
 */
import { SRTSubtitle, SRTChunk } from '../types/srt.js';
/**
 * Advanced conversation detection with multiple algorithms
 * Returns only the first chunk with instructions to call subsequent chunks
 */
export declare function detectConversations(subtitles: SRTSubtitle[]): SRTChunk[];
/**
 * Get specific chunk by index (for subsequent chunk retrieval)
 */
export declare function getNextChunk(chunkIndex: number, subtitles: SRTSubtitle[]): SRTChunk | null;
/**
 * Advanced conversation detection with configurable parameters
 */
export declare function detectConversationsAdvanced(subtitles: SRTSubtitle[], options?: {
    boundaryThreshold?: number;
    maxChunkSize?: number;
    minChunkSize?: number;
    enableSemanticAnalysis?: boolean;
    enableSpeakerDiarization?: boolean;
}): SRTChunk[];
/**
 * Merge chunks with similar context (legacy function for backward compatibility)
 */
export declare function mergeSimilarChunks(chunks: SRTChunk[]): SRTChunk[];
//# sourceMappingURL=conversation-detector.d.ts.map