/**
 * Todo Tool Integration for AI Models
 * Provides unified Todo tool support for Claude, GPT, Gemini, and other models
 */
/**
 * Todo Tool Interface for AI Models
 */
export interface TodoToolInterface {
    createTodoList(todos: TodoItem[]): Promise<TodoListResult>;
    updateTodoStatus(todoId: string, status: TodoStatus): Promise<boolean>;
    getTodoList(): Promise<TodoItem[]>;
    markTodoComplete(todoId: string): Promise<boolean>;
    getTodoById(todoId: string): Promise<TodoItem | null>;
    deleteTodo(todoId: string): Promise<boolean>;
    addTodo(todo: Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<TodoItem>;
    updateTodo(todoId: string, updates: Partial<TodoItem>): Promise<TodoItem | null>;
    searchTodos(query: string): Promise<TodoItem[]>;
    getTodosByCategory(category: string): Promise<TodoItem[]>;
    getTodosByStatus(status: TodoStatus): Promise<TodoItem[]>;
    getTodosByPriority(priority: TodoPriority): Promise<TodoItem[]>;
    getTodoStatistics(): Promise<TodoStatistics>;
}
/**
 * Todo Item Structure
 */
export interface TodoItem {
    id: string;
    content: string;
    status: TodoStatus;
    priority: TodoPriority;
    category: string;
    metadata?: TodoMetadata;
    createdAt: Date;
    updatedAt: Date;
    completedAt?: Date;
    dueDate?: Date;
    tags?: string[];
    dependencies?: string[];
    subtasks?: TodoItem[];
}
/**
 * Todo Status
 */
export type TodoStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'blocked';
/**
 * Todo Priority
 */
export type TodoPriority = 'low' | 'medium' | 'high' | 'critical';
/**
 * Todo Metadata
 */
export interface TodoMetadata {
    modelSpecific?: Record<string, any>;
    processingContext?: ProcessingContext;
    chunkId?: string;
    estimatedDuration?: number;
    actualDuration?: number;
    retryCount?: number;
    errorHistory?: TodoError[];
    progress?: number;
    notes?: string[];
}
/**
 * Processing Context
 */
export interface ProcessingContext {
    fileId?: string;
    chunkId?: string;
    processingType?: string;
    modelType?: string;
    contextSize?: number;
    complexity?: 'low' | 'medium' | 'high';
}
/**
 * Todo Error
 */
export interface TodoError {
    timestamp: Date;
    error: string;
    context?: string;
    retryable: boolean;
}
/**
 * Todo List Result
 */
export interface TodoListResult {
    success: boolean;
    todoIds: string[];
    message: string;
    warnings?: string[];
}
/**
 * Todo Statistics
 */
export interface TodoStatistics {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
    cancelled: number;
    blocked: number;
    byPriority: Record<TodoPriority, number>;
    byCategory: Record<string, number>;
    averageCompletionTime?: number;
    completionRate?: number;
}
/**
 * SRT Processing Todo Categories
 */
export declare const SRT_TODO_CATEGORIES: {
    readonly FILE_ANALYSIS: "file-analysis";
    readonly CHUNK_DETECTION: "chunk-detection";
    readonly CHUNK_OPTIMIZATION: "chunk-optimization";
    readonly TRANSLATION: "translation";
    readonly ANALYSIS: "analysis";
    readonly VALIDATION: "validation";
    readonly QUALITY_CHECK: "quality-check";
    readonly EXPORT: "export";
    readonly ERROR_HANDLING: "error-handling";
};
/**
 * SRT Processing Todo Templates
 */
export declare class SRTTodoTemplates {
    /**
     * Create file analysis todos
     */
    static createFileAnalysisTodos(fileName: string): Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>[];
    /**
     * Create chunk detection todos
     */
    static createChunkDetectionTodos(chunkCount: number): Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>[];
    /**
     * Create chunk optimization todos
     */
    static createChunkOptimizationTodos(chunkCount: number, modelType: string): Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>[];
    /**
     * Create translation todos
     */
    static createTranslationTodos(chunkCount: number, targetLanguage: string): Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>[];
    /**
     * Create analysis todos
     */
    static createAnalysisTodos(chunkCount: number): Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>[];
    /**
     * Create validation todos
     */
    static createValidationTodos(chunkCount: number): Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>[];
}
/**
 * Universal Todo Tool Implementation
 */
export declare class UniversalTodoTool implements TodoToolInterface {
    private todos;
    private todoCounter;
    private modelType;
    constructor(modelType?: string);
    /**
     * Create todo list
     */
    createTodoList(todos: TodoItem[]): Promise<TodoListResult>;
    /**
     * Add single todo
     */
    addTodo(todo: Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<TodoItem>;
    /**
     * Update todo status
     */
    updateTodoStatus(todoId: string, status: TodoStatus): Promise<boolean>;
    /**
     * Get todo list
     */
    getTodoList(): Promise<TodoItem[]>;
    /**
     * Mark todo as complete
     */
    markTodoComplete(todoId: string): Promise<boolean>;
    /**
     * Get todo by ID
     */
    getTodoById(todoId: string): Promise<TodoItem | null>;
    /**
     * Delete todo
     */
    deleteTodo(todoId: string): Promise<boolean>;
    /**
     * Update todo
     */
    updateTodo(todoId: string, updates: Partial<TodoItem>): Promise<TodoItem | null>;
    /**
     * Search todos
     */
    searchTodos(query: string): Promise<TodoItem[]>;
    /**
     * Get todos by category
     */
    getTodosByCategory(category: string): Promise<TodoItem[]>;
    /**
     * Get todos by status
     */
    getTodosByStatus(status: TodoStatus): Promise<TodoItem[]>;
    /**
     * Get todos by priority
     */
    getTodosByPriority(priority: TodoPriority): Promise<TodoItem[]>;
    /**
     * Get todo statistics
     */
    getTodoStatistics(): Promise<TodoStatistics>;
}
/**
 * Model-specific Todo Tool Implementations
 */
export declare class ClaudeTodoTool extends UniversalTodoTool {
    constructor();
    createTodoList(todos: TodoItem[]): Promise<TodoListResult>;
}
export declare class GPTTodoTool extends UniversalTodoTool {
    constructor();
    createTodoList(todos: TodoItem[]): Promise<TodoListResult>;
}
export declare class GeminiTodoTool extends UniversalTodoTool {
    constructor();
    createTodoList(todos: TodoItem[]): Promise<TodoListResult>;
}
/**
 * Todo Tool Factory
 */
export declare class TodoToolFactory {
    static createTodoTool(modelType: string): TodoToolInterface;
}
/**
 * SRT Processing Todo Manager
 */
export declare class SRTProcessingTodoManager {
    private todoTool;
    private modelType;
    constructor(modelType: string);
    /**
     * Create comprehensive SRT processing todos
     */
    createSRTProcessingTodos(fileName: string, chunkCount: number, processingType: 'translation' | 'analysis' | 'conversation-detection', targetLanguage?: string): Promise<TodoListResult>;
    /**
     * Update processing progress
     */
    updateProcessingProgress(stage: 'file-analysis' | 'chunk-detection' | 'chunk-optimization' | 'processing' | 'validation', status: TodoStatus): Promise<void>;
    /**
     * Get processing statistics
     */
    getProcessingStatistics(): Promise<TodoStatistics>;
    /**
     * Get todos by processing stage
     */
    getTodosByStage(stage: string): Promise<TodoItem[]>;
}
//# sourceMappingURL=todo-tool-integration.d.ts.map