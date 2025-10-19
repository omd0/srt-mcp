/**
 * AI Model Integration for SRT Chunking Functions
 * Provides unified interface for Claude, GPT, and other AI models with Todo tool support
 */
import { SRTSubtitle, SRTChunk } from '../types/srt.js';
/**
 * AI Model Types
 */
export type AIModelType = 'claude' | 'gpt' | 'gemini' | 'generic';
/**
 * Todo Tool Integration Interface
 */
export interface TodoToolIntegration {
    createTodoList(todos: TodoItem[]): Promise<string>;
    updateTodoStatus(todoId: string, status: TodoStatus): Promise<boolean>;
    getTodoList(): Promise<TodoItem[]>;
    markTodoComplete(todoId: string): Promise<boolean>;
}
/**
 * Todo Item Structure
 */
export interface TodoItem {
    id: string;
    content: string;
    status: TodoStatus;
    priority: 'low' | 'medium' | 'high';
    category: string;
    metadata?: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
}
/**
 * Todo Status
 */
export type TodoStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
/**
 * AI Model Configuration
 */
export interface AIModelConfig {
    modelType: AIModelType;
    supportsTodoTool: boolean;
    maxContextSize: number;
    chunkSizeLimit: number;
    processingStrategy: 'sequential' | 'parallel' | 'batch';
    contextOptimization: boolean;
}
/**
 * Chunking Integration Options
 */
export interface ChunkingIntegrationOptions {
    modelConfig: AIModelConfig;
    chunkingStrategy: 'conversation-aware' | 'size-based' | 'hybrid';
    contextManagement: 'aggressive' | 'conservative' | 'balanced';
    todoIntegration: boolean;
    progressTracking: boolean;
}
/**
 * AI Model Integration Manager
 */
export declare class AIModelIntegration {
    private modelConfig;
    private todoIntegration?;
    private chunkingOptions;
    constructor(config: AIModelConfig, options: ChunkingIntegrationOptions);
    /**
     * Create Todo Integration based on model type
     */
    private createTodoIntegration;
    /**
     * Process SRT file with AI model integration
     */
    processSRTWithAI(subtitles: SRTSubtitle[], processingType: 'translation' | 'analysis' | 'conversation-detection'): Promise<ProcessingResult>;
    /**
     * Detect conversations with AI-optimized parameters
     */
    private detectConversationsWithAI;
    /**
     * Get AI-optimized chunking options based on model capabilities
     */
    private getAIOptimizedChunkingOptions;
    /**
     * Create processing todos for tracking
     */
    private createProcessingTodos;
    /**
     * Create processing plan based on chunks
     */
    private createProcessingPlan;
    /**
     * Execute processing with progress tracking
     */
    private executeProcessingWithTracking;
    /**
     * Process chunks sequentially
     */
    private processSequentially;
    /**
     * Process chunks in parallel (with context limits)
     */
    private processInParallel;
    /**
     * Process chunks in batches
     */
    private processInBatches;
    /**
     * Process individual chunk
     */
    private processChunk;
    /**
     * Simulate chunk processing (replace with actual AI model integration)
     */
    private simulateChunkProcessing;
    /**
     * Calculate chunk priority
     */
    private calculateChunkPriority;
    /**
     * Calculate chunk context size
     */
    private calculateChunkContextSize;
    /**
     * Generate processing steps for chunk
     */
    private generateProcessingSteps;
    /**
     * Estimate processing duration
     */
    private estimateProcessingDuration;
    /**
     * Calculate optimal batch size
     */
    private calculateOptimalBatchSize;
    /**
     * Create batches from chunks
     */
    private createBatches;
    /**
     * Process batch of chunks
     */
    private processBatch;
    /**
     * Update todo status
     */
    private updateTodoStatus;
    /**
     * Handle processing errors
     */
    private handleProcessingError;
    /**
     * Generate processing metadata
     */
    private generateProcessingMetadata;
    /**
     * Calculate context efficiency
     */
    private calculateContextEfficiency;
}
/**
 * Processing Result Types
 */
export interface ProcessingResult {
    success: boolean;
    chunks: SRTChunk[];
    processingPlan: ProcessingPlan;
    results: ProcessingResults;
    todoList: TodoItem[];
    metadata: ProcessingMetadata;
}
export interface ProcessingPlan {
    totalChunks: number;
    processingStrategy: 'sequential' | 'parallel' | 'batch';
    chunks: ChunkPlan[];
    estimatedDuration: number;
    contextOptimization: boolean;
}
export interface ChunkPlan {
    chunkId: string;
    index: number;
    priority: 'low' | 'medium' | 'high';
    estimatedContextSize: number;
    processingSteps: string[];
}
export interface ProcessingResults {
    processedChunks: ChunkProcessingResult[];
    errors: ProcessingError[];
    warnings: ProcessingWarning[];
    totalProcessingTime: number;
    contextUsage: ContextUsage[];
}
export interface ChunkProcessingResult {
    chunkId: string;
    result: any;
    processingTime: number;
    contextSize: number;
}
export interface ProcessingError {
    chunkId: string;
    error: string;
}
export interface ProcessingWarning {
    chunkId: string;
    warning: string;
}
export interface ContextUsage {
    chunkId: string;
    contextSize: number;
    processingTime: number;
}
export interface ProcessingMetadata {
    totalChunks: number;
    processedChunks: number;
    errorCount: number;
    warningCount: number;
    totalProcessingTime: number;
    averageChunkSize: number;
    contextEfficiency: number;
    modelCapabilities: AIModelConfig;
}
export interface BatchProcessingResult {
    processedChunks: ChunkProcessingResult[];
    errors: ProcessingError[];
}
//# sourceMappingURL=ai-model-integration.d.ts.map