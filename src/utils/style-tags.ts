/**
 * Style tag detection and preservation utilities
 */

import { StyleTag } from '../types/srt.js';

/**
 * Detect HTML-style tags in SRT content
 */
export function detectStyleTags(text: string): StyleTag[] {
  const tags: StyleTag[] = [];
  const tagRegex = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)(?:\s+([^>]*))?>(.*?)<\/\2>/g;
  
  let match;
  while ((match = tagRegex.exec(text)) !== null) {
    const [fullMatch, isClosing, tagName, attributes, content] = match;
    
    if (!isClosing) {
      const parsedAttributes = parseAttributes(attributes);
      tags.push({
        tag: tagName,
        attributes: parsedAttributes,
        content: content,
        position: match.index
      });
    }
  }
  
  return tags;
}

/**
 * Parse HTML attributes from attribute string
 */
function parseAttributes(attrString: string): Record<string, string> {
  const attributes: Record<string, string> = {};
  
  if (!attrString) return attributes;
  
  const attrRegex = /(\w+)=["']([^"']*)["']/g;
  let match;
  
  while ((match = attrRegex.exec(attrString)) !== null) {
    const [, name, value] = match;
    attributes[name] = value;
  }
  
  return attributes;
}

/**
 * Preserve style tags during text modification
 */
export function preserveStyleTags(originalText: string, newText: string): string {
  const originalTags = detectStyleTags(originalText);
  const newTags = detectStyleTags(newText);
  
  // If no tags in original, return new text as-is
  if (originalTags.length === 0) {
    return newText;
  }
  
  // If new text has no tags but original did, preserve original tag structure
  if (newTags.length === 0 && originalTags.length > 0) {
    return wrapTextWithTags(newText, originalTags);
  }
  
  // If both have tags, merge them intelligently
  return mergeStyleTags(originalText, newText, originalTags, newTags);
}

/**
 * Wrap text with style tags
 */
function wrapTextWithTags(text: string, tags: StyleTag[]): string {
  let result = text;
  
  // Apply tags in reverse order to maintain proper nesting
  for (let i = tags.length - 1; i >= 0; i--) {
    const tag = tags[i];
    const openTag = formatOpenTag(tag);
    const closeTag = `</${tag.tag}>`;
    result = `${openTag}${result}${closeTag}`;
  }
  
  return result;
}

/**
 * Format opening tag with attributes
 */
function formatOpenTag(tag: StyleTag): string {
  let openTag = `<${tag.tag}`;
  
  if (tag.attributes && Object.keys(tag.attributes).length > 0) {
    const attrString = Object.entries(tag.attributes)
      .map(([key, value]) => `${key}="${value}"`)
      .join(' ');
    openTag += ` ${attrString}`;
  }
  
  openTag += '>';
  return openTag;
}

/**
 * Merge style tags from original and new text
 */
function mergeStyleTags(
  originalText: string,
  newText: string,
  originalTags: StyleTag[],
  newTags: StyleTag[]
): string {
  // For now, prioritize new tags if they exist
  // This could be made more sophisticated in the future
  if (newTags.length > 0) {
    return newText;
  }
  
  return wrapTextWithTags(newText, originalTags);
}

/**
 * Validate style tag structure
 */
export function validateStyleTags(text: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const openTags: string[] = [];
  
  const tagRegex = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)(?:\s+([^>]*))?>/g;
  let match;
  
  while ((match = tagRegex.exec(text)) !== null) {
    const [, isClosing, tagName] = match;
    
    if (isClosing) {
      if (openTags.length === 0) {
        errors.push(`Closing tag </${tagName}> without matching opening tag`);
      } else {
        const lastOpen = openTags.pop();
        if (lastOpen !== tagName) {
          errors.push(`Mismatched tags: expected </${lastOpen}>, found </${tagName}>`);
        }
      }
    } else {
      openTags.push(tagName);
    }
  }
  
  // Check for unclosed tags
  if (openTags.length > 0) {
    errors.push(`Unclosed tags: ${openTags.join(', ')}`);
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Strip all style tags from text
 */
export function stripStyleTags(text: string): string {
  return text.replace(/<[^>]*>/g, '');
}

/**
 * Extract text content without tags
 */
export function extractTextContent(text: string): string {
  return stripStyleTags(text).trim();
}
