/**
 * Translation service interface and implementations
 */
import { preserveStyleTags } from '../utils/style-tags.js';
/**
 * Mock translation service for development and testing
 */
export class MockTranslationService {
    async translate(request) {
        // Simulate translation delay
        await new Promise(resolve => setTimeout(resolve, 100));
        // Mock translation - just add language prefix
        const translatedText = request.preserveTags
            ? preserveStyleTags(request.text, `[${request.targetLanguage}] ${request.text}`)
            : `[${request.targetLanguage}] ${request.text}`;
        return {
            translatedText,
            confidence: 0.85,
            sourceLanguage: request.sourceLanguage || 'auto',
            targetLanguage: request.targetLanguage
        };
    }
    async translateBatch(requests) {
        const results = [];
        for (const request of requests) {
            const result = await this.translate(request);
            results.push(result);
        }
        return results;
    }
}
/**
 * Context-aware translation service wrapper
 */
export class ContextAwareTranslationService {
    baseService;
    constructor(baseService) {
        this.baseService = baseService;
    }
    async translate(request) {
        // Enhance request with context
        const enhancedRequest = this.enhanceRequestWithContext(request);
        // Translate with context
        const result = await this.baseService.translate(enhancedRequest);
        // Post-process result to maintain consistency
        return this.postProcessResult(result, request);
    }
    async translateBatch(requests) {
        // Group requests by conversation context
        const groupedRequests = this.groupByConversation(requests);
        const results = [];
        for (const group of groupedRequests) {
            // Translate each group with shared context
            const groupResults = await this.translateConversationGroup(group);
            results.push(...groupResults);
        }
        return results;
    }
    /**
     * Enhance translation request with conversation context
     */
    enhanceRequestWithContext(request) {
        if (!request.context) {
            return request;
        }
        // Add context to translation request
        const contextPrefix = this.buildContextPrefix(request.context);
        const enhancedText = contextPrefix + request.text;
        return {
            ...request,
            text: enhancedText
        };
    }
    /**
     * Build context prefix for translation
     */
    buildContextPrefix(context) {
        const parts = [];
        if (context.speaker) {
            parts.push(`Speaker: ${context.speaker}`);
        }
        if (context.previousContext) {
            parts.push(`Previous: ${context.previousContext}`);
        }
        if (context.nextContext) {
            parts.push(`Next: ${context.nextContext}`);
        }
        return parts.length > 0 ? `[Context: ${parts.join(' | ')}] ` : '';
    }
    /**
     * Post-process translation result
     */
    postProcessResult(result, originalRequest) {
        // Remove context prefix from result
        const contextPrefix = this.buildContextPrefix(originalRequest.context || { conversationId: '' });
        const cleanText = result.translatedText.replace(contextPrefix, '');
        return {
            ...result,
            translatedText: cleanText
        };
    }
    /**
     * Group translation requests by conversation
     */
    groupByConversation(requests) {
        const groups = new Map();
        for (const request of requests) {
            const conversationId = request.context?.conversationId || 'default';
            if (!groups.has(conversationId)) {
                groups.set(conversationId, []);
            }
            groups.get(conversationId).push(request);
        }
        return Array.from(groups.values());
    }
    /**
     * Translate a group of requests from the same conversation
     */
    async translateConversationGroup(requests) {
        // Sort by original order if possible
        const sortedRequests = requests.sort((a, b) => {
            // This would need to be enhanced with proper ordering logic
            return 0;
        });
        const results = [];
        for (const request of sortedRequests) {
            const result = await this.translate(request);
            results.push(result);
        }
        return results;
    }
}
/**
 * Chat-based AI translation service that uses the current AI assistant
 */
export class ChatAITranslationService {
    translationQueue = [];
    isProcessing = false;
    async translate(request) {
        // For now, we'll use a simple approach where the translation is handled
        // by the MCP server calling the AI assistant directly
        // This is a placeholder that will be replaced by the actual chat integration
        console.log(`🤖 AI Translation Request: "${request.text}" (${request.sourceLanguage} → ${request.targetLanguage})`);
        // This will be replaced with actual AI chat integration
        // For now, return a placeholder that indicates AI translation is needed
        return {
            translatedText: `[AI_TRANSLATION_NEEDED:${request.text}]`,
            confidence: 0.8,
            sourceLanguage: request.sourceLanguage || 'auto',
            targetLanguage: request.targetLanguage
        };
    }
    async translateBatch(requests) {
        const results = [];
        for (const request of requests) {
            const result = await this.translate(request);
            results.push(result);
        }
        return results;
    }
}
/**
 * Translation service factory
 */
export class TranslationServiceFactory {
    static createMockService() {
        return new MockTranslationService();
    }
    static createContextAwareService(baseService) {
        return new ContextAwareTranslationService(baseService);
    }
    static createAIService(provider, apiKey, baseUrl) {
        // For now, return mock service - external AI services not implemented
        return this.createMockService();
    }
    static createChatAIService() {
        return new ChatAITranslationService();
    }
    static createService(type = 'mock', provider, apiKey) {
        switch (type) {
            case 'mock':
                return this.createMockService();
            case 'context-aware':
                return this.createContextAwareService(this.createMockService());
            case 'ai':
                if (!provider || !apiKey) {
                    throw new Error('Provider and API key are required for AI translation service');
                }
                return this.createAIService(provider, apiKey);
            case 'chat-ai':
                return this.createChatAIService();
            default:
                throw new Error(`Unknown translation service type: ${type}`);
        }
    }
}
//# sourceMappingURL=translation-service.js.map