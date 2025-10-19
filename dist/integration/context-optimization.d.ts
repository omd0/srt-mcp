/**
 * AI Context Optimization for SRT Chunking Functions
 * Advanced context management for different AI models with intelligent chunking
 */
import { SRTChunk } from '../types/srt.js';
/**
 * Context Optimization Strategy
 */
export type ContextOptimizationStrategy = 'aggressive' | 'conservative' | 'balanced' | 'adaptive' | 'model-specific';
/**
 * Context Optimization Configuration
 */
export interface ContextOptimizationConfig {
    strategy: ContextOptimizationStrategy;
    maxContextSize: number;
    chunkSizeLimit: number;
    contextManagement: 'aggressive' | 'conservative' | 'balanced';
    enableSemanticChunking: boolean;
    enableSpeakerAwareChunking: boolean;
    enableComplexityBasedChunking: boolean;
    enableTimingBasedChunking: boolean;
    modelSpecific: {
        claude: ClaudeContextConfig;
        gpt: GPTContextConfig;
        gemini: GeminiContextConfig;
        generic: GenericContextConfig;
    };
}
/**
 * Model-specific context configurations
 */
export interface ClaudeContextConfig {
    maxContextSize: 200000;
    optimalChunkSize: 8;
    contextOverhead: 1000;
    reasoningTokens: 500;
    responseTokens: 1000;
    safetyMargin: 0.8;
}
export interface GPTContextConfig {
    maxContextSize: 128000;
    optimalChunkSize: 12;
    contextOverhead: 800;
    reasoningTokens: 0;
    responseTokens: 2000;
    safetyMargin: 0.85;
}
export interface GeminiContextConfig {
    maxContextSize: 1000000;
    optimalChunkSize: 20;
    contextOverhead: 500;
    reasoningTokens: 1000;
    responseTokens: 3000;
    safetyMargin: 0.9;
}
export interface GenericContextConfig {
    maxContextSize: 50000;
    optimalChunkSize: 5;
    contextOverhead: 2000;
    reasoningTokens: 0;
    responseTokens: 500;
    safetyMargin: 0.7;
}
/**
 * Context Analysis Result
 */
export interface ContextAnalysisResult {
    totalContextSize: number;
    availableContext: number;
    contextEfficiency: number;
    chunkCount: number;
    averageChunkSize: number;
    largestChunk: number;
    smallestChunk: number;
    contextDistribution: ContextDistribution;
    optimizationSuggestions: OptimizationSuggestion[];
    complexityScore: number;
    speakerConsistency: number;
    topicCoherence: number;
}
/**
 * Context Distribution
 */
export interface ContextDistribution {
    underLimit: number;
    atLimit: number;
    overLimit: number;
    severelyOverLimit: number;
}
/**
 * Optimization Suggestion
 */
export interface OptimizationSuggestion {
    type: 'split' | 'merge' | 'reorder' | 'compress';
    priority: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    expectedImprovement: number;
    affectedChunks: string[];
    implementation: string[];
}
/**
 * Optimized Chunk Result
 */
export interface OptimizedChunkResult {
    originalChunks: SRTChunk[];
    optimizedChunks: SRTChunk[];
    contextAnalysis: ContextAnalysisResult;
    optimizationApplied: OptimizationApplied[];
    performanceMetrics: PerformanceMetrics;
}
/**
 * Optimization Applied
 */
export interface OptimizationApplied {
    type: string;
    description: string;
    chunksAffected: number;
    contextSaved: number;
    qualityImpact: 'none' | 'minimal' | 'moderate' | 'significant';
}
/**
 * Performance Metrics
 */
export interface PerformanceMetrics {
    totalProcessingTime: number;
    contextEfficiency: number;
    chunkingQuality: number;
    speakerConsistency: number;
    topicCoherence: number;
    overallScore: number;
}
/**
 * AI Context Optimizer
 */
export declare class AIContextOptimizer {
    private config;
    private modelType;
    constructor(config: ContextOptimizationConfig, modelType: string);
    /**
     * Optimize chunks for AI context
     */
    optimizeChunksForAI(chunks: SRTChunk[], processingType: 'translation' | 'analysis' | 'conversation-detection'): Promise<OptimizedChunkResult>;
    /**
     * Analyze context usage across chunks
     */
    private analyzeContextUsage;
    /**
     * Calculate chunk context size
     */
    private calculateChunkContextSize;
    /**
     * Calculate context distribution
     */
    private calculateContextDistribution;
    /**
     * Generate optimization suggestions
     */
    private generateOptimizationSuggestions;
    /**
     * Apply optimizations to chunks
     */
    private applyOptimizations;
    /**
     * Apply split optimization
     */
    private applySplitOptimization;
    /**
     * Apply merge optimization
     */
    private applyMergeOptimization;
    /**
     * Apply compression optimization
     */
    private applyCompressionOptimization;
    /**
     * Apply reorder optimization
     */
    private applyReorderOptimization;
    /**
     * Split chunk for context limits
     */
    private splitChunkForContext;
    /**
     * Merge chunks for context optimization
     */
    private mergeChunksForContext;
    /**
     * Compress chunk for context
     */
    private compressChunkForContext;
    /**
     * Validate optimizations
     */
    private validateOptimizations;
    /**
     * Calculate performance metrics
     */
    private calculatePerformanceMetrics;
    /**
     * Calculate chunking quality
     */
    private calculateChunkingQuality;
    /**
     * Calculate complexity score
     */
    private calculateComplexityScore;
    /**
     * Calculate chunk complexity
     */
    private calculateChunkComplexity;
    /**
     * Calculate speaker consistency
     */
    private calculateSpeakerConsistency;
    /**
     * Calculate topic coherence
     */
    private calculateTopicCoherence;
    /**
     * Extract keywords from chunk
     */
    private extractKeywords;
    /**
     * Calculate keyword overlap
     */
    private calculateKeywordOverlap;
    /**
     * Check timing consistency
     */
    private checkTimingConsistency;
    /**
     * Check semantic coherence
     */
    private checkSemanticCoherence;
    /**
     * Calculate text similarity
     */
    private calculateTextSimilarity;
    /**
     * Get model-specific configuration
     */
    private getModelConfig;
}
/**
 * Context Optimization Factory
 */
export declare class ContextOptimizationFactory {
    /**
     * Create context optimizer for specific model
     */
    static createOptimizer(modelType: string): AIContextOptimizer;
    /**
     * Get default configuration
     */
    private static getDefaultConfig;
}
//# sourceMappingURL=context-optimization.d.ts.map