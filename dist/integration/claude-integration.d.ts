/**
 * Claude-specific integration for SRT chunking functions
 * Leverages Claude's Todo tool for progress tracking and task management
 */
import { SRTSubtitle, SRTChunk } from '../types/srt.js';
import { AIModelIntegration, AIModelConfig, ChunkingIntegrationOptions } from './ai-model-integration.js';
/**
 * Claude-specific configuration
 */
export interface ClaudeConfig extends AIModelConfig {
    modelType: 'claude';
    supportsTodoTool: true;
    maxContextSize: 200000;
    chunkSizeLimit: 15;
    processingStrategy: 'sequential' | 'parallel' | 'batch';
    contextOptimization: true;
    claudeSpecific: {
        useAnthropicFormat: boolean;
        enableReasoning: boolean;
        maxTokensPerRequest: number;
        temperature: number;
    };
}
/**
 * Claude Todo Tool Integration
 */
export declare class ClaudeTodoIntegration {
    private todos;
    private todoCounter;
    /**
     * Create todo list for Claude processing
     */
    createTodoList(todos: any[]): Promise<string>;
    /**
     * Update todo status (Claude-compatible)
     */
    updateTodoStatus(todoId: string, status: string): Promise<boolean>;
    /**
     * Get todo list for Claude
     */
    getTodoList(): Promise<any[]>;
    /**
     * Mark todo as complete
     */
    markTodoComplete(todoId: string): Promise<boolean>;
    /**
     * Get todo by ID
     */
    getTodoById(todoId: string): Promise<any | null>;
}
/**
 * Claude-specific SRT processing integration
 */
export declare class ClaudeSRTIntegration extends AIModelIntegration {
    private claudeConfig;
    private claudeTodoIntegration;
    constructor(config: ClaudeConfig, options: ChunkingIntegrationOptions);
    /**
     * Process SRT with Claude-specific optimizations
     */
    processSRTWithClaude(subtitles: SRTSubtitle[], processingType: 'translation' | 'analysis' | 'conversation-detection', claudeOptions?: {
        useReasoning?: boolean;
        temperature?: number;
        maxTokens?: number;
    }): Promise<ClaudeProcessingResult>;
    /**
     * Create Claude-specific todos
     */
    private createClaudeTodos;
    /**
     * Detect conversations optimized for Claude
     */
    private detectConversationsForClaude;
    /**
     * Create Claude-specific processing plan
     */
    private createClaudeProcessingPlan;
    /**
     * Execute Claude processing with Todo tool integration
     */
    private executeClaudeProcessing;
    /**
     * Process individual chunk with Claude
     */
    private processChunkWithClaude;
    /**
     * Simulate Claude processing (replace with actual Claude API integration)
     */
    private simulateClaudeProcessing;
    /**
     * Determine Claude processing strategy
     */
    private determineClaudeStrategy;
    /**
     * Check if Claude reasoning is required
     */
    private requiresClaudeReasoning;
    /**
     * Calculate Claude-specific priority
     */
    private calculateClaudePriority;
    /**
     * Assess complexity for Claude processing
     */
    private assessClaudeComplexity;
    /**
     * Estimate Claude tokens for chunk
     */
    private estimateClaudeTokens;
    /**
     * Generate Claude instructions for chunk
     */
    private generateClaudeInstructions;
    /**
     * Generate Claude reasoning steps
     */
    private generateClaudeReasoningSteps;
    /**
     * Estimate Claude processing time
     */
    private estimateClaudeProcessingTime;
    /**
     * Generate Claude reasoning for chunks
     */
    private generateClaudeReasoning;
    /**
     * Generate Claude reasoning for specific chunk
     */
    private generateClaudeReasoningForChunk;
    /**
     * Calculate Claude quality score
     */
    private calculateClaudeQualityScore;
    /**
     * Calculate chunk quality score
     */
    private calculateChunkQualityScore;
    /**
     * Get Claude error context
     */
    private getClaudeErrorContext;
    /**
     * Handle Claude-specific errors
     */
    private handleClaudeError;
    /**
     * Generate Claude metadata
     */
    private generateClaudeMetadata;
    /**
     * Calculate Claude processing efficiency
     */
    private calculateClaudeEfficiency;
}
/**
 * Claude-specific types
 */
export interface ClaudeProcessingResult {
    success: boolean;
    chunks: SRTChunk[];
    claudePlan: ClaudeProcessingPlan;
    results: ClaudeProcessingResults;
    claudeTodos: any[];
    claudeMetadata: ClaudeMetadata;
    reasoning?: ClaudeReasoning;
}
export interface ClaudeProcessingPlan {
    totalChunks: number;
    claudeStrategy: 'sequential' | 'parallel' | 'batch';
    reasoningRequired: boolean;
    chunks: ClaudeChunkPlan[];
    estimatedClaudeTime: number;
    contextOptimization: boolean;
    claudeSpecific: {
        useAnthropicFormat: boolean;
        enableReasoning: boolean;
        maxTokensPerRequest: number;
        temperature: number;
    };
}
export interface ClaudeChunkPlan {
    chunkId: string;
    index: number;
    claudePriority: 'low' | 'medium' | 'high';
    estimatedTokens: number;
    claudeInstructions: string[];
    reasoningSteps: string[];
}
export interface ClaudeProcessingResults {
    processedChunks: ClaudeChunkResult[];
    claudeResponses: ClaudeResponse[];
    reasoning: ClaudeChunkReasoning[];
    errors: ClaudeError[];
    warnings: ClaudeWarning[];
    totalProcessingTime: number;
    claudeMetrics: ClaudeMetrics;
}
export interface ClaudeChunkResult {
    chunkId: string;
    claudeResponse: ClaudeResponse;
    reasoning?: ClaudeChunkReasoning;
    tokensUsed: number;
    reasoningSteps: number;
    processingTime: number;
    qualityScore: number;
}
export interface ClaudeResponse {
    content: string;
    reasoning?: string;
    confidence: number;
    tokensUsed: number;
    processingTime: number;
}
export interface ClaudeChunkReasoning {
    chunkId: string;
    reasoning: string;
    steps: string[];
    confidence: number;
    insights: string[];
}
export interface ClaudeReasoning {
    overallStrategy: string;
    keyInsights: string[];
    reasoningSteps: string[];
    confidence: number;
}
export interface ClaudeError {
    chunkId: string;
    error: string;
    claudeContext: string;
}
export interface ClaudeWarning {
    chunkId: string;
    warning: string;
    claudeContext: string;
}
export interface ClaudeMetrics {
    totalTokensUsed: number;
    averageTokensPerChunk: number;
    reasoningSteps: number;
    qualityScore: number;
}
export interface ClaudeMetadata {
    totalChunks: number;
    processedChunks: number;
    claudeMetrics: ClaudeMetrics;
    reasoningApplied: boolean;
    qualityScore: number;
    claudeConfig: ClaudeConfig;
    processingEfficiency: number;
}
//# sourceMappingURL=claude-integration.d.ts.map