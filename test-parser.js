import { parseSRTFile } from './dist/parsers/srt-parser.js';

const testContent = `1
00:00:02,000 --> 00:00:07,000
Downloaded from
YTS.MX

2
00:00:08,000 --> 00:00:13,000
Official YIFY movies site:
YTS.MX`;

console.log('Testing SRT parser...');
const result = parseSRTFile(testContent);
console.log('Result:', JSON.stringify(result, null, 2));
