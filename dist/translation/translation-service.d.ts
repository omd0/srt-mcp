/**
 * Translation service interface and implementations
 */
import { TranslationRequest, TranslationResult } from '../types/srt.js';
/**
 * Abstract translation service interface
 */
export interface TranslationService {
    translate(request: TranslationRequest): Promise<TranslationResult>;
    translateBatch(requests: TranslationRequest[]): Promise<TranslationResult[]>;
}
/**
 * Mock translation service for development and testing
 */
export declare class MockTranslationService implements TranslationService {
    translate(request: TranslationRequest): Promise<TranslationResult>;
    translateBatch(requests: TranslationRequest[]): Promise<TranslationResult[]>;
}
/**
 * Context-aware translation service wrapper
 */
export declare class ContextAwareTranslationService implements TranslationService {
    private baseService;
    constructor(baseService: TranslationService);
    translate(request: TranslationRequest): Promise<TranslationResult>;
    translateBatch(requests: TranslationRequest[]): Promise<TranslationResult[]>;
    /**
     * Enhance translation request with conversation context
     */
    private enhanceRequestWithContext;
    /**
     * Build context prefix for translation
     */
    private buildContextPrefix;
    /**
     * Post-process translation result
     */
    private postProcessResult;
    /**
     * Group translation requests by conversation
     */
    private groupByConversation;
    /**
     * Translate a group of requests from the same conversation
     */
    private translateConversationGroup;
}
/**
 * Chat-based AI translation service that uses the current AI assistant
 */
export declare class ChatAITranslationService implements TranslationService {
    private translationQueue;
    private isProcessing;
    translate(request: TranslationRequest): Promise<TranslationResult>;
    translateBatch(requests: TranslationRequest[]): Promise<TranslationResult[]>;
}
/**
 * Translation service factory
 */
export declare class TranslationServiceFactory {
    static createMockService(): TranslationService;
    static createContextAwareService(baseService: TranslationService): TranslationService;
    static createAIService(provider: 'openai' | 'google' | 'azure' | 'deepl', apiKey: string, baseUrl?: string): TranslationService;
    static createChatAIService(): TranslationService;
    static createService(type?: 'mock' | 'context-aware' | 'ai' | 'chat-ai', provider?: 'openai' | 'google' | 'azure' | 'deepl', apiKey?: string): TranslationService;
}
//# sourceMappingURL=translation-service.d.ts.map