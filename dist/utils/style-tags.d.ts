/**
 * Style tag detection and preservation utilities
 */
import { StyleTag } from '../types/srt.js';
/**
 * Detect HTML-style tags in SRT content
 */
export declare function detectStyleTags(text: string): StyleTag[];
/**
 * Preserve style tags during text modification
 */
export declare function preserveStyleTags(originalText: string, newText: string): string;
/**
 * Validate style tag structure
 */
export declare function validateStyleTags(text: string): {
    valid: boolean;
    errors: string[];
};
/**
 * Strip all style tags from text
 */
export declare function stripStyleTags(text: string): string;
/**
 * Extract text content without tags
 */
export declare function extractTextContent(text: string): string;
//# sourceMappingURL=style-tags.d.ts.map