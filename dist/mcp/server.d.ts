/**
 * 🚀 SRT TRANSLATION MCP SERVER - AI WORKFLOW HELPER 🚀
 *
 * 📋 COMPLETE WORKFLOW INSTRUCTIONS FOR AI ASSISTANTS:
 *
 * 🎯 STEP-BY-STEP PROCESS:
 *
 * 1️⃣ ANALYZE FILE STRUCTURE (METADATA ONLY):
 *    Call: detect_conversations
 *    Input: {"content": "/path/to/file.srt", "storeInMemory": true, "createTodos": true}
 *    Returns: Metadata about chunks, languages, speakers - NO actual text content
 *
 * 2️⃣ PROCESS CHUNKS SEQUENTIALLY:
 *    Call: get_next_chunk
 *    Input: {"sessionId": "session-id-from-step-1"}
 *    Returns: Actual chunk data with subtitle text content
 *    Repeat until hasMore=false
 *
 * 3️⃣ PREPARE FOR AI TRANSLATION:
 *    Call: translate_srt (HELPER TOOL ONLY)
 *    Input: {"content": "chunk SRT content", "targetLanguage": "es", "sourceLanguage": "en"}
 *    Returns: Structured data for AI translation - NOT translated text
 *
 * 4️⃣ AI TRANSLATION WORK:
 *    AI assistant translates the text content from translate_srt output
 *    AI assistant combines results into final SRT file
 *
 * 5️⃣ TRACK PROGRESS:
 *    Call: todo_management
 *    Actions: create, update, complete, list, get_status
 *
 * 🔑 KEY DISTINCTIONS:
 * - detect_conversations = METADATA ONLY (for planning)
 * - get_next_chunk = ACTUAL TEXT CONTENT (for processing)
 * - translate_srt = HELPER TOOL ONLY (prepares data for AI translation)
 * - AI ASSISTANT = DOES THE ACTUAL TRANSLATION WORK
 *
 * 💡 OPTIMIZATION TIPS:
 * - Use storeInMemory=true for large files to avoid context limits
 * - Process chunks sequentially for better translation consistency
 * - Use createTodos=true to track progress across chunks
 * - Each chunk contains 1-3 subtitles for optimal AI processing
 *
 * ⚠️ CRITICAL MISTAKES TO AVOID:
 * - Don't expect translated text from detect_conversations
 * - Don't expect translated text from translate_srt (it's a helper only)
 * - Don't try to extract text from metadata responses
 * - AI assistant must do the actual translation work
 * - Remember to store chunks in memory for large files
 */
export declare class SRTTranslationMCPServer {
    private server;
    private translationService;
    private chunkMemory;
    private chunkIndex;
    private todoManager;
    constructor();
    private setupToolHandlers;
    private handleParseSRT;
    private handleWriteSRT;
    private handleDetectConversations;
    private handleGetNextChunk;
    private handleTranslateSRT;
    private handleTodoManagement;
    private analyzeLanguageDistribution;
    private analyzeSpeakerDistribution;
    private detectLanguage;
    run(): Promise<void>;
}
//# sourceMappingURL=server.d.ts.map