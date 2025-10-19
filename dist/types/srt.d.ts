/**
 * Core types for SRT subtitle processing
 */
export interface SRTTime {
    hours: number;
    minutes: number;
    seconds: number;
    milliseconds: number;
}
export interface SRTSubtitle {
    index: number;
    startTime: SRTTime;
    endTime: SRTTime;
    text: string;
    rawText: string;
}
export interface SRTFile {
    subtitles: SRTSubtitle[];
    metadata?: {
        title?: string;
        author?: string;
        description?: string;
    };
}
export interface SRTChunk {
    id: string;
    startIndex: number;
    endIndex: number;
    subtitles: SRTSubtitle[];
    context?: ConversationContext;
}
export interface ConversationContext {
    speaker?: string;
    conversationId: string;
    previousContext?: string;
    nextContext?: string;
    isSplitChunk?: boolean;
    originalChunkId?: string;
    partNumber?: number;
    totalParts?: number;
    isMergedChunk?: boolean;
    originalChunkIds?: string[];
    isCompressed?: boolean;
    compressionApplied?: boolean;
    totalChunks?: number;
    currentChunk?: number;
    hasMoreChunks?: boolean;
    instructionText?: string;
}
export interface StyleTag {
    tag: string;
    attributes?: Record<string, string>;
    content: string;
    position: number;
}
export interface SRTProcessingOptions {
    preserveTiming: boolean;
    preserveFormatting: boolean;
    chunkSize?: number;
    conversationDetection: boolean;
}
export interface TranslationRequest {
    text: string;
    targetLanguage: string;
    sourceLanguage?: string;
    context?: ConversationContext;
    preserveTags: boolean;
}
export interface TranslationResult {
    translatedText: string;
    confidence?: number;
    sourceLanguage?: string;
    targetLanguage: string;
}
export interface SRTValidationError {
    line: number;
    message: string;
    type: 'timing' | 'format' | 'content' | 'tag';
}
export interface SRTProcessingResult {
    success: boolean;
    file?: SRTFile;
    chunks?: SRTChunk[];
    errors?: SRTValidationError[];
    warnings?: string[];
}
//# sourceMappingURL=srt.d.ts.map