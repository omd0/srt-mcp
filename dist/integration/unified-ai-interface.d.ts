/**
 * Unified AI Interface for SRT Chunking Functions
 * Provides a single interface that works with Claude, GPT, Gemini, and other AI models
 */
import { SRTSubtitle, SRTChunk } from '../types/srt.js';
/**
 * Supported AI Models
 */
export type SupportedAIModel = 'claude' | 'gpt' | 'gemini' | 'generic';
/**
 * AI Model Capabilities
 */
export interface AIModelCapabilities {
    supportsTodoTool: boolean;
    maxContextSize: number;
    supportsFunctionCalling: boolean;
    supportsStreaming: boolean;
    supportsMultimodal: boolean;
    supportsReasoning: boolean;
    maxTokensPerRequest: number;
    temperature: number;
    processingStrategy: 'sequential' | 'parallel' | 'batch';
}
/**
 * AI Model Configuration
 */
export interface UnifiedAIConfig {
    modelType: SupportedAIModel;
    capabilities: AIModelCapabilities;
    chunkingOptions: {
        boundaryThreshold: number;
        maxChunkSize: number;
        minChunkSize: number;
        enableSemanticAnalysis: boolean;
        enableSpeakerDiarization: boolean;
    };
    contextOptimization: {
        enabled: boolean;
        maxContextSize: number;
        chunkSizeLimit: number;
        contextManagement: 'aggressive' | 'conservative' | 'balanced';
    };
    todoIntegration: {
        enabled: boolean;
        progressTracking: boolean;
        detailedLogging: boolean;
    };
}
/**
 * Processing Request
 */
export interface ProcessingRequest {
    subtitles: SRTSubtitle[];
    processingType: 'translation' | 'analysis' | 'conversation-detection';
    targetLanguage?: string;
    sourceLanguage?: string;
    options?: {
        useReasoning?: boolean;
        temperature?: number;
        maxTokens?: number;
        preserveFormatting?: boolean;
        contextOptimization?: boolean;
    };
}
/**
 * Processing Result
 */
export interface UnifiedProcessingResult {
    success: boolean;
    modelType: SupportedAIModel;
    chunks: SRTChunk[];
    results: any[];
    todoList?: any[];
    metadata: ProcessingMetadata;
    errors: ProcessingError[];
    warnings: ProcessingWarning[];
    processingTime: number;
}
/**
 * Processing Metadata
 */
export interface ProcessingMetadata {
    totalChunks: number;
    processedChunks: number;
    totalSubtitles: number;
    totalDuration: number;
    contextEfficiency: number;
    modelCapabilities: AIModelCapabilities;
    chunkingStrategy: string;
    contextOptimization: boolean;
    todoIntegration: boolean;
}
/**
 * Processing Error
 */
export interface ProcessingError {
    chunkId?: string;
    error: string;
    context?: string;
    retryable: boolean;
    timestamp: Date;
}
/**
 * Processing Warning
 */
export interface ProcessingWarning {
    chunkId?: string;
    warning: string;
    context?: string;
    timestamp: Date;
}
/**
 * Unified AI Interface
 */
export declare class UnifiedAIInterface {
    private config;
    private todoManager?;
    private modelIntegration;
    constructor(config: UnifiedAIConfig);
    /**
     * Process SRT with unified AI interface
     */
    processSRT(request: ProcessingRequest): Promise<UnifiedProcessingResult>;
    /**
     * Detect conversations with model-optimized parameters
     */
    private detectConversationsOptimized;
    /**
     * Get optimized chunking options based on model capabilities
     */
    private getOptimizedChunkingOptions;
    /**
     * Optimize chunks for AI model context
     */
    private optimizeChunksForModel;
    /**
     * Calculate chunk context size
     */
    private calculateChunkContextSize;
    /**
     * Split chunk for model context limits
     */
    private splitChunkForModel;
    /**
     * Process chunks with AI model
     */
    private processChunksWithModel;
    /**
     * Process chunks sequentially
     */
    private processSequentially;
    /**
     * Process chunks in parallel
     */
    private processInParallel;
    /**
     * Process chunks in batches
     */
    private processInBatches;
    /**
     * Process individual chunk with model
     */
    private processChunkWithModel;
    /**
     * Process batch with model
     */
    private processBatchWithModel;
    /**
     * Simulate chunk processing (replace with actual AI model integration)
     */
    private simulateChunkProcessing;
    /**
     * Calculate optimal batch size
     */
    private calculateOptimalBatchSize;
    /**
     * Create batches from chunks
     */
    private createBatches;
    /**
     * Update processing todos
     */
    private updateProcessingTodos;
    /**
     * Generate processing metadata
     */
    private generateProcessingMetadata;
    /**
     * Calculate total duration
     */
    private calculateTotalDuration;
    /**
     * Calculate context efficiency
     */
    private calculateContextEfficiency;
    /**
     * Create model-specific integration
     */
    private createModelIntegration;
    /**
     * Create Claude integration
     */
    private createClaudeIntegration;
    /**
     * Create GPT integration
     */
    private createGPTIntegration;
    /**
     * Create Gemini integration
     */
    private createGeminiIntegration;
    /**
     * Create generic integration
     */
    private createGenericIntegration;
}
/**
 * Unified AI Interface Factory
 */
export declare class UnifiedAIFactory {
    /**
     * Create Claude configuration
     */
    static createClaudeConfig(): UnifiedAIConfig;
    /**
     * Create GPT configuration
     */
    static createGPTConfig(): UnifiedAIConfig;
    /**
     * Create Gemini configuration
     */
    static createGeminiConfig(): UnifiedAIConfig;
    /**
     * Create generic configuration
     */
    static createGenericConfig(): UnifiedAIConfig;
    /**
     * Create unified AI interface
     */
    static createUnifiedAI(modelType: SupportedAIModel): UnifiedAIInterface;
}
//# sourceMappingURL=unified-ai-interface.d.ts.map